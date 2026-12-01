import { useEffect, useRef, useState, useCallback } from 'react';
import type { ModelDtype, DownloadProgress, StorageBackend } from './modelStorage';
import type { WorkerRequest, WorkerResponse, InferencePhase } from '../workers/birefnet.worker';

export interface BiRefNetState {
  dtype: ModelDtype;
  tier: 'high' | 'low';
  cached: boolean;
  backend: StorageBackend;
  sizeBytes: number;
  expectedBytes: number;
  sessionLoaded: boolean;
  ep: 'webgpu' | 'wasm';
  isDownloading: boolean;
  downloadProgress: DownloadProgress | null;
  isProcessing: boolean;
  processingPhase: InferencePhase;
  processingStage: string;
  processingPercent: number;
  etaLabel: string;
  elapsedSeconds: number;
  error: string | null;
}

export interface SegmentationOutput {
  alphaMask: Uint8Array;
  maskWidth: number;
  maskHeight: number;
  durationMs: number;
  backend: 'opfs' | 'idb';
  ep: 'webgpu' | 'wasm';
  dtypeUsed: ModelDtype;
}

interface TimingStats {
  initSec: number;
  inferSec: number;
  samples: number;
}

const TIMING_STORAGE_KEY = 'removebg_perf_calibration_v1';

function readTimingStore(): Record<string, TimingStats> {
  try {
    const raw = window.localStorage.getItem(TIMING_STORAGE_KEY);
    if (raw) return JSON.parse(raw) as Record<string, TimingStats>;
  } catch {
    // ignore
  }
  return {};
}

function saveTimingSample(
  dtype: ModelDtype,
  ep: 'webgpu' | 'wasm',
  initDurationMs: number,
  inferDurationMs: number,
  wasCold: boolean
) {
  try {
    const key = `${dtype}_${ep}`;
    const store = readTimingStore();
    const prev = store[key];
    const inferSec = Math.max(0.5, inferDurationMs / 1000);
    const initSec = wasCold ? Math.max(0.5, initDurationMs / 1000) : prev?.initSec ?? 8;

    if (!prev) {
      store[key] = { initSec, inferSec, samples: 1 };
    } else {
      // Exponential moving average so the device learns its exact speed quickly
      const alpha = 0.55;
      store[key] = {
        initSec: wasCold ? prev.initSec * (1 - alpha) + initSec * alpha : prev.initSec,
        inferSec: prev.inferSec * (1 - alpha) + inferSec * alpha,
        samples: prev.samples + 1,
      };
    }
    window.localStorage.setItem(TIMING_STORAGE_KEY, JSON.stringify(store));
  } catch {
    // ignore
  }
}

/**
 * Hardware-aware prior estimates (in seconds) before the first local timing is measured.
 * Deliberately realistic rather than optimistic so the bar never races to 90% and stalls!
 */
function getCalibratedEstimate(dtype: ModelDtype, ep: 'webgpu' | 'wasm'): TimingStats {
  const store = readTimingStore();
  const key = `${dtype}_${ep}`;
  if (store[key]) return store[key];

  const nav = typeof navigator !== 'undefined' ? (navigator as Navigator & { deviceMemory?: number }) : null;
  const ua = nav?.userAgent || '';
  const cores = nav?.hardwareConcurrency || 4;
  const mem = typeof nav?.deviceMemory === 'number' ? nav.deviceMemory : 8;
  const isChromeOS = /\bCrOS\b/i.test(ua);
  const slowFactor = isChromeOS ? 1.8 : cores <= 4 || mem <= 4 ? 1.5 : 1.0;

  if (dtype === 'fp16' && ep === 'webgpu') {
    return { initSec: 12 * slowFactor, inferSec: 6 * slowFactor, samples: 0 };
  }
  // lite512 on WASM CPU
  return { initSec: 8 * slowFactor, inferSec: 18 * slowFactor, samples: 0 };
}

function formatRemaining(seconds: number): string {
  if (seconds <= 1) return '~1s remaining';
  if (seconds < 60) return `~${Math.round(seconds)}s remaining`;
  const mins = Math.floor(seconds / 60);
  const secs = Math.round(seconds % 60);
  return secs > 0 ? `~${mins}m ${secs}s remaining` : `~${mins}m remaining`;
}

export function useBiRefNet() {
  const workerRef = useRef<Worker | null>(null);
  const pendingResolversRef = useRef<
    Map<
      string,
      {
        resolve: (res: SegmentationOutput) => void;
        reject: (err: Error) => void;
      }
    >
  >(new Map());

  const [state, setState] = useState<BiRefNetState>({
    dtype: 'lite512',
    tier: 'low',
    cached: false,
    backend: 'none',
    sizeBytes: 0,
    expectedBytes: 98484532,
    sessionLoaded: false,
    ep: 'wasm',
    isDownloading: false,
    downloadProgress: null,
    isProcessing: false,
    processingPhase: 'downloading',
    processingStage: '',
    processingPercent: 0,
    etaLabel: '',
    elapsedSeconds: 0,
    error: null,
  });

  // Per-phase real timing trackers (refs so the 200ms ticker always has exact timestamps)
  const jobStartRef = useRef<number>(0);
  const phaseStartRef = useRef<number>(0);
  const downloadStartRef = useRef<number | null>(null);
  const downloadSpeedBpsRef = useRef<number | null>(null);
  const activePhaseRef = useRef<{
    phase: InferencePhase;
    dtype: ModelDtype;
    ep: 'webgpu' | 'wasm';
    sessionWasCold: boolean;
    neededDownload: boolean;
  }>({
    phase: 'downloading',
    dtype: 'lite512',
    ep: 'wasm',
    sessionWasCold: true,
    neededDownload: false,
  });

  useEffect(() => {
    const worker = new Worker(new URL('../workers/birefnet.worker.ts', import.meta.url), {
      type: 'module',
    });
    workerRef.current = worker;

    worker.onmessage = (event: MessageEvent<WorkerResponse>) => {
      const msg = event.data;

      if (msg.type === 'STATUS_RESULT') {
        setState((prev) => ({
          ...prev,
          dtype: msg.dtype,
          tier: msg.tier,
          cached: msg.cached,
          backend: msg.backend,
          sizeBytes: msg.sizeBytes,
          expectedBytes: msg.expectedBytes,
          sessionLoaded: msg.sessionLoaded,
          ep: msg.ep,
        }));
      } else if (msg.type === 'DOWNLOAD_PROGRESS') {
        const now = performance.now();
        if (msg.progress.stage === 'downloading') {
          activePhaseRef.current.neededDownload = true;
          if (!downloadStartRef.current) {
            downloadStartRef.current = now;
          }
          const dlElapsed = (now - downloadStartRef.current) / 1000;
          if (dlElapsed > 0.35 && msg.progress.loadedBytes > 0) {
            downloadSpeedBpsRef.current = msg.progress.loadedBytes / dlElapsed;
          }
        } else if (msg.progress.stage === 'ready' || msg.progress.stage === 'error') {
          downloadStartRef.current = null;
        }

        setState((prev) => ({
          ...prev,
          isDownloading: msg.progress.stage !== 'ready' && msg.progress.stage !== 'error',
          downloadProgress: msg.progress,
          backend: msg.progress.backend !== 'none' ? msg.progress.backend : prev.backend,
          processingStage:
            prev.isProcessing && msg.progress.stage === 'downloading'
              ? `Downloading model (${msg.progress.percent}%)...`
              : prev.processingStage,
        }));
      } else if (msg.type === 'MODEL_READY') {
        downloadStartRef.current = null;
        setState((prev) => ({
          ...prev,
          dtype: msg.dtype,
          tier: msg.tier,
          cached: true,
          backend: msg.backend,
          sizeBytes: msg.sizeBytes,
          ep: msg.ep,
          isDownloading: false,
          error: null,
        }));
      } else if (msg.type === 'INFERENCE_STAGE') {
        const now = performance.now();
        phaseStartRef.current = now;
        activePhaseRef.current = {
          ...activePhaseRef.current,
          phase: msg.phase,
          dtype: msg.dtype,
          ep: msg.ep,
          sessionWasCold: msg.sessionWasCold,
        };

        setState((prev) => ({
          ...prev,
          isProcessing: true,
          processingPhase: msg.phase,
          processingStage: msg.stage,
          ep: msg.ep,
        }));
      } else if (msg.type === 'INFERENCE_RESULT') {
        saveTimingSample(
          msg.dtypeUsed,
          msg.ep,
          msg.initDurationMs,
          msg.inferDurationMs,
          msg.sessionWasCold
        );

        setState((prev) => ({
          ...prev,
          dtype: msg.dtypeUsed,
          cached: true,
          backend: msg.backend,
          sessionLoaded: true,
          ep: msg.ep,
          isDownloading: false,
          isProcessing: false,
          processingPhase: 'postprocessing',
          processingStage: 'Done',
          processingPercent: 100,
          etaLabel: '',
          error: null,
        }));

        const pending = pendingResolversRef.current.get(msg.id);
        if (pending) {
          pendingResolversRef.current.delete(msg.id);
          pending.resolve({
            alphaMask: new Uint8Array(msg.alphaMask),
            maskWidth: msg.maskWidth,
            maskHeight: msg.maskHeight,
            durationMs: msg.durationMs,
            backend: msg.backend,
            ep: msg.ep,
            dtypeUsed: msg.dtypeUsed,
          });
        }
      } else if (msg.type === 'ERROR') {
        setState((prev) => ({
          ...prev,
          isDownloading: false,
          isProcessing: false,
          etaLabel: '',
          error: msg.message,
        }));

        if (msg.id) {
          const pending = pendingResolversRef.current.get(msg.id);
          if (pending) {
            pendingResolversRef.current.delete(msg.id);
            pending.reject(new Error(msg.message));
          }
        }
      }
    };

    const initMsg: WorkerRequest = { type: 'PRECACHE_MODEL' };
    worker.postMessage(initMsg);

    return () => {
      worker.terminate();
      workerRef.current = null;
    };
  }, []);

  // Calibrated, phase-weighted progress & honest ETA ticker
  useEffect(() => {
    if (!state.isProcessing) return;

    const interval = window.setInterval(() => {
      setState((prev) => {
        if (!prev.isProcessing) return prev;

        const now = performance.now();
        const totalElapsedSec = Math.max(0, (now - jobStartRef.current) / 1000);
        const phaseElapsedSec = Math.max(0, (now - phaseStartRef.current) / 1000);
        const { phase, dtype, ep, sessionWasCold, neededDownload } = activePhaseRef.current;

        const est = getCalibratedEstimate(dtype, ep);
        const initEstSec = sessionWasCold ? est.initSec : 0;
        const inferEstSec = est.inferSec;

        // Allocate clean, honest progress bands per active phase
        const dlSpan = neededDownload ? 30 : 0;
        const initSpan = sessionWasCold ? (neededDownload ? 20 : 30) : 0;
        const inferStart = dlSpan + initSpan;
        const inferSpan = 95 - inferStart;

        let targetPct = prev.processingPercent;
        let etaLabel = prev.etaLabel;

        if (phase === 'downloading') {
          if (prev.isDownloading && prev.downloadProgress) {
            const dlFrac = prev.downloadProgress.percent / 100;
            targetPct = Math.round(dlFrac * (dlSpan || 30));
            const remainingBytes = Math.max(
              0,
              prev.downloadProgress.totalBytes - prev.downloadProgress.loadedBytes
            );
            const bps = downloadSpeedBpsRef.current;
            if (bps && bps > 0) {
              const dlRemSec = remainingBytes / bps;
              etaLabel = formatRemaining(dlRemSec + initEstSec + inferEstSec);
            } else {
              etaLabel = 'Estimating...';
            }
          } else {
            targetPct = Math.min(8, Math.max(2, Math.round(totalElapsedSec * 3)));
            etaLabel = formatRemaining(initEstSec + inferEstSec);
          }
        } else if (phase === 'initializing') {
          // Linear up to 80% of init band, then gently approaches 95% of init band
          const linearFrac = phaseElapsedSec / Math.max(1, initEstSec);
          const boundedFrac =
            linearFrac <= 0.8
              ? linearFrac
              : 0.8 + 0.16 * (1 - Math.exp(-(linearFrac - 0.8) * 1.4));
          targetPct = Math.round(dlSpan + boundedFrac * initSpan);

          if (phaseElapsedSec <= initEstSec) {
            etaLabel = formatRemaining(initEstSec - phaseElapsedSec + inferEstSec);
          } else {
            etaLabel = `Still starting engine... (${formatRemaining(inferEstSec)} after)`;
          }
        } else if (phase === 'preprocessing') {
          targetPct = Math.max(prev.processingPercent, inferStart + 2);
          etaLabel = formatRemaining(inferEstSec);
        } else if (phase === 'inferencing') {
          // Linear progression across expected inference time up to 82% of the inference band,
          // then smooth logarithmic tail that never falsely slams into 96% early!
          const ratio = phaseElapsedSec / Math.max(1.5, inferEstSec);
          const frac =
            ratio <= 0.82
              ? ratio
              : 0.82 + 0.14 * (1 - Math.exp(-(ratio - 0.82) * 0.9));
          targetPct = Math.min(95, Math.round(inferStart + frac * inferSpan));

          if (phaseElapsedSec < inferEstSec * 0.95) {
            etaLabel = formatRemaining(inferEstSec - phaseElapsedSec);
          } else if (phaseElapsedSec < inferEstSec * 1.5) {
            etaLabel = 'Almost done...';
          } else {
            etaLabel = 'Taking longer than usual...';
          }
        } else if (phase === 'postprocessing') {
          targetPct = 97;
          etaLabel = 'Finishing up...';
        }

        // Never move the progress bar backward
        const nextPct = Math.min(98, Math.max(prev.processingPercent, targetPct));

        return {
          ...prev,
          processingPercent: nextPct,
          etaLabel,
          elapsedSeconds: Number(totalElapsedSec.toFixed(1)),
        };
      });
    }, 200);

    return () => window.clearInterval(interval);
  }, [state.isProcessing]);

  const checkStatus = useCallback((dtype: ModelDtype) => {
    setState((prev) => ({ ...prev, dtype, error: null }));
    workerRef.current?.postMessage({ type: 'CHECK_STATUS', dtype } satisfies WorkerRequest);
  }, []);

  const downloadModel = useCallback((dtype?: ModelDtype) => {
    setState((prev) => {
      const targetDtype = dtype || prev.dtype;
      workerRef.current?.postMessage({
        type: 'DOWNLOAD_MODEL',
        dtype: targetDtype,
      } satisfies WorkerRequest);
      return {
        ...prev,
        dtype: targetDtype,
        isDownloading: true,
        error: null,
      };
    });
  }, []);

  const clearCache = useCallback(() => {
    setState((prev) => ({
      ...prev,
      cached: false,
      backend: 'none',
      sizeBytes: 0,
      sessionLoaded: false,
      downloadProgress: null,
      error: null,
    }));
    workerRef.current?.postMessage({ type: 'CLEAR_CACHE' } satisfies WorkerRequest);
  }, []);

  const segmentImage = useCallback(
    async (
      imageElement: HTMLImageElement,
      options?: { dtype?: ModelDtype; gpuLimitPercent?: number }
    ): Promise<SegmentationOutput> => {
      const worker = workerRef.current;
      if (!worker) {
        throw new Error('Inference worker is not initialized.');
      }

      const width = imageElement.naturalWidth || imageElement.width;
      const height = imageElement.naturalHeight || imageElement.height;

      const maxWorkerDim = 1024;
      const scale = Math.min(1, maxWorkerDim / Math.max(width, height));
      const sendW = Math.max(1, Math.round(width * scale));
      const sendH = Math.max(1, Math.round(height * scale));

      const canvas = document.createElement('canvas');
      canvas.width = sendW;
      canvas.height = sendH;
      const ctx = canvas.getContext('2d');
      if (!ctx) {
        throw new Error('Could not create 2D canvas context.');
      }
      ctx.drawImage(imageElement, 0, 0, sendW, sendH);
      const imageData = ctx.getImageData(0, 0, sendW, sendH);
      const rgbaBuffer = imageData.data.buffer.slice(0);

      const id = `job_${Date.now()}_${Math.random().toString(36).slice(2, 7)}`;
      const now = performance.now();
      jobStartRef.current = now;
      phaseStartRef.current = now;
      downloadSpeedBpsRef.current = null;
      activePhaseRef.current = {
        phase: 'downloading',
        dtype: options?.dtype || state.dtype,
        ep: state.ep,
        sessionWasCold: !state.sessionLoaded || (options?.dtype !== undefined && options.dtype !== state.dtype),
        neededDownload: false,
      };

      const est = getCalibratedEstimate(activePhaseRef.current.dtype, state.ep);
      const initialEtaSec =
        (activePhaseRef.current.sessionWasCold ? est.initSec : 0) + est.inferSec;

      setState((prev) => ({
        ...prev,
        isProcessing: true,
        processingPhase: 'downloading',
        processingStage: 'Loading model...',
        processingPercent: 2,
        etaLabel: formatRemaining(initialEtaSec),
        elapsedSeconds: 0,
        error: null,
      }));

      return new Promise<SegmentationOutput>((resolve, reject) => {
        pendingResolversRef.current.set(id, { resolve, reject });
        const req: WorkerRequest = {
          type: 'RUN_INFERENCE',
          id,
          dtype: options?.dtype,
          gpuLimitPercent: options?.gpuLimitPercent,
          rgbaBuffer,
          width: sendW,
          height: sendH,
        };
        worker.postMessage(req, [rgbaBuffer]);
      });
    },
    [state.dtype, state.ep, state.sessionLoaded]
  );

  return {
    state,
    checkStatus,
    downloadModel,
    clearCache,
    segmentImage,
  };
}
