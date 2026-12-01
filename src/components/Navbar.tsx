import React from 'react';
import { Upload } from 'lucide-react';
import { IconLayersSubtract } from '@tabler/icons-react';

interface NavbarProps {
  onResetToHome: () => void;
  onUploadClick: () => void;
  hasActiveJob: boolean;
}

export const Navbar: React.FC<NavbarProps> = ({
  onResetToHome,
  onUploadClick,
  hasActiveJob,
}) => {
  return (
    <header className="sticky top-0 z-40 w-full bg-white/95 backdrop-blur-sm border-b border-[#e2e6ec]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4">
        <button
          type="button"
          onClick={onResetToHome}
          className="flex items-center gap-2.5 text-left group focus:outline-none cursor-pointer"
        >
          <span className="relative flex items-center justify-center w-9 h-9 rounded-lg bg-[#2b3240] text-white">
            <IconLayersSubtract className="w-5 h-5 text-[#0d6efd]" stroke={2.4} />
          </span>
          <span className="font-display font-bold text-xl tracking-tight text-[#2b3240]">
            remove<span className="text-[#8692a6] font-semibold">bg</span>
          </span>
        </button>

        {hasActiveJob && (
          <button
            type="button"
            onClick={onUploadClick}
            className="btn btn-sm h-9 px-4 rbg-pill bg-[#0d6efd] hover:bg-[#0b5ed7] border-none text-white font-semibold text-xs gap-1.5"
          >
            <Upload className="w-3.5 h-3.5" />
            Upload Image
          </button>
        )}
      </div>
    </header>
  );
};
