import { get as idbGet, set as idbSet, del as idbDel, createStore } from 'idb-keyval';

export type ModelDtype = 'fp16' | 'fp32';
export type StorageBackend = 'opfs' | 'idb' | 'none';

export interface ModelStatus {
  dtype: ModelDtype;
  cached: boolean;
  backend: StorageBackend;
  sizeBytes: number;
  expectedBytes: number;
  repoUrl: string;
}

export interface DownloadProgress {
  dtype: ModelDtype;
  loadedBytes: number;
  totalBytes: number;
  percent: number;
  backend: StorageBackend;
  stage: 'checking' | 'downloading' | 'writing-opfs' | 'writing-idb' | 'ready' | 'error';
  message: string;
}

interface ChunkManifest {
  fileName: string;
  totalBytes: number;
  chunkSize: number;
  parts: string[];
}

const MODEL_META: Record<
  ModelDtype,
  {
    fileName: string;
    baseDir: string;
    manifestUrl: string;
    expectedBytes: number;
    minValidBytes: number;
  }
> = {
  fp16: {
    fileName: 'birefnet_webgpu_fp16.onnx',
    baseDir: '/models/onnx-community/BiRefNet-ONNX/onnx/',
    manifestUrl: '/models/onnx-community/BiRefNet-ONNX/onnx/model_fp16.onnx.chunks.json',
    expectedBytes: 520175713,
    minValidBytes: 515000000,
  },
  fp32: {
    fileName: 'birefnet_model_fp32.onnx',
    baseDir: '/models/onnx-community/BiRefNet-ONNX/onnx/',
    manifestUrl: '/models/onnx-community/BiRefNet-ONNX/onnx/model.onnx.chunks.json',
    expectedBytes: 972666916,
    minValidBytes: 960000000,
  },
};

const ORT_WASM_META = {
  fileName: 'ort-wasm-simd-threaded.jsep.wasm',
  baseDir: '/ort/',
  manifestUrl: '/ort/ort-wasm-simd-threaded.jsep.wasm.chunks.json',
  expectedBytes: 29520971,
  minValidBytes: 29000000,
};

const CONFIG_FILES = [
  {
    name: 'birefnet_config.json',
    url: '/models/onnx-community/BiRefNet-ONNX/config.json',
  },
  {
    name: 'birefnet_preprocessor_config.json',
    url: '/models/onnx-community/BiRefNet-ONNX/preprocessor_config.json',
  },
];

const idbStore = createStore('removebg-birefnet-db', 'onnx-models');

async function getOpfsRoot(): Promise<FileSystemDirectoryHandle | null> {
  try {
    if (typeof navigator !== 'undefined' && navigator.storage && 'getDirectory' in navigator.storage) {
      const root = await navigator.storage.getDirectory();
      return await root.getDirectoryHandle('birefnet-onnx', { create: true });
    }
  } catch {
    // OPFS unavailable or blocked in this context
  }
  return null;
}

async function readCachedFile(
  fileName: string,
  minValidBytes: number
): Promise<{ buffer: ArrayBuffer; backend: 'opfs' | 'idb' } | null> {
  const opfsDir = await getOpfsRoot();
  if (opfsDir) {
    try {
      const fileHandle = await opfsDir.getFileHandle(fileName, { create: false });
      const file = await fileHandle.getFile();
      if (file.size >= minValidBytes) {
        const buffer = await file.arrayBuffer();
        return { buffer, backend: 'opfs' };
      }
    } catch {
      // Fall through to IDB
    }
  }

  try {
    const idbEntry = await idbGet<Blob | ArrayBuffer>(fileName, idbStore);
    if (idbEntry) {
      const buffer = idbEntry instanceof Blob ? await idbEntry.arrayBuffer() : idbEntry;
      if (buffer.byteLength >= minValidBytes) {
        return { buffer, backend: 'idb' };
      }
    }
  } catch {
    // Not in IDB
  }

  return null;
}

/**
 * Fetches a chunked binary asset described by `manifestUrl`, reconstructs it into a single
 * contiguous ArrayBuffer, and caches the reconstructed file in OPFS + IndexedDB backup.
 */
async function downloadAndReconstructChunkedFile(params: {
  cacheFileName: string;
  baseDir: string;
  manifestUrl: string;
  expectedBytes: number;
  minValidBytes: number;
  onChunkProgress?: (loadedBytes: number, totalBytes: number, backend: StorageBackend) => void;
  onStage?: (stage: DownloadProgress['stage'], message: string, backend: StorageBackend) => void;
}): Promise<{ buffer: ArrayBuffer; backend: 'opfs' | 'idb' }> {
  const existing = await readCachedFile(params.cacheFileName, params.minValidBytes);
  if (existing) {
    return existing;
  }

  const manifestRes = await fetch(params.manifestUrl, { cache: 'no-store' });
  if (!manifestRes.ok) {
    throw new Error(`Failed to fetch chunk manifest ${params.manifestUrl} (${manifestRes.status})`);
  }
  const manifest = (await manifestRes.json()) as ChunkManifest;
  const totalBytes = manifest.totalBytes || params.expectedBytes;

  const opfsDir = await getOpfsRoot();
  let opfsWritable: FileSystemWritableFileStream | null = null;
  if (opfsDir) {
    try {
      const fileHandle = await opfsDir.getFileHandle(params.cacheFileName, { create: true });
      if ('createWritable' in fileHandle) {
        opfsWritable = await fileHandle.createWritable();
      }
    } catch {
      opfsWritable = null;
    }
  }

  const fullBuffer = new Uint8Array(totalBytes);
  let loadedBytes = 0;

  try {
    for (let i = 0; i < manifest.parts.length; i++) {
      const partUrl = `${params.baseDir}${manifest.parts[i]}`;
      const res = await fetch(partUrl, { cache: 'no-store' });
      if (!res.ok) {
        throw new Error(`Failed to fetch chunk ${partUrl} (${res.status} ${res.statusText})`);
      }

      const reader = res.body?.getReader();
      if (reader) {
        try {
          while (true) {
            const { done, value } = await reader.read();
            if (done) break;
            if (value) {
              fullBuffer.set(value, loadedBytes);
              loadedBytes += value.byteLength;

              if (opfsWritable) {
                try {
                  await opfsWritable.write(value);
                } catch {
                  try {
                    await opfsWritable.abort();
                  } catch {
                    // ignore
                  }
                  opfsWritable = null;
                }
              }

              params.onChunkProgress?.(loadedBytes, totalBytes, opfsWritable ? 'opfs' : 'idb');
            }
          }
        } finally {
          reader.releaseLock();
        }
      } else {
        const partBuf = new Uint8Array(await res.arrayBuffer());
        fullBuffer.set(partBuf, loadedBytes);
        loadedBytes += partBuf.byteLength;
        if (opfsWritable) {
          try {
            await opfsWritable.write(partBuf);
          } catch {
            opfsWritable = null;
          }
        }
        params.onChunkProgress?.(loadedBytes, totalBytes, opfsWritable ? 'opfs' : 'idb');
      }
    }
  } catch (err) {
    if (opfsWritable) {
      try {
        await opfsWritable.abort();
      } catch {
        // ignore
      }
    }
    throw err;
  }

  let savedToOpfs = false;
  if (opfsWritable) {
    try {
      params.onStage?.('writing-opfs', 'Finalizing local file...', 'opfs');
      await opfsWritable.close();
      savedToOpfs = true;
    } catch {
      savedToOpfs = false;
    }
  }

  const finalSlice = loadedBytes === totalBytes ? fullBuffer.buffer : fullBuffer.slice(0, loadedBytes).buffer;

  let savedToIdb = false;
  try {
    params.onStage?.('writing-idb', 'Saving local backup...', savedToOpfs ? 'opfs' : 'idb');
    const blob = new Blob([finalSlice], { type: 'application/octet-stream' });
    await idbSet(params.cacheFileName, blob, idbStore);
    savedToIdb = true;
  } catch {
    savedToIdb = false;
  }

  const finalBackend: 'opfs' | 'idb' = savedToOpfs ? 'opfs' : savedToIdb ? 'idb' : 'opfs';
  return { buffer: finalSlice, backend: finalBackend };
}

export async function checkModelStatus(dtype: ModelDtype = 'fp16'): Promise<ModelStatus> {
  const meta = MODEL_META[dtype];

  const opfsDir = await getOpfsRoot();
  if (opfsDir) {
    try {
      const fileHandle = await opfsDir.getFileHandle(meta.fileName, { create: false });
      const file = await fileHandle.getFile();
      if (file.size >= meta.minValidBytes) {
        return {
          dtype,
          cached: true,
          backend: 'opfs',
          sizeBytes: file.size,
          expectedBytes: meta.expectedBytes,
          repoUrl: meta.manifestUrl,
        };
      }
    } catch {
      // Not in OPFS yet
    }
  }

  try {
    const idbEntry = await idbGet<Blob | ArrayBuffer>(meta.fileName, idbStore);
    if (idbEntry) {
      const size = idbEntry instanceof Blob ? idbEntry.size : idbEntry.byteLength;
      if (size >= meta.minValidBytes) {
        return {
          dtype,
          cached: true,
          backend: 'idb',
          sizeBytes: size,
          expectedBytes: meta.expectedBytes,
          repoUrl: meta.manifestUrl,
        };
      }
    }
  } catch {
    // IndexedDB unavailable or missing
  }

  return {
    dtype,
    cached: false,
    backend: 'none',
    sizeBytes: 0,
    expectedBytes: meta.expectedBytes,
    repoUrl: meta.manifestUrl,
  };
}

export async function getAllModelStatuses(): Promise<Record<ModelDtype, ModelStatus>> {
  const [fp16, fp32] = await Promise.all([checkModelStatus('fp16'), checkModelStatus('fp32')]);
  return { fp16, fp32 };
}

export async function readCachedModelBuffer(dtype: ModelDtype): Promise<{
  buffer: ArrayBuffer;
  backend: 'opfs' | 'idb';
} | null> {
  const meta = MODEL_META[dtype];
  return readCachedFile(meta.fileName, meta.minValidBytes);
}

/**
 * Reconstructs `ort-wasm-simd-threaded.jsep.wasm` from its <20 MiB repo chunks
 * on first load, caching it in OPFS + IndexedDB backup for instant offline reuse.
 */
export async function ensureOrtWasmBinary(): Promise<ArrayBuffer> {
  const { buffer } = await downloadAndReconstructChunkedFile({
    cacheFileName: ORT_WASM_META.fileName,
    baseDir: ORT_WASM_META.baseDir,
    manifestUrl: ORT_WASM_META.manifestUrl,
    expectedBytes: ORT_WASM_META.expectedBytes,
    minValidBytes: ORT_WASM_META.minValidBytes,
  });
  return buffer;
}

/**
 * Downloads and reconstructs BiRefNet-ONNX from the <20 MiB repo chunks into OPFS
 * (with IndexedDB as a backup), or returns the already-cached model from OPFS / IDB.
 */
export async function ensureModelDownloaded(
  dtype: ModelDtype = 'fp16',
  onProgress?: (progress: DownloadProgress) => void
): Promise<{ buffer: ArrayBuffer; backend: 'opfs' | 'idb' }> {
  const meta = MODEL_META[dtype];

  onProgress?.({
    dtype,
    loadedBytes: 0,
    totalBytes: meta.expectedBytes,
    percent: 0,
    backend: 'none',
    stage: 'checking',
    message: 'Loading model...',
  });

  // 1. Check if already cached in OPFS or IDB
  const existing = await readCachedModelBuffer(dtype);
  if (existing) {
    onProgress?.({
      dtype,
      loadedBytes: existing.buffer.byteLength,
      totalBytes: existing.buffer.byteLength,
      percent: 100,
      backend: existing.backend,
      stage: 'ready',
      message: 'Model ready',
    });
    return existing;
  }

  // Also cache config files into OPFS & IDB for offline parity
  await cacheConfigFiles();

  let lastReportedPercent = -1;
  const result = await downloadAndReconstructChunkedFile({
    cacheFileName: meta.fileName,
    baseDir: meta.baseDir,
    manifestUrl: meta.manifestUrl,
    expectedBytes: meta.expectedBytes,
    minValidBytes: meta.minValidBytes,
    onChunkProgress: (loadedBytes, totalBytes, backend) => {
      const percent = Math.min(99, Math.round((loadedBytes / totalBytes) * 100));
      if (percent !== lastReportedPercent) {
        lastReportedPercent = percent;
        onProgress?.({
          dtype,
          loadedBytes,
          totalBytes,
          percent,
          backend,
          stage: 'downloading',
          message: `Downloading model (${percent}%)...`,
        });
      }
    },
    onStage: (stage, message, backend) => {
      onProgress?.({
        dtype,
        loadedBytes: meta.expectedBytes,
        totalBytes: meta.expectedBytes,
        percent: 99,
        backend,
        stage,
        message,
      });
    },
  });

  onProgress?.({
    dtype,
    loadedBytes: result.buffer.byteLength,
    totalBytes: result.buffer.byteLength,
    percent: 100,
    backend: result.backend,
    stage: 'ready',
    message: 'Model ready',
  });

  return result;
}

async function cacheConfigFiles(): Promise<void> {
  const opfsDir = await getOpfsRoot();
  for (const cfg of CONFIG_FILES) {
    try {
      const res = await fetch(cfg.url);
      if (!res.ok) continue;
      const text = await res.text();
      if (opfsDir) {
        try {
          const fh = await opfsDir.getFileHandle(cfg.name, { create: true });
          if ('createWritable' in fh) {
            const w = await fh.createWritable();
            await w.write(text);
            await w.close();
          }
        } catch {
          // ignore
        }
      }
      await idbSet(cfg.name, text, idbStore);
    } catch {
      // ignore if offline and already cached
    }
  }
}

export async function clearCachedModels(): Promise<void> {
  const opfsDir = await getOpfsRoot();
  const names = [
    MODEL_META.fp16.fileName,
    MODEL_META.fp32.fileName,
    ORT_WASM_META.fileName,
  ];
  for (const name of names) {
    if (opfsDir) {
      try {
        await opfsDir.removeEntry(name);
      } catch {
        // ignore
      }
    }
    try {
      await idbDel(name, idbStore);
    } catch {
      // ignore
    }
  }
}

export function formatBytes(bytes: number): string {
  if (bytes === 0) return '0 B';
  const k = 1024;
  const sizes = ['B', 'KB', 'MB', 'GB'];
  const i = Math.floor(Math.log(bytes) / Math.log(k));
  return `${(bytes / Math.pow(k, i)).toFixed(i >= 2 ? 1 : 0)} ${sizes[i]}`;
}
