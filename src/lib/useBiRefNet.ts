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
  activityGrid: number[]; // 81 real-activity intensities in [0, 1] for the 9x9 dot matrix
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
  gpuDispatches: number;
  samples: number;
}

const TIMING_STORAGE_KEY = 'removebg_perf_calibration_v2';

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
  totalGpuDispatches: number,
  wasCold: boolean
) {
  try {
    const key = `${dtype}_${ep}`;
    const store = readTimingStore();
    const prev = store[key];
    const inferSec = Math.max(0.5, inferDurationMs / 1000);
    const initSec = wasCold ? Math.max(0.5, initDurationMs / 1000) : prev?.initSec ?? 8;
    const gpuDispatches = totalGpuDispatches > 0 ? totalGpuDispatches : prev?.gpuDispatches ?? 0;

    if (!prev) {
      store[key] = { initSec, inferSec, gpuDispatches, samples: 1 };
    } else {
      const alpha = 0.6;
      store[key] = {
        initSec: wasCold ? prev.initSec * (1 - alpha) + initSec * alpha : prev.initSec,
        inferSec: prev.inferSec * (1 - alpha) + inferSec * alpha,
        gpuDispatches,
        samples: prev.samples + 1,
      };
    }
    window.localStorage.setItem(TIMING_STORAGE_KEY, JSON.stringify(store));
  } catch {
    // ignore
  }
}

function getCalibratedEstimate(dtype: ModelDtype, ep: 'webgpu' | 'wasm'): TimingStats | null {
  const store = readTimingStore();
  return store[`${dtype}_${ep}`] || null;
}

function formatRemaining(seconds: number): string {
  if (seconds < 1.5) return '~1s remaining';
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
    activityGrid: new Array(81).fill(0),
    error: null,
  });

  const jobStartRef = useRef<number>(0);
  const phaseStartRef = useRef<number>(0);
  const downloadStartRef = useRef<number | null>(null);
  const downloadSpeedBpsRef = useRef<number | null>(null);
  const sharedWasmMemoryRef = useRef<WebAssembly.Memory | null>(null);
  const prevWasmHashesRef = useRef<Uint32Array>(new Uint32Array(81));
  const lastWasmByteLenRef = useRef<number>(0);
  const liveActivityGridRef = useRef<Float32Array>(new Float32Array(81));
  const lastDownloadLoadedRef = useRef<number>(0);
  const gpuProgressRef = useRef<{
    dispatchesDone: number;
    expectedDispatches: number;
    lastTickTs: number;
  }>({
    dispatchesDone: 0,
    expectedDispatches: 0,
    lastTickTs: 0,
  });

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
          // Drive real 9x9 cells from actual downloaded byte offsets
          if (msg.progress.loadedBytes > lastDownloadLoadedRef.current && msg.progress.totalBytes > 0) {
            const frac = msg.progress.loadedBytes / msg.progress.totalBytes;
            const headCell = Math.min(80, Math.floor(frac * 81));
            const grid = liveActivityGridRef.current;
            for (let i = 0; i <= headCell; i++) {
              grid[i] = i === headCell ? 1 : Math.max(grid[i], 0.55);
            }
            lastDownloadLoadedRef.current = msg.progress.loadedBytes;
          }
        } else if (msg.progress.stage === 'ready' || msg.progress.stage === 'error') {
          downloadStartRef.current = null;
          lastDownloadLoadedRef.current = 0;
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
        if (msg.phase === 'inferencing') {
          const calibrated = getCalibratedEstimate(msg.dtype, msg.ep);
          gpuProgressRef.current = {
            dispatchesDone: 0,
            expectedDispatches: calibrated?.gpuDispatches || (msg.dtype === 'fp16' ? 3500 : 2800),
            lastTickTs: now,
          };
        }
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
      } else if (msg.type === 'WASM_SHARED_MEMORY') {
        sharedWasmMemoryRef.current = msg.memory;
        prevWasmHashesRef.current.fill(0);
        lastWasmByteLenRef.current = 0;
      } else if (msg.type === 'INFERENCE_GPU_TICK') {
        gpuProgressRef.current = {
          dispatchesDone: msg.dispatchesDone,
          expectedDispatches: Math.max(
            msg.expectedDispatches || gpuProgressRef.current.expectedDispatches,
            msg.dispatchesDone + 50
          ),
          lastTickTs: performance.now(),
        };
        const incoming = new Uint8Array(msg.cellActivity);
        const grid = liveActivityGridRef.current;
        for (let i = 0; i < 81; i++) {
          const v = incoming[i] / 255;
          if (v > grid[i]) {
            grid[i] = Math.min(1, v);
          }
        }
      } else if (msg.type === 'INFERENCE_RESULT') {
        saveTimingSample(
          msg.dtypeUsed,
          msg.ep,
          msg.initDurationMs,
          msg.inferDurationMs,
          msg.totalGpuDispatches,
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

  // Honest progress & ETA engine:
  // 1. Download phase: exact byte progress + measured throughput ETA.
  // 2. WebGPU inference phase: live GPU shader dispatch counter (real progress & real dispatch-rate ETA!).
  // 3. WASM / Init phase:
  //    - If we have a real measured calibration from this exact device in localStorage, use a clean linear bar + ETA.
  //    - If it's the VERY FIRST uncalibrated run on an unknown device, NEVER fabricate a fake countdown or sprint to 70%+:
  //      show "Calibrating speed on this device..." and advance slowly/honestly until calibrated.
  //    - If any phase ever exceeds its calibrated time, adaptively stretch the estimate rather than freezing at "2s remaining".
  useEffect(() => {
    if (!state.isProcessing) return;

    const interval = window.setInterval(() => {
      setState((prev) => {
        if (!prev.isProcessing) return prev;

        const now = performance.now();
        const totalElapsedSec = Math.max(0, (now - jobStartRef.current) / 1000);
        const phaseElapsedSec = Math.max(0, (now - phaseStartRef.current) / 1000);
        const { phase, dtype, ep, sessionWasCold, neededDownload } = activePhaseRef.current;

        const calibrated = getCalibratedEstimate(dtype, ep);
        const hasCalibration = calibrated !== null;

        const dlSpan = neededDownload ? 30 : 0;
        const initSpan = sessionWasCold ? (neededDownload ? 15 : 20) : 0;
        const inferStart = dlSpan + initSpan;
        const inferSpan = 96 - inferStart;

        let targetPct = prev.processingPercent;
        let etaLabel = '';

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
              const postDlSec = hasCalibration
                ? (sessionWasCold ? calibrated.initSec : 0) + calibrated.inferSec
                : 0;
              etaLabel = hasCalibration
                ? formatRemaining(dlRemSec + postDlSec)
                : `Download: ${formatRemaining(dlRemSec)}`;
            } else {
              etaLabel = 'Measuring speed...';
            }
          } else {
            targetPct = Math.min(5, Math.max(2, Math.round(totalElapsedSec * 2)));
            etaLabel = hasCalibration
              ? formatRemaining((sessionWasCold ? calibrated.initSec : 0) + calibrated.inferSec)
              : 'Calibrating...';
          }
        } else if (phase === 'initializing') {
          if (hasCalibration) {
            const initEst = Math.max(1, calibrated.initSec);
            // Pure linear up to 92% of init band, then gently approaches 98%
            const frac =
              phaseElapsedSec <= initEst * 0.92
                ? phaseElapsedSec / initEst
                : 0.92 + 0.06 * (1 - Math.exp(-(phaseElapsedSec - initEst * 0.92) / initEst));
            targetPct = Math.round(dlSpan + frac * initSpan);
            const initRem = Math.max(0, initEst - phaseElapsedSec);
            etaLabel = formatRemaining(initRem + calibrated.inferSec);
          } else {
            // Uncalibrated first cold start: slow steady crawl through init band, honest label
            const frac = 1 - Math.exp(-phaseElapsedSec / 20);
            targetPct = Math.round(dlSpan + frac * initSpan * 0.85);
            etaLabel = 'First-run setup...';
          }
        } else if (phase === 'preprocessing') {
          targetPct = Math.max(prev.processingPercent, inferStart);
          etaLabel = hasCalibration ? formatRemaining(calibrated.inferSec) : 'Processing...';
        } else if (phase === 'inferencing') {
          const gpu = gpuProgressRef.current;

          if (ep === 'webgpu' && gpu.dispatchesDone > 20 && gpu.expectedDispatches > 0) {
            // REAL progress directly from live WebGPU shader dispatch count!
            const rawFrac = Math.min(0.97, gpu.dispatchesDone / gpu.expectedDispatches);
            targetPct = Math.round(inferStart + rawFrac * inferSpan);

            if (phaseElapsedSec > 0.5 && rawFrac > 0.04) {
              // Real measured throughput: dispatches per second -> exact remaining seconds
              const rate = gpu.dispatchesDone / phaseElapsedSec;
              const remDispatches = Math.max(0, gpu.expectedDispatches - gpu.dispatchesDone);
              const remSec = remDispatches / Math.max(1, rate);
              etaLabel = rawFrac >= 0.95 ? 'Finishing up...' : formatRemaining(remSec);
            } else {
              etaLabel = hasCalibration ? formatRemaining(calibrated.inferSec) : 'Measuring GPU speed...';
            }
          } else if (hasCalibration) {
            // Calibrated WASM run: strictly linear up to 92% using this device's measured speed!
            const inferEst = Math.max(1.5, calibrated.inferSec);
            if (phaseElapsedSec <= inferEst * 0.92) {
              const frac = phaseElapsedSec / inferEst;
              targetPct = Math.round(inferStart + frac * inferSpan);
              etaLabel = formatRemaining(inferEst - phaseElapsedSec);
            } else {
              // Past 92% of calibrated estimate: NEVER freeze at "2s remaining"!
              const overtime = phaseElapsedSec - inferEst * 0.92;
              const frac = 0.92 + 0.06 * (1 - Math.exp(-overtime / Math.max(8, inferEst * 0.6)));
              targetPct = Math.min(96, Math.round(inferStart + frac * inferSpan));
              etaLabel = overtime < 5 ? 'Almost done...' : 'Still working...';
            }
          } else {
            // VERY FIRST uncalibrated WASM run on this device:
            // Do NOT sprint to 70% or fake a "12s -> 2s" countdown!
            // Crawl gently (half-life 45s) and be honest that this first run is calibrating.
            const frac = 0.85 * (1 - Math.exp(-phaseElapsedSec / 45));
            targetPct = Math.round(inferStart + frac * inferSpan);
            etaLabel = 'First run (calibrating speed)...';
          }
        } else if (phase === 'postprocessing') {
          targetPct = 98;
          etaLabel = 'Finishing up...';
        }

        const nextPct = Math.min(99, Math.max(prev.processingPercent, targetPct));

        // Sample the live SharedArrayBuffer WebAssembly heap directly from the main thread!
        // Because ORT's WASM engine mutates tensors in-place inside SharedArrayBuffer,
        // each of the 81 cells hashes 16 uint32 words in its 1/81st slice of the live heap.
        // Only cells whose memory slice ACTUALLY CHANGED light up — if the engine ever truly
        // freezes, the grid decays and stops moving!
        const grid = liveActivityGridRef.current;
        for (let i = 0; i < 81; i++) {
          grid[i] = grid[i] * 0.72;
        }

        const wasmMem = sharedWasmMemoryRef.current;
        if (wasmMem && wasmMem.buffer && wasmMem.buffer.byteLength >= 65536) {
          try {
            const buf = wasmMem.buffer;
            const byteLen = buf.byteLength;
            const heapGrew = byteLen !== lastWasmByteLenRef.current;
            lastWasmByteLenRef.current = byteLen;

            const u32 = new Uint32Array(buf);
            const totalWords = u32.length;
            const sliceWords = Math.max(16, Math.floor(totalWords / 81));
            const prevHashes = prevWasmHashesRef.current;

            for (let cell = 0; cell < 81; cell++) {
              const base = cell * sliceWords;
              const stride = Math.max(1, Math.floor(sliceWords / 16));
              let h = 2166136261 >>> 0;
              for (let s = 0; s < 16; s++) {
                const idx = base + s * stride;
                if (idx < totalWords) {
                  h ^= u32[idx];
                  h = Math.imul(h, 16777619) >>> 0;
                }
              }
              if (h !== prevHashes[cell]) {
                // Real memory mutation detected in this slice of the WASM heap!
                const diffBits = (h ^ prevHashes[cell]) >>> 0;
                const intensity = 0.55 + ((diffBits & 0xff) / 255) * 0.45;
                grid[cell] = Math.min(1, Math.max(grid[cell], intensity));
                prevHashes[cell] = h;
              } else if (heapGrew && cell >= 72) {
                grid[cell] = Math.max(grid[cell], 0.65);
              }
            }
          } catch {
            // Detached or resizing buffer; skip this sample cleanly
          }
        }

        return {
          ...prev,
          processingPercent: nextPct,
          etaLabel,
          elapsedSeconds: Number(totalElapsedSec.toFixed(1)),
          activityGrid: Array.from(grid),
        };
      });
    }, 340);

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

      const targetDtype = options?.dtype || state.dtype;
      const expectedEp: 'webgpu' | 'wasm' =
        (options?.gpuLimitPercent ?? 100) === 0
          ? 'wasm'
          : targetDtype === 'fp16'
            ? state.ep
            : 'wasm';
      const sessionWasCold =
        !state.sessionLoaded || (options?.dtype !== undefined && options.dtype !== state.dtype);

      activePhaseRef.current = {
        phase: 'downloading',
        dtype: targetDtype,
        ep: expectedEp,
        sessionWasCold,
        neededDownload: false,
      };

      const calibrated = getCalibratedEstimate(targetDtype, expectedEp);
      gpuProgressRef.current = {
        dispatchesDone: 0,
        expectedDispatches: calibrated?.gpuDispatches || (targetDtype === 'fp16' ? 3500 : 2800),
        lastTickTs: now,
      };

      const initialEtaLabel = calibrated
        ? formatRemaining((sessionWasCold ? calibrated.initSec : 0) + calibrated.inferSec)
        : 'First run (calibrating speed)...';

      liveActivityGridRef.current.fill(0);
      prevWasmHashesRef.current.fill(0);
      lastDownloadLoadedRef.current = 0;

      setState((prev) => ({
        ...prev,
        isProcessing: true,
        processingPhase: 'downloading',
        processingStage: 'Loading model...',
        processingPercent: 1,
        etaLabel: initialEtaLabel,
        elapsedSeconds: 0,
        activityGrid: new Array(81).fill(0),
        error: null,
      }));

      return new Promise<SegmentationOutput>((resolve, reject) => {
        pendingResolversRef.current.set(id, { resolve, reject });
        const req: WorkerRequest = {
          type: 'RUN_INFERENCE',
          id,
          dtype: options?.dtype,
          gpuLimitPercent: options?.gpuLimitPercent,
          expectedGpuDispatches: calibrated?.gpuDispatches || 0,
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
