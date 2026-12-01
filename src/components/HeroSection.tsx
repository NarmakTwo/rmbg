import React, { useState } from 'react';
import { Upload, Link2, ClipboardPaste, ChevronDown } from 'lucide-react';
import {
  ReactCompareSlider,
  ReactCompareSliderImage,
} from 'react-compare-slider';
import type { ModelDtype } from '../lib/modelStorage';

export type ModelChoice = 'auto' | ModelDtype;

interface HeroSectionProps {
  onSelectFile: (file: File) => void;
  onSelectUrl: (url: string) => void;
  selectedModel: ModelChoice;
  onSelectModel: (choice: ModelChoice) => void;
  gpuLimitPercent: number;
  onChangeGpuLimit: (percent: number) => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({
  onSelectFile,
  onSelectUrl,
  selectedModel,
  onSelectModel,
  gpuLimitPercent,
  onChangeGpuLimit,
}) => {
  const [isDragging, setIsDragging] = useState(false);
  const [urlModalOpen, setUrlModalOpen] = useState(false);
  const [customUrl, setCustomUrl] = useState('');
  const [advancedOpen, setAdvancedOpen] = useState(false);

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(true);
  };

  const handleDragLeave = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(false);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(false);
    const file = e.dataTransfer.files?.[0];
    if (file && file.type.startsWith('image/')) {
      onSelectFile(file);
    }
  };

  const handleFileInput = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      onSelectFile(file);
    }
  };

  const handleUrlSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (customUrl.trim()) {
      onSelectUrl(customUrl.trim());
      setUrlModalOpen(false);
      setCustomUrl('');
    }
  };

  return (
    <>
      <section className="flex-1 flex items-center py-12 lg:py-20 bg-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center">
            {/* Left Column: Real BiRefNet Cutout Demo + Heading */}
            <div className="lg:col-span-6 space-y-6">
              <div className="relative max-w-[360px] mx-auto lg:mx-0">
                <div className="relative rbg-card overflow-hidden border border-[#e2e6ec] shadow-rbg-card aspect-[745/1024] rbg-checkerboard">
                  <ReactCompareSlider
                    position={50}
                    className="w-full h-full"
                    itemOne={
                      <ReactCompareSliderImage
                        src="/samples/hero-original.jpg"
                        alt="Original lion photograph"
                        style={{ objectFit: 'cover' }}
                      />
                    }
                    itemTwo={
                      <ReactCompareSliderImage
                        src="/samples/hero-cutout.png"
                        alt="Lion with background removed"
                        style={{ objectFit: 'cover' }}
                        className="rbg-checkerboard"
                      />
                    }
                  />
                </div>
              </div>

              <div className="text-center lg:text-left">
                <h1 className="font-display font-extrabold text-4xl sm:text-5xl lg:text-[54px] leading-[1.1] text-[#2b3240] tracking-tight">
                  Remove Image Background
                </h1>
              </div>
            </div>

            {/* Right Column: Floating White Upload Card + Subtle Advanced Card */}
            <div className="lg:col-span-6 flex flex-col items-center lg:items-end">
              <div className="w-full max-w-[440px] space-y-3">
                <div
                  onDragOver={handleDragOver}
                  onDragLeave={handleDragLeave}
                  onDrop={handleDrop}
                  className={`bg-white rbg-card p-10 sm:p-12 shadow-rbg-card border-2 transition-colors text-center ${
                    isDragging
                      ? 'border-[#0d6efd] bg-[#e7f1ff]/30'
                      : 'border-[#e2e6ec]'
                  }`}
                >
                  <div className="space-y-6 py-4">
                    <div>
                      <label
                        htmlFor="hero-file-upload"
                        className="btn h-14 px-9 rbg-pill bg-[#0d6efd] hover:bg-[#0b5ed7] border-none text-white font-display font-bold text-lg shadow-rbg-btn cursor-pointer inline-flex items-center gap-2.5"
                      >
                        <Upload className="w-5 h-5 stroke-[2.5]" />
                        Upload Image
                      </label>
                      <input
                        id="hero-file-upload"
                        type="file"
                        accept="image/png,image/jpeg,image/webp,image/avif"
                        onChange={handleFileInput}
                        className="hidden"
                      />
                    </div>

                    <div className="space-y-1">
                      <p className="font-bold text-base text-[#2b3240]">or drop a file,</p>
                      <div className="text-xs font-medium text-[#545f71] flex items-center justify-center gap-1.5">
                        <span className="inline-flex items-center gap-1">
                          <ClipboardPaste className="w-3.5 h-3.5" />
                          paste image
                        </span>
                        <span>or</span>
                        <button
                          type="button"
                          onClick={() => setUrlModalOpen(true)}
                          className="underline font-semibold text-[#2b3240] hover:text-[#0d6efd] inline-flex items-center gap-1 cursor-pointer"
                        >
                          <Link2 className="w-3.5 h-3.5" />
                          URL
                        </button>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Small subtle "Advanced" card below the main upload box */}
                <div className="bg-white rbg-panel border border-[#e2e6ec] overflow-hidden">
                  <button
                    type="button"
                    onClick={() => setAdvancedOpen((prev) => !prev)}
                    aria-expanded={advancedOpen}
                    className="w-full px-4 py-2.5 flex items-center justify-between text-xs font-semibold text-[#8692a6] hover:text-[#545f71] transition-colors cursor-pointer"
                  >
                    <span>Advanced</span>
                    <ChevronDown
                      className={`w-3.5 h-3.5 transition-transform ${
                        advancedOpen ? 'rotate-180' : ''
                      }`}
                    />
                  </button>

                  {advancedOpen && (
                    <div className="px-4 pb-4 pt-2 border-t border-[#e2e6ec] space-y-4">
                      {/* Model choice */}
                      <div className="space-y-1.5">
                        <span className="block text-xs font-semibold text-[#545f71]">
                          Model
                        </span>
                        <div className="grid grid-cols-3 gap-1.5">
                          {(
                            [
                              { id: 'auto', label: 'Auto' },
                              { id: 'lite512', label: 'Light' },
                              { id: 'fp16', label: 'Normal' },
                            ] as const
                          ).map((opt) => (
                            <button
                              key={opt.id}
                              type="button"
                              onClick={() => onSelectModel(opt.id)}
                              className={`py-1.5 px-2.5 rounded-lg text-xs font-semibold border transition-colors ${
                                selectedModel === opt.id
                                  ? 'bg-[#e7f1ff] border-[#0d6efd] text-[#0b5ed7]'
                                  : 'bg-[#f5f6f8] border-[#e2e6ec] text-[#545f71] hover:text-[#2b3240]'
                              }`}
                            >
                              {opt.label}
                            </button>
                          ))}
                        </div>
                      </div>

                      {/* GPU Usage Limit slider */}
                      <div className="space-y-1.5">
                        <div className="flex items-center justify-between text-xs font-semibold text-[#545f71]">
                          <label htmlFor="hero-gpu-limit-slider">GPU Usage Limit</label>
                          <span className="tabular-nums font-bold text-[#2b3240]">
                            {gpuLimitPercent}%
                          </span>
                        </div>
                        <input
                          id="hero-gpu-limit-slider"
                          type="range"
                          min={0}
                          max={100}
                          step={5}
                          value={gpuLimitPercent}
                          onChange={(e) => onChangeGpuLimit(Number(e.target.value))}
                          className="range range-primary range-xs"
                        />
                      </div>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {urlModalOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#2b3240]/50 backdrop-blur-xs p-4"
          role="dialog"
          aria-modal="true"
        >
          <form
            onSubmit={handleUrlSubmit}
            className="bg-white rbg-card max-w-md w-full p-6 border border-[#e2e6ec] shadow-rbg-card space-y-4"
          >
            <h3 className="font-display font-bold text-lg text-[#2b3240]">
              Paste Image URL
            </h3>
            <input
              type="url"
              required
              placeholder="https://example.com/photo.jpg"
              value={customUrl}
              onChange={(e) => setCustomUrl(e.target.value)}
              className="input input-bordered w-full bg-[#f5f6f8] border-[#e2e6ec] text-sm"
              autoFocus
            />
            <div className="flex items-center justify-end gap-2">
              <button
                type="button"
                onClick={() => setUrlModalOpen(false)}
                className="btn btn-sm h-9 px-4 rbg-pill btn-ghost"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="btn btn-sm h-9 px-5 rbg-pill bg-[#0d6efd] hover:bg-[#0b5ed7] border-none text-white font-bold"
              >
                OK
              </button>
            </div>
          </form>
        </div>
      )}
    </>
  );
};
