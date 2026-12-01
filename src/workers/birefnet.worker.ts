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
let activeGpuLimitPercent = 100;
let executionProviderUsed: 'webgpu' | 'wasm' = 'wasm';

// ─── Deep Real-Time Hardware & Engine Telemetry Hooks ───────────────────────────
// 1. WebGPU hook: intercepts real GPUComputePassEncoder.dispatchWorkgroups & GPUQueue.submit
//    calls inside ONNX Runtime Web and hashes actual workgroup dimensions (x, y, z) into an
//    81-cell (9x9) live activity bitmap.
// 2. WASM SharedArrayBuffer hook: captures the live WebAssembly.Memory SharedArrayBuffer when
//    ONNX Runtime instantiates its WASM heap and transfers a reference to the main thread!
//    Even while the worker thread is 100% blocked inside synchronous C++ OrtRun() on WASM,
//    the main thread samples 81 stride offsets across the live SharedArrayBuffer every ~280ms
//    and computes real byte-level memory mutation deltas per cell — proving live computation!
let liveGpuDispatches = 0;
let lastGpuDispatchReportTs = 0;
let activeInferenceJobId: string | null = null;
let expectedGpuDispatchesForRun = 0;
let gpuInstrumentationInstalled = false;
let capturedWasmMemory: WebAssembly.Memory | null = null;
let wasmMemorySentToMain = false;
const gpuCellHeat = new Uint8Array(81);

function emitWasmMemoryIfShared(mem: WebAssembly.Memory) {
  if (wasmMemorySentToMain) return;
  try {
    if (typeof SharedArrayBuffer !== 'undefined' && mem.buffer instanceof SharedArrayBuffer) {
      capturedWasmMemory = mem;
      wasmMemorySentToMain = true;
      self.postMessage({
        type: 'WASM_SHARED_MEMORY',
        memory: mem,
      });
    }
  } catch {
    // non-shared memory or cloning unsupported
  }
}

function installEngineTelemetryHooks() {
  if (gpuInstrumentationInstalled) return;
  gpuInstrumentationInstalled = true;

  // Hook 1: Capture ONNX Runtime's live WebAssembly.Memory (SharedArrayBuffer)
  try {
    const OrigWasmMemory = WebAssembly.Memory;
    const ProxiedMemory = new Proxy(OrigWasmMemory, {
      construct(target, args, newTarget) {
        const instance = Reflect.construct(target, args, newTarget) as WebAssembly.Memory;
        if (!capturedWasmMemory) {
          emitWasmMemoryIfShared(instance);
        }
        return instance;
      },
    });
    (WebAssembly as unknown as { Memory: typeof WebAssembly.Memory }).Memory = ProxiedMemory;
  } catch {
    // ignore if non-configurable
  }

  // Hook 2: Capture WebGPU shader dispatches (real workgroup x,y,z activity)
  try {
    const g = self as unknown as {
      GPUComputePassEncoder?: {
        prototype?: {
          dispatchWorkgroups?: (x: number, y?: number, z?: number) => unknown;
        };
      };
    };
    const proto = g.GPUComputePassEncoder?.prototype;
    if (proto && typeof proto.dispatchWorkgroups === 'function') {
      const origDispatch = proto.dispatchWorkgroups;
      proto.dispatchWorkgroups = function (this: unknown, x: number, y = 1, z = 1) {
        liveGpuDispatches++;
        // Map the real shader workgroup signature into specific 9x9 cells
        const cellA = Math.abs((liveGpuDispatches * 7 + x * 3 + y * 11 + z * 17)) % 81;
        const cellB = (cellA + 1 + (x % 8)) % 81;
        gpuCellHeat[cellA] = Math.min(255, gpuCellHeat[cellA] + 95);
        gpuCellHeat[cellB] = Math.min(255, gpuCellHeat[cellB] + 55);

        if (activeInferenceJobId) {
          const now = performance.now();
          if (now - lastGpuDispatchReportTs >= 260) {
            lastGpuDispatchReportTs = now;
            const snapshot = new Uint8Array(gpuCellHeat);
            // Gentle decay on worker side between snapshots
            for (let i = 0; i < 81; i++) {
              gpuCellHeat[i] = Math.floor(gpuCellHeat[i] * 0.45);
            }
            post(
              {
                type: 'INFERENCE_GPU_TICK',
                id: activeInferenceJobId,
                dispatchesDone: liveGpuDispatches,
                expectedDispatches: expectedGpuDispatchesForRun,
                cellActivity: snapshot.buffer,
              },
              [snapshot.buffer]
            );
          }
        }
        return origDispatch.call(this, x, y, z);
      };
    }
  } catch {
    // ignore
  }
}

installEngineTelemetryHooks();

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
      gpuLimitPercent?: number;
      expectedGpuDispatches?: number;
      rgbaBuffer: ArrayBuffer;
      width: number;
      height: number;
    };

export type InferencePhase =
  | 'downloading'
  | 'initializing'
  | 'preprocessing'
  | 'inferencing'
  | 'postprocessing';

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
      tier: 'high' | 'low';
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
      tier: 'high' | 'low';
    }
  | {
      type: 'INFERENCE_STAGE';
      id: string;
      phase: InferencePhase;
      stage: string;
      dtype: ModelDtype;
      ep: 'webgpu' | 'wasm';
      sessionWasCold: boolean;
    }
  | {
      type: 'WASM_SHARED_MEMORY';
      memory: WebAssembly.Memory;
    }
  | {
      type: 'INFERENCE_GPU_TICK';
      id: string;
      dispatchesDone: number;
      expectedDispatches: number;
      cellActivity: ArrayBuffer;
    }
  | {
      type: 'INFERENCE_RESULT';
      id: string;
      alphaMask: ArrayBuffer;
      maskWidth: number;
      maskHeight: number;
      durationMs: number;
      initDurationMs: number;
      inferDurationMs: number;
      totalGpuDispatches: number;
      backend: 'opfs' | 'idb';
      ep: 'webgpu' | 'wasm';
      dtypeUsed: ModelDtype;
      sessionWasCold: boolean;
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
  gpuLimitPercent: number,
  explicitUserChoice: boolean,
  onProgress?: (progress: DownloadProgress) => void,
  onInitializing?: (resolvedDtype: ModelDtype, expectedEp: 'webgpu' | 'wasm') => void
): Promise<{
  session: ort.InferenceSession;
  backend: 'opfs' | 'idb';
  sizeBytes: number;
  dtype: ModelDtype;
  wasCold: boolean;
  initDurationMs: number;
}> {
  const clampedLimit = Math.max(0, Math.min(100, Math.round(gpuLimitPercent)));
  const needsRebuild =
    !activeSession ||
    activeDtype !== dtype ||
    !activeBackend ||
    activeGpuLimitPercent !== clampedLimit;

  if (!needsRebuild && activeSession && activeBackend) {
    const status = await checkModelStatus(dtype);
    return {
      session: activeSession,
      backend: activeBackend,
      sizeBytes: status.sizeBytes || status.expectedBytes,
      dtype,
      wasCold: false,
      initDurationMs: 0,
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

  // Scale threads and WebGPU power preference according to the user's GPU/compute limit slider (0–100%)
  const maxThreads = Math.max(1, Math.min(4, self.navigator?.hardwareConcurrency || 2));
  const scaledThreads =
    clampedLimit <= 25
      ? 1
      : Math.max(1, Math.min(profile.wasmThreads, Math.ceil((maxThreads * clampedLimit) / 100)));

  ort.env.wasm.numThreads = scaledThreads;
  if (ort.env.webgpu) {
    ort.env.webgpu.powerPreference = clampedLimit >= 75 ? 'high-performance' : 'low-power';
  }

  await ensureOrtRuntimeReady();
  const { buffer, backend, sizeBytes } = await ensureModelDownloaded(dtype, onProgress, true);
  if (!buffer) {
    throw new Error('Failed to load model bytes from local storage.');
  }

  const baseSessionOpts = {
    graphOptimizationLevel: clampedLimit >= 75 && profile.tier === 'high' ? ('all' as const) : ('basic' as const),
    enableCpuMemArena: false,
    enableMemPattern: false,
    intraOpNumThreads: scaledThreads,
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
  const initStart = performance.now();

  const allowWebGpu =
    clampedLimit > 0 &&
    profile.hasWebGpu &&
    dtype === 'fp16' &&
    (profile.gpuCanRunFull1024 || explicitUserChoice);

  if (allowWebGpu) {
    onInitializing?.(dtype, 'webgpu');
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
    // Full 1024x1024 fp16 overflows the 32-bit WASM heap -> auto-downgrade to lite512 for WASM!
    if (dtype === 'fp16') {
      return createSessionForDtype('lite512', profile, clampedLimit, false, onProgress, onInitializing);
    }

    onInitializing?.(dtype, 'wasm');
    session = await ort.InferenceSession.create(buffer, {
      ...baseSessionOpts,
      executionProviders: ['wasm'],
    });
    executionProviderUsed = 'wasm';
  }

  const initDurationMs = Math.round(performance.now() - initStart);

  activeSession = session;
  activeDtype = dtype;
  activeBackend = backend;
  activeGpuLimitPercent = clampedLimit;

  return { session, backend, sizeBytes, dtype, wasCold: true, initDurationMs };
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
        tier: profile.tier,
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
        tier: profile.tier,
      });
      return;
    }

    // Background pre-cache on page load: streams chunks straight into OPFS/IDB
    // WITHOUT compiling the ONNX session into RAM/VRAM until the user actually uploads an image!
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
        ep: profile.hasWebGpu && targetDtype === 'fp16' ? 'webgpu' : 'wasm',
        tier: profile.tier,
      });
      return;
    }

    if (req.type === 'RUN_INFERENCE') {
      const t0 = performance.now();
      const gpuLimitPercent = typeof req.gpuLimitPercent === 'number' ? req.gpuLimitPercent : 100;
      const explicitUserChoice = Boolean(req.dtype);
      const requestedDtype: ModelDtype =
        gpuLimitPercent === 0 ? 'lite512' : targetDtype;

      const runWithDtype = async (dtypeToRun: ModelDtype, isExplicit: boolean) => {
        const expectedEp: 'webgpu' | 'wasm' =
          gpuLimitPercent > 0 && profile.hasWebGpu && dtypeToRun === 'fp16' ? 'webgpu' : 'wasm';

        post({
          type: 'INFERENCE_STAGE',
          id: req.id,
          phase: 'downloading',
          stage: 'Loading model...',
          dtype: dtypeToRun,
          ep: expectedEp,
          sessionWasCold: activeSession === null || activeDtype !== dtypeToRun,
        });

        const {
          session,
          backend,
          dtype: resolvedDtype,
          wasCold,
          initDurationMs,
        } = await createSessionForDtype(
          dtypeToRun,
          profile,
          gpuLimitPercent,
          isExplicit,
          (progress) => {
            post({ type: 'DOWNLOAD_PROGRESS', progress });
          },
          (initDtype, initEp) => {
            post({
              type: 'INFERENCE_STAGE',
              id: req.id,
              phase: 'initializing',
              stage: 'Starting engine...',
              dtype: initDtype,
              ep: initEp,
              sessionWasCold: true,
            });
          }
        );

        const inputSize = MODEL_META[resolvedDtype].inputSize;

        post({
          type: 'INFERENCE_STAGE',
          id: req.id,
          phase: 'preprocessing',
          stage: 'Preparing image...',
          dtype: resolvedDtype,
          ep: executionProviderUsed,
          sessionWasCold: wasCold,
        });

        const srcRgba = new Uint8ClampedArray(req.rgbaBuffer);
        const chwData = preprocessRgbaToChw(srcRgba, req.width, req.height, inputSize);
        const inputTensor = new ort.Tensor('float32', chwData, [1, 3, inputSize, inputSize]);

        post({
          type: 'INFERENCE_STAGE',
          id: req.id,
          phase: 'inferencing',
          stage: 'Removing background...',
          dtype: resolvedDtype,
          ep: executionProviderUsed,
          sessionWasCold: wasCold,
        });

        const inferStart = performance.now();
        liveGpuDispatches = 0;
        gpuCellHeat.fill(0);
        lastGpuDispatchReportTs = inferStart;
        activeInferenceJobId = req.id;
        expectedGpuDispatchesForRun = req.expectedGpuDispatches || 0;

        let results: ort.InferenceSession.OnnxValueMapType;
        try {
          const inputName = session.inputNames[0] || 'input_image';
          const feeds: Record<string, ort.Tensor> = { [inputName]: inputTensor };
          results = await session.run(feeds);
        } finally {
          activeInferenceJobId = null;
        }
        const totalGpuDispatches = liveGpuDispatches;

        if (gpuLimitPercent < 100 && gpuLimitPercent > 0) {
          const paceDelayMs = Math.round(((100 - gpuLimitPercent) / 100) * 600);
          await new Promise((r) => setTimeout(r, paceDelayMs));
        }
        const inferDurationMs = Math.round(performance.now() - inferStart);

        post({
          type: 'INFERENCE_STAGE',
          id: req.id,
          phase: 'postprocessing',
          stage: 'Refining edges...',
          dtype: resolvedDtype,
          ep: executionProviderUsed,
          sessionWasCold: wasCold,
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

        inputTensor.dispose?.();
        outputTensor.dispose?.();

        if (
          executionProviderUsed === 'webgpu' &&
          (validFiniteCount < pixelCount * 0.95 || maxAlpha < 30 || opaqueCount < pixelCount * 0.002)
        ) {
          throw new Error('WebGPU produced blank/corrupted fp16 mask; retrying on WASM');
        }

        return {
          alphaMask,
          inputSize,
          backend,
          dtypeUsed: resolvedDtype,
          wasCold,
          initDurationMs,
          inferDurationMs,
          totalGpuDispatches,
        };
      };

      let output: {
        alphaMask: Uint8Array;
        inputSize: number;
        backend: 'opfs' | 'idb';
        dtypeUsed: ModelDtype;
        wasCold: boolean;
        initDurationMs: number;
        inferDurationMs: number;
        totalGpuDispatches: number;
      };
      try {
        output = await runWithDtype(requestedDtype, explicitUserChoice);
      } catch (firstErr) {
        if (requestedDtype !== 'lite512') {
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
          output = await runWithDtype('lite512', false);
        } else if (executionProviderUsed === 'webgpu') {
          if (activeSession) {
            try {
              await activeSession.release();
            } catch {
              // ignore
            }
            activeSession = null;
          }
          profile.hasWebGpu = false;
          output = await runWithDtype('lite512', false);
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
          initDurationMs: output.initDurationMs,
          inferDurationMs: output.inferDurationMs,
          totalGpuDispatches: output.totalGpuDispatches,
          backend: output.backend,
          ep: executionProviderUsed,
          dtypeUsed: output.dtypeUsed,
          sessionWasCold: output.wasCold,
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
