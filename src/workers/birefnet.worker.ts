/// <reference lib="webworker" />
import * as ort from 'onnxruntime-web/all';
import {
  MODEL_META,
  ensureModelDownloaded,
  ensureOrtWasmBinary,
  checkModelStatus,
  clearCachedModels,
  type ModelDtype,
  type DownloadProgress,
} from '../lib/modelStorage';

ort.env.wasm.wasmPaths = '/ort/';
ort.env.logLevel = 'error';

const IMAGE_MEAN = [0.485, 0.456, 0.406];
const IMAGE_STD = [0.229, 0.224, 0.225];

interface DeviceProfile {
  tier: 'high' | 'low';
  preferredDtype: ModelDtype;
  hasWebGpu: boolean;
  gpuCanRunFull1024: boolean;
  wasmThreads: number;
  reason: string;
}

let cachedDeviceProfile: DeviceProfile | null = null;
let ortWasmInitialized = false;
let activeSession: ort.InferenceSession | null = null;
let activeDtype: ModelDtype | null = null;
let activeBackend: 'opfs' | 'idb' | null = null;
let executionProviderUsed: 'webgpu' | 'wasm' = 'wasm';

interface GPUAdapterLike {
  limits?: {
    maxBufferSize?: number;
    maxStorageBufferBindingSize?: number;
  };
  features?: {
    has(name: string): boolean;
  };
  isFallbackAdapter?: boolean;
  info?: {
    architecture?: string;
    description?: string;
    vendor?: string;
    isFallbackAdapter?: boolean;
  };
}

interface NavigatorGpuLike {
  requestAdapter(opts?: { powerPreference?: string }): Promise<GPUAdapterLike | null>;
}

/**
 * Inspects device memory, CPU cores, OS (ChromeOS / mobile), and real WebGPU adapter
 * capabilities (integrated vs discrete GPU, maxBufferSize, maxStorageBufferBindingSize,
 * shader-f16) so weak laptops like Chromebooks automatically run in low-memory mode
 * (BiRefNet-lite 512, capped WASM threads, zero session pre-warm) instead of hanging.
 */
async function detectDeviceProfile(): Promise<DeviceProfile> {
  if (cachedDeviceProfile) return cachedDeviceProfile;

  const nav = self.navigator as Navigator & { deviceMemory?: number; gpu?: NavigatorGpuLike };
  const ua = nav?.userAgent || '';
  const cores = nav?.hardwareConcurrency || 2;
  const deviceMemoryGb = typeof nav?.deviceMemory === 'number' ? nav.deviceMemory : 8;
  const isChromeOS = /\bCrOS\b/i.test(ua);
  const isMobile = /Android|iPhone|iPad|iPod/i.test(ua);

  let hasWebGpu = false;
  let gpuCanRunFull1024 = false;
  let gpuDesc = '';

  if (nav && 'gpu' in nav && nav.gpu) {
    try {
      const adapter = await nav.gpu.requestAdapter({ powerPreference: 'high-performance' });
      if (adapter) {
        hasWebGpu = true;
        const limits = adapter.limits;
        const maxBuf = limits?.maxBufferSize ?? 0;
        const maxStorage = limits?.maxStorageBufferBindingSize ?? 0;
        const hasF16 = adapter.features?.has('shader-f16') ?? false;
        const info = adapter.info;
        const isFallback = Boolean(info?.isFallbackAdapter || adapter.isFallbackAdapter);
        gpuDesc = `${info?.vendor || ''} ${info?.architecture || ''} ${info?.description || ''}`.toLowerCase();

        const isIntegratedOrSoftware =
          isFallback ||
          /swiftshader|llvmpipe|mesa|intel|uhd|iris|hd graphics|mali|adreno|powervr/i.test(gpuDesc);

        // Full 1024x1024 BiRefNet needs ~1.8+ GB VRAM + high buffer limits + fast discrete/Apple GPU.
        // Integrated Intel UHD/Iris GPUs (like Chromebook Plus CX34) share system RAM and hit
        // GPU watchdog timeouts (TDR) or tab hangs on the 520 MB 1024x1024 graph.
        gpuCanRunFull1024 =
          !isChromeOS &&
          !isMobile &&
          !isIntegratedOrSoftware &&
          deviceMemoryGb >= 8 &&
          cores >= 8 &&
          maxBuf >= 1024 * 1024 * 1024 &&
          maxStorage >= 256 * 1024 * 1024 &&
          hasF16;
      }
    } catch {
      hasWebGpu = false;
      gpuCanRunFull1024 = false;
    }
  }

  const tier: 'high' | 'low' = gpuCanRunFull1024 ? 'high' : 'low';
  const preferredDtype: ModelDtype = tier === 'high' ? 'fp16' : 'lite512';

  // Auto-limit CPU threads on constrained laptops so the browser UI thread never starves.
  // 1-2 threads on Chromebooks / <=8GB laptops keeps memory low and UI responsive.
  const wasmThreads =
    tier === 'high'
      ? Math.min(4, Math.max(1, Math.floor(cores / 2)))
      : isChromeOS || isMobile || deviceMemoryGb <= 4 || cores <= 4
        ? 1
        : 2;

  ort.env.wasm.numThreads = wasmThreads;
  if (ort.env.webgpu) {
    ort.env.webgpu.powerPreference = tier === 'high' ? 'high-performance' : 'low-power';
  }

  const reason =
    tier === 'high'
      ? `high-tier (${cores} cores, ${deviceMemoryGb}GB RAM, WebGPU discrete)`
      : `auto-limited (${isChromeOS ? 'ChromeOS, ' : ''}${cores} cores, ${deviceMemoryGb}GB RAM, ${hasWebGpu ? 'WebGPU iGPU/limited' : 'WASM'})`;

  cachedDeviceProfile = {
    tier,
    preferredDtype,
    hasWebGpu,
    gpuCanRunFull1024,
    wasmThreads,
    reason,
  };
  return cachedDeviceProfile;
}

async function ensureOrtRuntimeReady() {
  if (ortWasmInitialized) return;
  const wasmBinary = await ensureOrtWasmBinary(true);
  if (wasmBinary) {
    ort.env.wasm.wasmBinary = wasmBinary;
  }
  ortWasmInitialized = true;
}

export type WorkerRequest =
  | { type: 'CHECK_STATUS'; dtype?: ModelDtype }
  | { type: 'PRECACHE_MODEL'; dtype?: ModelDtype }
  | { type: 'DOWNLOAD_MODEL'; dtype?: ModelDtype }
  | { type: 'CLEAR_CACHE' }
  | {
      type: 'RUN_INFERENCE';
      id: string;
      dtype?: ModelDtype;
      rgbaBuffer: ArrayBuffer;
      width: number;
      height: number;
    };

export type WorkerResponse =
  | {
      type: 'STATUS_RESULT';
      dtype: ModelDtype;
      cached: boolean;
      backend: 'opfs' | 'idb' | 'none';
      sizeBytes: number;
      expectedBytes: number;
      sessionLoaded: boolean;
      ep: 'webgpu' | 'wasm';
    }
  | {
      type: 'DOWNLOAD_PROGRESS';
      progress: DownloadProgress;
    }
  | {
      type: 'MODEL_READY';
      dtype: ModelDtype;
      backend: 'opfs' | 'idb';
      sizeBytes: number;
      ep: 'webgpu' | 'wasm';
    }
  | {
      type: 'INFERENCE_STAGE';
      id: string;
      stage: string;
      percent: number;
    }
  | {
      type: 'INFERENCE_RESULT';
      id: string;
      alphaMask: ArrayBuffer;
      maskWidth: number;
      maskHeight: number;
      durationMs: number;
      backend: 'opfs' | 'idb';
      ep: 'webgpu' | 'wasm';
    }
  | {
      type: 'ERROR';
      id?: string;
      message: string;
    };

function post(msg: WorkerResponse, transfer?: Transferable[]) {
  if (transfer && transfer.length > 0) {
    self.postMessage(msg, transfer);
  } else {
    self.postMessage(msg);
  }
}

async function createSessionForDtype(
  dtype: ModelDtype,
  profile: DeviceProfile,
  onProgress?: (progress: DownloadProgress) => void
): Promise<{ session: ort.InferenceSession; backend: 'opfs' | 'idb'; sizeBytes: number; dtype: ModelDtype }> {
  if (activeSession && activeDtype === dtype && activeBackend) {
    const status = await checkModelStatus(dtype);
    return {
      session: activeSession,
      backend: activeBackend,
      sizeBytes: status.sizeBytes || status.expectedBytes,
      dtype,
    };
  }

  if (activeSession) {
    try {
      await activeSession.release();
    } catch {
      // ignore
    }
    activeSession = null;
  }

  await ensureOrtRuntimeReady();
  const { buffer, backend, sizeBytes } = await ensureModelDownloaded(dtype, onProgress, true);
  if (!buffer) {
    throw new Error('Failed to load model bytes from local storage.');
  }

  const baseSessionOpts = {
    graphOptimizationLevel: profile.tier === 'high' ? ('all' as const) : ('basic' as const),
    enableCpuMemArena: false,
    enableMemPattern: false,
    intraOpNumThreads: profile.wasmThreads,
    interOpNumThreads: 1,
    extra: {
      session: {
        disable_prepacking: '1',
        use_ort_model_bytes_directly: '1',
        use_ort_model_bytes_for_initializers: '1',
      },
      memory: {
        enable_memory_arena_shrinkage: 'cpu:0',
      },
    },
  };

  let session: ort.InferenceSession | null = null;

  // Only run WebGPU when the adapter is a capable high-tier GPU (with shader-f16).
  // Integrated Intel UHD/Iris GPUs (e.g. Chromebook Plus CX34) produce silent NaN/all-zero
  // fp16 outputs on WebGPU for BiRefNet_lite's GatherND/ScatterND ops, causing a blank
  // transparent cutout! Running lite512 on throttled WASM takes ~5s and is 100% bit-accurate.
  if (profile.hasWebGpu && profile.gpuCanRunFull1024 && dtype === 'fp16') {
    try {
      session = await ort.InferenceSession.create(buffer, {
        ...baseSessionOpts,
        executionProviders: ['webgpu'],
      });
      executionProviderUsed = 'webgpu';
    } catch {
      session = null;
    }
  }

  if (!session) {
    // Full 1024x1024 fp16 overflows 32-bit WASM heap -> auto-downgrade to lite512 for WASM!
    if (dtype === 'fp16') {
      return createSessionForDtype('lite512', profile, onProgress);
    }

    session = await ort.InferenceSession.create(buffer, {
      ...baseSessionOpts,
      executionProviders: ['wasm'],
    });
    executionProviderUsed = 'wasm';
  }

  activeSession = session;
  activeDtype = dtype;
  activeBackend = backend;

  return { session, backend, sizeBytes, dtype };
}

/**
 * Resize RGBA image to `dstSize x dstSize` and normalize using ImageNet mean/std.
 */
function preprocessRgbaToChw(
  srcRgba: Uint8ClampedArray,
  srcWidth: number,
  srcHeight: number,
  dstSize: number
): Float32Array {
  const planeSize = dstSize * dstSize;
  const chw = new Float32Array(3 * planeSize);

  const scaleX = srcWidth / dstSize;
  const scaleY = srcHeight / dstSize;

  const meanR = IMAGE_MEAN[0];
  const meanG = IMAGE_MEAN[1];
  const meanB = IMAGE_MEAN[2];
  const invStdR = 1 / IMAGE_STD[0];
  const invStdG = 1 / IMAGE_STD[1];
  const invStdB = 1 / IMAGE_STD[2];
  const inv255 = 1 / 255;

  for (let y = 0; y < dstSize; y++) {
    const srcY = Math.min(srcHeight - 1, Math.floor((y + 0.5) * scaleY));
    const rowOffset = y * dstSize;
    for (let x = 0; x < dstSize; x++) {
      const srcX = Math.min(srcWidth - 1, Math.floor((x + 0.5) * scaleX));
      const srcIdx = (srcY * srcWidth + srcX) * 4;

      const r = srcRgba[srcIdx] * inv255;
      const g = srcRgba[srcIdx + 1] * inv255;
      const b = srcRgba[srcIdx + 2] * inv255;

      const dstIdx = rowOffset + x;
      chw[dstIdx] = (r - meanR) * invStdR;
      chw[planeSize + dstIdx] = (g - meanG) * invStdG;
      chw[2 * planeSize + dstIdx] = (b - meanB) * invStdB;
    }
  }

  return chw;
}

self.onmessage = async (event: MessageEvent<WorkerRequest>) => {
  const req = event.data;

  try {
    const profile = await detectDeviceProfile();
    const targetDtype: ModelDtype = req.type === 'CLEAR_CACHE' ? profile.preferredDtype : req.dtype || profile.preferredDtype;

    if (req.type === 'CHECK_STATUS') {
      const status = await checkModelStatus(targetDtype);
      post({
        type: 'STATUS_RESULT',
        dtype: targetDtype,
        cached: status.cached,
        backend: status.backend,
        sizeBytes: status.sizeBytes,
        expectedBytes: status.expectedBytes,
        sessionLoaded: activeSession !== null && activeDtype === targetDtype,
        ep: executionProviderUsed,
      });
      return;
    }

    if (req.type === 'CLEAR_CACHE') {
      if (activeSession) {
        try {
          await activeSession.release();
        } catch {
          // ignore
        }
        activeSession = null;
        activeDtype = null;
        activeBackend = null;
      }
      await clearCachedModels();
      const status = await checkModelStatus(profile.preferredDtype);
      post({
        type: 'STATUS_RESULT',
        dtype: profile.preferredDtype,
        cached: status.cached,
        backend: status.backend,
        sizeBytes: status.sizeBytes,
        expectedBytes: status.expectedBytes,
        sessionLoaded: false,
        ep: executionProviderUsed,
      });
      return;
    }

    // Background pre-cache on page load: streams chunks straight into OPFS/IDB
    // WITHOUT compiling the ONNX session into RAM/VRAM until the user actually uploads an image!
    // This completely eliminates the landing-page tab freeze on low-RAM laptops / Chromebooks.
    if (req.type === 'PRECACHE_MODEL' || req.type === 'DOWNLOAD_MODEL') {
      await ensureOrtWasmBinary(false);
      const { backend, sizeBytes } = await ensureModelDownloaded(
        targetDtype,
        (progress) => {
          post({ type: 'DOWNLOAD_PROGRESS', progress });
        },
        false
      );
      post({
        type: 'MODEL_READY',
        dtype: targetDtype,
        backend,
        sizeBytes,
        ep: profile.hasWebGpu ? 'webgpu' : 'wasm',
      });
      return;
    }

    if (req.type === 'RUN_INFERENCE') {
      const t0 = performance.now();

      post({
        type: 'INFERENCE_STAGE',
        id: req.id,
        stage: 'Loading model...',
        percent: 8,
      });

      const runWithDtype = async (dtypeToRun: ModelDtype) => {
        const { session, backend, dtype: resolvedDtype } = await createSessionForDtype(
          dtypeToRun,
          profile,
          (progress) => {
            post({ type: 'DOWNLOAD_PROGRESS', progress });
          }
        );

        const inputSize = MODEL_META[resolvedDtype].inputSize;

        post({
          type: 'INFERENCE_STAGE',
          id: req.id,
          stage: 'Preparing image...',
          percent: 25,
        });

        const srcRgba = new Uint8ClampedArray(req.rgbaBuffer);
        const chwData = preprocessRgbaToChw(srcRgba, req.width, req.height, inputSize);
        const inputTensor = new ort.Tensor('float32', chwData, [1, 3, inputSize, inputSize]);

        post({
          type: 'INFERENCE_STAGE',
          id: req.id,
          stage: 'Removing background...',
          percent: 32,
        });

        const inputName = session.inputNames[0] || 'input_image';
        const feeds: Record<string, ort.Tensor> = { [inputName]: inputTensor };
        const results = await session.run(feeds);

        post({
          type: 'INFERENCE_STAGE',
          id: req.id,
          stage: 'Refining edges...',
          percent: 94,
        });

        const outputName = session.outputNames[0] || 'output_image';
        const outputTensor = results[outputName];
        const rawData = outputTensor.data;

        const pixelCount = inputSize * inputSize;
        const alphaMask = new Uint8Array(pixelCount);

        let validFiniteCount = 0;
        let opaqueCount = 0;
        let maxAlpha = 0;

        for (let i = 0; i < pixelCount; i++) {
          const val = Number(rawData[i]);
          if (Number.isFinite(val)) {
            validFiniteCount++;
            const sig = 1 / (1 + Math.exp(-val));
            const a = Math.max(0, Math.min(255, Math.round(sig * 255)));
            alphaMask[i] = a;
            if (a > maxAlpha) maxAlpha = a;
            if (a > 24) opaqueCount++;
          } else {
            alphaMask[i] = 0;
          }
        }

        // Release intermediate tensors promptly
        inputTensor.dispose?.();
        outputTensor.dispose?.();

        // Guard against silent WebGPU fp16 driver bugs (NaN overflow or all-zero output).
        // If WebGPU produced a corrupted/blank mask (< 0.2% visible pixels or > 5% NaNs),
        // throw so the caller automatically falls back to exact WASM CPU inference!
        if (
          executionProviderUsed === 'webgpu' &&
          (validFiniteCount < pixelCount * 0.95 || maxAlpha < 30 || opaqueCount < pixelCount * 0.002)
        ) {
          throw new Error('WebGPU produced blank/corrupted fp16 mask; retrying on WASM');
        }

        return { alphaMask, inputSize, backend };
      };

      let output: { alphaMask: Uint8Array; inputSize: number; backend: 'opfs' | 'idb' };
      try {
        output = await runWithDtype(targetDtype);
      } catch (firstErr) {
        // Auto-fallback: if full 1024x1024 fp16 fails (GPU OOM / device lost / bad_alloc),
        // automatically downgrade to lite512 and retry seamlessly!
        if (targetDtype !== 'lite512') {
          if (activeSession) {
            try {
              await activeSession.release();
            } catch {
              // ignore
            }
            activeSession = null;
          }
          profile.tier = 'low';
          profile.preferredDtype = 'lite512';
          profile.gpuCanRunFull1024 = false;
          output = await runWithDtype('lite512');
        } else if (executionProviderUsed === 'webgpu') {
          // If WebGPU failed even on lite512 (e.g. broken Chromebook GPU driver),
          // automatically fall back to throttled WASM CPU execution!
          if (activeSession) {
            try {
              await activeSession.release();
            } catch {
              // ignore
            }
            activeSession = null;
          }
          profile.hasWebGpu = false;
          output = await runWithDtype('lite512');
        } else {
          throw firstErr;
        }
      }

      const durationMs = Math.round(performance.now() - t0);

      post(
        {
          type: 'INFERENCE_RESULT',
          id: req.id,
          alphaMask: output.alphaMask.buffer as ArrayBuffer,
          maskWidth: output.inputSize,
          maskHeight: output.inputSize,
          durationMs,
          backend: output.backend,
          ep: executionProviderUsed,
        },
        [output.alphaMask.buffer as ArrayBuffer]
      );
      return;
    }
  } catch (err) {
    const message = err instanceof Error ? err.message : String(err);
    post({
      type: 'ERROR',
      id: req.type === 'RUN_INFERENCE' ? req.id : undefined,
      message,
    });
  }
};
