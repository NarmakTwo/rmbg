import React, { useEffect, useRef, useState, useCallback } from 'react';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { EditorWorkspace, type StudioJob } from './components/EditorWorkspace';
import { useBiRefNet } from './lib/useBiRefNet';
import { registerOfflineServiceWorker } from './lib/registerSw';

export function App() {
  const { state: modelState, segmentImage } = useBiRefNet();

  const [activeJob, setActiveJob] = useState<StudioJob | null>(null);
  const hiddenFileInputRef = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    registerOfflineServiceWorker();
  }, []);

  const processLoadedImage = useCallback(
    async (objectUrl: string, fileName: string) => {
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
          const result = await segmentImage(img);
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
    [segmentImage]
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
            onAddNewFile={handleSelectFile}
            onRetryJob={() => processLoadedImage(activeJob.originalUrl, activeJob.name)}
          />
        ) : (
          <HeroSection
            onSelectFile={handleSelectFile}
            onSelectUrl={handleSelectUrl}
          />
        )}
      </main>
    </div>
  );
}
export default App;
