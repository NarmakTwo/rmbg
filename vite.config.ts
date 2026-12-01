import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import path from 'node:path';

export default defineConfig({
  plugins: [react()],
  resolve: {
    alias: {
      // Use the non-bundled external-WASM build of onnxruntime-web/all so Vite does NOT
      // inline or emit the 28 MiB ort-wasm-simd-threaded.jsep.wasm into dist/assets/.
      // Instead, our worker reconstructs the WASM binary from <20 MiB chunks in /ort/
      // and caches it in OPFS + IndexedDB.
      'onnxruntime-web/all': path.resolve(
        __dirname,
        'node_modules/onnxruntime-web/dist/ort.all.min.mjs'
      ),
    },
  },
  optimizeDeps: {
    exclude: ['onnxruntime-web', 'onnxruntime-web/all', '@huggingface/transformers'],
  },
  worker: {
    format: 'es',
  },
  server: {
    headers: {
      'Cross-Origin-Opener-Policy': 'same-origin',
      'Cross-Origin-Embedder-Policy': 'credentialless',
    },
  },
  preview: {
    headers: {
      'Cross-Origin-Opener-Policy': 'same-origin',
      'Cross-Origin-Embedder-Policy': 'credentialless',
    },
  },
});
