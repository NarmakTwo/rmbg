import React, { useEffect, useRef, useState, useCallback } from 'react';
import { FaGithub } from 'react-icons/fa';
import { Navbar } from './components/Navbar';
import { HeroSection, type ModelChoice } from './components/HeroSection';
import { EditorWorkspace, type StudioJob } from './components/EditorWorkspace';
import { useBiRefNet } from './lib/useBiRefNet';
import type { ModelDtype } from './lib/modelStorage';
import { registerOfflineServiceWorker } from './lib/registerSw';

export function App() {
  const { state: modelState, segmentImage } = useBiRefNet();

  const [activeJob, setActiveJob] = useState<StudioJob | null>(null);
  const [selectedModel, setSelectedModel] = useState<ModelChoice>(() => {
    try {
      const saved = window.localStorage.getItem('removebg_model_choice');
      if (saved === 'auto' || saved === 'lite512' || saved === 'fp16') return saved;
    } catch {
      // ignore
    }
    return 'auto';
  });
  const [gpuLimitPercent, setGpuLimitPercent] = useState<number>(() => {
    try {
      const saved = window.localStorage.getItem('removebg_gpu_limit');
      if (saved !== null) {
        const parsed = Number(saved);
        if (!Number.isNaN(parsed) && parsed >= 0 && parsed <= 100) return parsed;
      }
    } catch {
      // ignore
    }
    return 100;
  });
  const hiddenFileInputRef = useRef<HTMLInputElement | null>(null);

  const handleSelectModel = useCallback((choice: ModelChoice) => {
    setSelectedModel(choice);
    try {
      window.localStorage.setItem('removebg_model_choice', choice);
    } catch {
      // ignore
    }
  }, []);

  const handleChangeGpuLimit = useCallback((pct: number) => {
    setGpuLimitPercent(pct);
    try {
      window.localStorage.setItem('removebg_gpu_limit', String(pct));
    } catch {
      // ignore
    }
  }, []);

  useEffect(() => {
    registerOfflineServiceWorker();
  }, []);

  const processLoadedImage = useCallback(
    async (objectUrl: string, fileName: string, dtypeOverride?: ModelDtype, gpuLimitOverride?: number) => {
      const effectiveGpuLimit = gpuLimitOverride ?? gpuLimitPercent;
      const effectiveDtype: ModelDtype | undefined =
        dtypeOverride ?? (selectedModel === 'auto' ? undefined : selectedModel);
      const img = new Image();
      img.crossOrigin = 'anonymous';

      img.onload = async () => {
        const width = img.naturalWidth || img.width;
        const height = img.naturalHeight || img.height;
        const jobId = `job_${Date.now()}`;

        setActiveJob({
          id: jobId,
          name: fileName,
          originalUrl: objectUrl,
          width,
          height,
          status: 'processing',
        });

        try {
          const result = await segmentImage(img, {
            dtype: effectiveDtype,
            gpuLimitPercent: effectiveGpuLimit,
          });
          setActiveJob((prev) =>
            prev && prev.id === jobId
              ? {
                  ...prev,
                  status: 'done',
                  segmentation: result,
                }
              : prev
          );
        } catch (err) {
          const message = err instanceof Error ? err.message : String(err);
          setActiveJob((prev) =>
            prev && prev.id === jobId
              ? {
                  ...prev,
                  status: 'error',
                  errorMessage: message,
                }
              : prev
          );
        }
      };

      img.onerror = () => {
        setActiveJob({
          id: `job_${Date.now()}`,
          name: fileName,
          originalUrl: objectUrl,
          width: 800,
          height: 600,
          status: 'error',
          errorMessage: 'Failed to load image.',
        });
      };

      img.src = objectUrl;
    },
    [segmentImage, gpuLimitPercent, selectedModel]
  );

  const handleSelectFile = useCallback(
    (file: File) => {
      const url = URL.createObjectURL(file);
      processLoadedImage(url, file.name);
    },
    [processLoadedImage]
  );

  const handleSelectUrl = useCallback(
    (url: string) => {
      processLoadedImage(url, 'image.png');
    },
    [processLoadedImage]
  );

  useEffect(() => {
    const handlePaste = (e: ClipboardEvent) => {
      const items = e.clipboardData?.items;
      if (!items) return;
      for (let i = 0; i < items.length; i++) {
        const item = items[i];
        if (item.type.startsWith('image/')) {
          const file = item.getAsFile();
          if (file) {
            handleSelectFile(file);
            break;
          }
        }
      }
    };
    window.addEventListener('paste', handlePaste);
    return () => window.removeEventListener('paste', handlePaste);
  }, [handleSelectFile]);

  return (
    <div className="min-h-screen flex flex-col bg-white text-[#2b3240]">
      <Navbar
        onResetToHome={() => setActiveJob(null)}
        onUploadClick={() => hiddenFileInputRef.current?.click()}
        hasActiveJob={Boolean(activeJob)}
      />

      <input
        ref={hiddenFileInputRef}
        type="file"
        accept="image/png,image/jpeg,image/webp,image/avif"
        onChange={(e) => {
          const f = e.target.files?.[0];
          if (f) handleSelectFile(f);
          e.target.value = '';
        }}
        className="hidden"
      />

      <main className="flex-1 flex flex-col">
        {activeJob ? (
          <EditorWorkspace
            job={activeJob}
            modelState={modelState}
            gpuLimitPercent={gpuLimitPercent}
            onChangeGpuLimit={handleChangeGpuLimit}
            onAddNewFile={handleSelectFile}
            onRetryJob={(dtypeOverride) =>
              processLoadedImage(activeJob.originalUrl, activeJob.name, dtypeOverride, gpuLimitPercent)
            }
          />
        ) : (
          <HeroSection
            onSelectFile={handleSelectFile}
            onSelectUrl={handleSelectUrl}
            selectedModel={selectedModel}
            onSelectModel={handleSelectModel}
            gpuLimitPercent={gpuLimitPercent}
            onChangeGpuLimit={handleChangeGpuLimit}
          />
        )}
      </main>

      <a
        href="https://github.com/NarmakTwo/rmbg"
        target="_blank"
        rel="noopener noreferrer"
        aria-label="GitHub repository"
        title="View on GitHub"
        className="fixed bottom-4 right-4 z-30 flex items-center justify-center w-10 h-10 rbg-pill bg-white border border-[#e2e6ec] text-[#545f71] hover:text-[#2b3240] hover:border-[#8692a6] shadow-xs transition-colors"
      >
        <FaGithub className="w-5 h-5" />
      </a>
    </div>
  );
}
export default App;
