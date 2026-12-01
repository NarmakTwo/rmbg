import { useEffect, useRef, useState, useCallback } from 'react';
import type { ModelDtype, DownloadProgress, StorageBackend } from './modelStorage';
import type { WorkerRequest, WorkerResponse } from '../workers/birefnet.worker';

export interface BiRefNetState {
  dtype: ModelDtype;
  cached: boolean;
  backend: StorageBackend;
  sizeBytes: number;
  expectedBytes: number;
  sessionLoaded: boolean;
  ep: 'webgpu' | 'wasm';
  isDownloading: boolean;
  downloadProgress: DownloadProgress | null;
  isProcessing: boolean;
  processingStage: string;
  processingPercent: number;
  etaSeconds: number | null;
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
    cached: false,
    backend: 'none',
    sizeBytes: 0,
    expectedBytes: 98484532,
    sessionLoaded: false,
    ep: 'wasm',
    isDownloading: false,
    downloadProgress: null,
    isProcessing: false,
    processingStage: '',
    processingPercent: 0,
    etaSeconds: null,
    elapsedSeconds: 0,
    error: null,
  });

  const downloadStartRef = useRef<number | null>(null);
  const inferenceStartRef = useRef<number | null>(null);
  const lastDurationMsRef = useRef<number | null>(null);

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
          if (!downloadStartRef.current) {
            downloadStartRef.current = now;
          }
        } else if (msg.progress.stage === 'ready' || msg.progress.stage === 'error') {
          downloadStartRef.current = null;
        }

        let dlEta: number | null = null;
        if (
          downloadStartRef.current &&
          msg.progress.loadedBytes > 0 &&
          msg.progress.totalBytes > msg.progress.loadedBytes
        ) {
          const elapsedSec = (now - downloadStartRef.current) / 1000;
          if (elapsedSec > 0.4) {
            const bytesPerSec = msg.progress.loadedBytes / elapsedSec;
            const remainingBytes = msg.progress.totalBytes - msg.progress.loadedBytes;
            dlEta = Math.max(1, Math.ceil(remainingBytes / bytesPerSec));
          }
        }

        setState((prev) => ({
          ...prev,
          isDownloading: msg.progress.stage !== 'ready' && msg.progress.stage !== 'error',
          downloadProgress: msg.progress,
          backend: msg.progress.backend !== 'none' ? msg.progress.backend : prev.backend,
          etaSeconds: prev.isProcessing ? (dlEta ?? prev.etaSeconds) : dlEta,
        }));
      } else if (msg.type === 'MODEL_READY') {
        downloadStartRef.current = null;
        setState((prev) => ({
          ...prev,
          dtype: msg.dtype,
          cached: true,
          backend: msg.backend,
          sizeBytes: msg.sizeBytes,
          sessionLoaded: true,
          ep: msg.ep,
          isDownloading: false,
          error: null,
        }));
      } else if (msg.type === 'INFERENCE_STAGE') {
        if (!inferenceStartRef.current || msg.percent <= 10) {
          inferenceStartRef.current = performance.now();
        }
        setState((prev) => ({
          ...prev,
          isProcessing: true,
          processingStage: msg.stage,
          processingPercent: Math.max(prev.processingPercent, msg.percent),
        }));
      } else if (msg.type === 'INFERENCE_RESULT') {
        inferenceStartRef.current = null;
        lastDurationMsRef.current = msg.durationMs;
        setState((prev) => ({
          ...prev,
          dtype: msg.dtypeUsed,
          cached: true,
          backend: msg.backend,
          sessionLoaded: true,
          ep: msg.ep,
          isDownloading: false,
          isProcessing: false,
          processingStage: 'Done',
          processingPercent: 100,
          etaSeconds: 0,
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

    // Auto-detect hardware tier in the worker and silently pre-cache the matching model to OPFS/IDB
    // (streams to disk without allocating RAM/VRAM until the user uploads an image).
    const initMsg: WorkerRequest = { type: 'PRECACHE_MODEL' };
    worker.postMessage(initMsg);

    return () => {
      worker.terminate();
      workerRef.current = null;
    };
  }, []);

  // Smooth progress & live ETA ticker while processing an image
  useEffect(() => {
    if (!state.isProcessing) return;

    const interval = window.setInterval(() => {
      setState((prev) => {
        if (!prev.isProcessing) return prev;
        const now = performance.now();
        const start = inferenceStartRef.current || now;
        const elapsedSec = Math.max(0, (now - start) / 1000);

        if (prev.isDownloading && prev.downloadProgress) {
          // Map download 0..100% into overall 5..30% if still downloading when user uploads
          const mappedPct = Math.min(30, Math.max(5, Math.round(5 + prev.downloadProgress.percent * 0.25)));
          return {
            ...prev,
            processingPercent: Math.max(prev.processingPercent, mappedPct),
            elapsedSeconds: Number(elapsedSec.toFixed(1)),
          };
        }

        // Estimate expected total inference duration based on previous run or cold vs warm session
        const expectedTotalSec = lastDurationMsRef.current
          ? Math.max(2.5, lastDurationMsRef.current / 1000)
          : prev.sessionLoaded
            ? 8
            : 24;

        // Smooth asymptotic curve from current stage (32%) up to 96%
        const ratio = elapsedSec / expectedTotalSec;
        const curved = 1 - Math.exp(-2.2 * ratio);
        const simulatedPct = Math.min(96, Math.round(28 + curved * 68));
        const nextPct = Math.max(prev.processingPercent, simulatedPct);

        const remainingSec = Math.max(1, Math.ceil(Math.max(expectedTotalSec - elapsedSec, (100 - nextPct) * 0.22)));

        return {
          ...prev,
          processingPercent: nextPct,
          etaSeconds: remainingSec,
          elapsedSeconds: Number(elapsedSec.toFixed(1)),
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

      // Downscale huge photos (e.g. 4000x3000 phone shots) to <= 1024px before sending to the worker
      // so we don't clone 48 MB of raw RGBA pixels across threads on low-RAM laptops.
      // (Full original resolution is still preserved on the main canvas for HD download!)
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
      inferenceStartRef.current = performance.now();

      setState((prev) => ({
        ...prev,
        isProcessing: true,
        processingStage: 'Preparing image...',
        processingPercent: 5,
        etaSeconds: lastDurationMsRef.current
          ? Math.max(2, Math.ceil(lastDurationMsRef.current / 1000))
          : prev.sessionLoaded
            ? 8
            : 18,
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
    []
  );

  return {
    state,
    checkStatus,
    downloadModel,
    clearCache,
    segmentImage,
  };
}
