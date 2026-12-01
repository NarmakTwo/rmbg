import React, { useState } from 'react';
import { Upload, Link2, ClipboardPaste } from 'lucide-react';
import {
  ReactCompareSlider,
  ReactCompareSliderImage,
} from 'react-compare-slider';

interface HeroSectionProps {
  onSelectFile: (file: File) => void;
  onSelectUrl: (url: string) => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({
  onSelectFile,
  onSelectUrl,
}) => {
  const [isDragging, setIsDragging] = useState(false);
  const [urlModalOpen, setUrlModalOpen] = useState(false);
  const [customUrl, setCustomUrl] = useState('');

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

            {/* Right Column: Floating White Upload Card */}
            <div className="lg:col-span-6 flex flex-col items-center lg:items-end">
              <div className="w-full max-w-[440px]">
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
