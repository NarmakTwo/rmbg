/// <reference lib="webworker" />
import * as ort from 'onnxruntime-web/all';
import {
  ensureModelDownloaded,
  ensureOrtWasmBinary,
  checkModelStatus,
  clearCachedModels,
  type ModelDtype,
  type DownloadProgress,
} from '../lib/modelStorage';

// Configure ONNX Runtime Web to load its JS glue from local /ort/ and receive
// the reconstructed WASM binary via ort.env.wasm.wasmBinary (cached in OPFS/IDB).
ort.env.wasm.wasmPaths = '/ort/';
ort.env.wasm.numThreads = Math.min(4, self.navigator?.hardwareConcurrency || 2);
ort.env.logLevel = 'error';
if (ort.env.webgpu) {
  ort.env.webgpu.powerPreference = 'high-performance';
}

let ortWasmInitialized = false;
async function ensureOrtRuntimeReady() {
  if (ortWasmInitialized) return;
  const wasmBinary = await ensureOrtWasmBinary();
  ort.env.wasm.wasmBinary = wasmBinary;
  ortWasmInitialized = true;
}

const MODEL_INPUT_SIZE = 1024;
const IMAGE_MEAN = [0.485, 0.456, 0.406];
const IMAGE_STD = [0.229, 0.224, 0.225];

let activeSession: ort.InferenceSession | null = null;
let activeDtype: ModelDtype | null = null;
let activeBackend: 'opfs' | 'idb' | null = null;
let executionProviderUsed: 'webgpu' | 'wasm' = 'wasm';

export type WorkerRequest =
  | { type: 'CHECK_STATUS'; dtype: ModelDtype }
  | { type: 'DOWNLOAD_MODEL'; dtype: ModelDtype }
  | { type: 'CLEAR_CACHE' }
  | {
      type: 'RUN_INFERENCE';
      id: string;
      dtype: ModelDtype;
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
      alphaMask: ArrayBuffer; // Uint8Array of length MODEL_INPUT_SIZE * MODEL_INPUT_SIZE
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

async function getOrCreateSession(
  dtype: ModelDtype,
  onProgress?: (progress: DownloadProgress) => void
): Promise<{ session: ort.InferenceSession; backend: 'opfs' | 'idb'; sizeBytes: number }> {
  if (activeSession && activeDtype === dtype && activeBackend) {
    const status = await checkModelStatus(dtype);
    return {
      session: activeSession,
      backend: activeBackend,
      sizeBytes: status.sizeBytes || status.expectedBytes,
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

  const [{ buffer, backend }] = await Promise.all([
    ensureModelDownloaded(dtype, onProgress),
    ensureOrtRuntimeReady(),
  ]);
  const sizeBytes = buffer.byteLength;

  // Try WebGPU first if available in the browser, else WASM.
  // CRITICAL: Disable CPU memory arena and memory pattern pre-allocation!
  // Without enableCpuMemArena: false and enableMemPattern: false, ONNX Runtime pre-allocates
  // an 8.4 GB memory arena for BiRefNet's 1024x1024 feature maps, which exceeds the 4 GB
  // 32-bit WebAssembly address space limit and throws "OrtRun() ERROR_CODE: 6, std::bad_alloc".
  // Disabling the arena reduces peak memory from 8,447 MB to ~650 MB.
  const hasWebGpu = typeof self.navigator !== 'undefined' && 'gpu' in self.navigator;
  let session: ort.InferenceSession | null = null;

  if (hasWebGpu) {
    try {
      session = await ort.InferenceSession.create(buffer, {
        executionProviders: ['webgpu'],
        graphOptimizationLevel: 'all',
        enableCpuMemArena: false,
        enableMemPattern: false,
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
      });
      executionProviderUsed = 'webgpu';
    } catch {
      session = null;
    }
  }

  if (!session) {
    session = await ort.InferenceSession.create(buffer, {
      executionProviders: ['wasm'],
      graphOptimizationLevel: 'all',
      enableCpuMemArena: false,
      enableMemPattern: false,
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
    });
    executionProviderUsed = 'wasm';
  }

  activeSession = session;
  activeDtype = dtype;
  activeBackend = backend;

  return { session, backend, sizeBytes };
}

/**
 * Resize RGBA image to 1024x1024 and normalize using BiRefNet preprocessor_config.json:
 * rescale_factor: 1/255, mean: [0.485, 0.456, 0.406], std: [0.229, 0.224, 0.225]
 */
function preprocessRgbaToChw(
  srcRgba: Uint8ClampedArray,
  srcWidth: number,
  srcHeight: number
): Float32Array {
  const dstSize = MODEL_INPUT_SIZE;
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
    if (req.type === 'CHECK_STATUS') {
      const status = await checkModelStatus(req.dtype);
      post({
        type: 'STATUS_RESULT',
        dtype: req.dtype,
        cached: status.cached,
        backend: status.backend,
        sizeBytes: status.sizeBytes,
        expectedBytes: status.expectedBytes,
        sessionLoaded: activeSession !== null && activeDtype === req.dtype,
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
      const status = await checkModelStatus('fp16');
      post({
        type: 'STATUS_RESULT',
        dtype: 'fp16',
        cached: status.cached,
        backend: status.backend,
        sizeBytes: status.sizeBytes,
        expectedBytes: status.expectedBytes,
        sessionLoaded: false,
        ep: executionProviderUsed,
      });
      return;
    }

    if (req.type === 'DOWNLOAD_MODEL') {
      const { backend, sizeBytes } = await getOrCreateSession(req.dtype, (progress) => {
        post({ type: 'DOWNLOAD_PROGRESS', progress });
      });
      post({
        type: 'MODEL_READY',
        dtype: req.dtype,
        backend,
        sizeBytes,
        ep: executionProviderUsed,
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

      const { session, backend } = await getOrCreateSession(req.dtype, (progress) => {
        post({ type: 'DOWNLOAD_PROGRESS', progress });
      });

      post({
        type: 'INFERENCE_STAGE',
        id: req.id,
        stage: 'Preparing image...',
        percent: 25,
      });

      const srcRgba = new Uint8ClampedArray(req.rgbaBuffer);
      const chwData = preprocessRgbaToChw(srcRgba, req.width, req.height);
      const inputTensor = new ort.Tensor('float32', chwData, [1, 3, MODEL_INPUT_SIZE, MODEL_INPUT_SIZE]);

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

      const pixelCount = MODEL_INPUT_SIZE * MODEL_INPUT_SIZE;
      const alphaMask = new Uint8Array(pixelCount);

      // Apply sigmoid(x) * 255 as specified in BiRefNet-ONNX README
      for (let i = 0; i < pixelCount; i++) {
        const val = Number(rawData[i]);
        const sig = 1 / (1 + Math.exp(-val));
        alphaMask[i] = Math.max(0, Math.min(255, Math.round(sig * 255)));
      }

      const durationMs = Math.round(performance.now() - t0);

      post(
        {
          type: 'INFERENCE_RESULT',
          id: req.id,
          alphaMask: alphaMask.buffer,
          maskWidth: MODEL_INPUT_SIZE,
          maskHeight: MODEL_INPUT_SIZE,
          durationMs,
          backend,
          ep: executionProviderUsed,
        },
        [alphaMask.buffer]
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
