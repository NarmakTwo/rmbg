import { get as idbGet, set as idbSet, del as idbDel, createStore } from 'idb-keyval';

export type ModelDtype = 'fp16' | 'lite512';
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

export const MODEL_META: Record<
  ModelDtype,
  {
    fileName: string;
    baseDir: string;
    manifestUrl: string;
    expectedBytes: number;
    minValidBytes: number;
    inputSize: number;
  }
> = {
  fp16: {
    fileName: 'birefnet_webgpu_fp16.onnx',
    baseDir: '/models/onnx-community/BiRefNet-ONNX/onnx/',
    manifestUrl: '/models/onnx-community/BiRefNet-ONNX/onnx/model_fp16.onnx.chunks.json',
    expectedBytes: 520175713,
    minValidBytes: 515000000,
    inputSize: 1024,
  },
  lite512: {
    fileName: 'birefnet_lite_512_fp16.onnx',
    baseDir: '/models/onnx-community/BiRefNet-ONNX/onnx/',
    manifestUrl: '/models/onnx-community/BiRefNet-ONNX/onnx/model_lite_512_fp16.onnx.chunks.json',
    expectedBytes: 98484532,
    minValidBytes: 95000000,
    inputSize: 512,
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
 * Fetches a chunked binary asset described by `manifestUrl` and caches it to disk.
 *
 * Low-RAM streaming architecture (prevents tab freezes/OOM on Chromebooks & 4–8 GB laptops):
 * - When OPFS is available, streams each chunk straight to disk via `FileSystemWritableFileStream`
 *   WITHOUT allocating a giant contiguous RAM buffer or duplicating the file into IndexedDB.
 * - Only allocates in RAM + writes to IndexedDB when OPFS is unavailable (true fallback).
 * - If `returnBuffer` is false (e.g. background pre-cache), returns `buffer: null` so peak RAM
 *   during initial page load stays near ~20 MB instead of 1.5+ GB!
 */
async function downloadAndCacheChunkedFile(params: {
  cacheFileName: string;
  baseDir: string;
  manifestUrl: string;
  expectedBytes: number;
  minValidBytes: number;
  returnBuffer: boolean;
  onChunkProgress?: (loadedBytes: number, totalBytes: number, backend: StorageBackend) => void;
  onStage?: (stage: DownloadProgress['stage'], message: string, backend: StorageBackend) => void;
}): Promise<{ buffer: ArrayBuffer | null; backend: 'opfs' | 'idb'; sizeBytes: number }> {
  // 1. Check existing OPFS or IDB cache first
  const opfsDir = await getOpfsRoot();
  if (opfsDir) {
    try {
      const fh = await opfsDir.getFileHandle(params.cacheFileName, { create: false });
      const file = await fh.getFile();
      if (file.size >= params.minValidBytes) {
        return {
          buffer: params.returnBuffer ? await file.arrayBuffer() : null,
          backend: 'opfs',
          sizeBytes: file.size,
        };
      }
    } catch {
      // Not in OPFS yet
    }
  }

  try {
    const idbEntry = await idbGet<Blob | ArrayBuffer>(params.cacheFileName, idbStore);
    if (idbEntry) {
      const size = idbEntry instanceof Blob ? idbEntry.size : idbEntry.byteLength;
      if (size >= params.minValidBytes) {
        return {
          buffer: params.returnBuffer
            ? idbEntry instanceof Blob
              ? await idbEntry.arrayBuffer()
              : idbEntry
            : null,
          backend: 'idb',
          sizeBytes: size,
        };
      }
    }
  } catch {
    // Not in IDB
  }

  // 2. Fetch chunk manifest from local repository
  const manifestRes = await fetch(params.manifestUrl, { cache: 'no-store' });
  if (!manifestRes.ok) {
    throw new Error(`Failed to fetch chunk manifest ${params.manifestUrl} (${manifestRes.status})`);
  }
  const manifest = (await manifestRes.json()) as ChunkManifest;
  const totalBytes = manifest.totalBytes || params.expectedBytes;

  // 3. Prefer streaming straight to OPFS with zero full-file RAM accumulation
  let opfsWritable: FileSystemWritableFileStream | null = null;
  let opfsFileHandle: FileSystemFileHandle | null = null;
  if (opfsDir) {
    try {
      opfsFileHandle = await opfsDir.getFileHandle(params.cacheFileName, { create: true });
      if ('createWritable' in opfsFileHandle) {
        opfsWritable = await opfsFileHandle.createWritable();
      }
    } catch {
      opfsWritable = null;
      opfsFileHandle = null;
    }
  }

  // Only accumulate chunks in RAM if OPFS streaming is unavailable (IDB fallback path)
  const fallbackChunks: Uint8Array[] | null = opfsWritable ? null : [];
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
              loadedBytes += value.byteLength;

              if (opfsWritable) {
                try {
                  await opfsWritable.write(value);
                } catch {
                  // OPFS write failed mid-stream; abort OPFS and throw so caller can retry cleanly
                  try {
                    await opfsWritable.abort();
                  } catch {
                    // ignore
                  }
                  opfsWritable = null;
                  throw new Error('OPFS write interrupted');
                }
              } else if (fallbackChunks) {
                fallbackChunks.push(value);
              }

              params.onChunkProgress?.(loadedBytes, totalBytes, opfsWritable ? 'opfs' : 'idb');
            }
          }
        } finally {
          reader.releaseLock();
        }
      } else {
        const partBuf = new Uint8Array(await res.arrayBuffer());
        loadedBytes += partBuf.byteLength;
        if (opfsWritable) {
          await opfsWritable.write(partBuf);
        } else if (fallbackChunks) {
          fallbackChunks.push(partBuf);
        }
        params.onChunkProgress?.(loadedBytes, totalBytes, opfsWritable ? 'opfs' : 'idb');
      }

      // Brief yield between chunks so low-power CPUs stay completely responsive
      await new Promise((r) => setTimeout(r, 0));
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

  // Finalize OPFS stream (zero RAM duplication into IDB!)
  if (opfsWritable && opfsFileHandle) {
    params.onStage?.('writing-opfs', 'Finalizing local file...', 'opfs');
    await opfsWritable.close();
    const file = await opfsFileHandle.getFile();
    return {
      buffer: params.returnBuffer ? await file.arrayBuffer() : null,
      backend: 'opfs',
      sizeBytes: file.size,
    };
  }

  // Fallback: OPFS unavailable -> save Blob to IndexedDB
  params.onStage?.('writing-idb', 'Saving to local storage...', 'idb');
  const blob = new Blob((fallbackChunks ?? []) as BlobPart[], { type: 'application/octet-stream' });
  try {
    await idbSet(params.cacheFileName, blob, idbStore);
  } catch {
    // Even if IDB quota is tight, still allow returning the buffer for the current run
  }

  return {
    buffer: params.returnBuffer ? await blob.arrayBuffer() : null,
    backend: 'idb',
    sizeBytes: blob.size,
  };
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

export async function readCachedModelBuffer(dtype: ModelDtype): Promise<{
  buffer: ArrayBuffer;
  backend: 'opfs' | 'idb';
} | null> {
  const meta = MODEL_META[dtype];
  return readCachedFile(meta.fileName, meta.minValidBytes);
}

/**
 * Reconstructs `ort-wasm-simd-threaded.jsep.wasm` from its <20 MiB repo chunks
 * on first load, caching it in OPFS (or IndexedDB fallback).
 */
export async function ensureOrtWasmBinary(returnBuffer = true): Promise<ArrayBuffer | null> {
  const { buffer } = await downloadAndCacheChunkedFile({
    cacheFileName: ORT_WASM_META.fileName,
    baseDir: ORT_WASM_META.baseDir,
    manifestUrl: ORT_WASM_META.manifestUrl,
    expectedBytes: ORT_WASM_META.expectedBytes,
    minValidBytes: ORT_WASM_META.minValidBytes,
    returnBuffer,
  });
  return buffer;
}

/**
 * Downloads and caches BiRefNet-ONNX chunks into OPFS (with IndexedDB fallback).
 * When `loadIntoMemory` is false (background pre-cache), streams to disk with ~20 MB RAM.
 */
export async function ensureModelDownloaded(
  dtype: ModelDtype = 'fp16',
  onProgress?: (progress: DownloadProgress) => void,
  loadIntoMemory = true
): Promise<{ buffer: ArrayBuffer | null; backend: 'opfs' | 'idb'; sizeBytes: number }> {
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

  await cacheConfigFiles();

  let lastReportedPercent = -1;
  const result = await downloadAndCacheChunkedFile({
    cacheFileName: meta.fileName,
    baseDir: meta.baseDir,
    manifestUrl: meta.manifestUrl,
    expectedBytes: meta.expectedBytes,
    minValidBytes: meta.minValidBytes,
    returnBuffer: loadIntoMemory,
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
    loadedBytes: result.sizeBytes,
    totalBytes: result.sizeBytes,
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
            continue;
          }
        } catch {
          // fallback to IDB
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
    MODEL_META.lite512.fileName,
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
