import React, { useEffect, useRef, useState, useCallback } from 'react';
import {
  Download,
  Plus,
  Undo2,
  Redo2,
  ZoomIn,
  ZoomOut,
  RotateCcw,
  Eraser,
  Paintbrush,
  Palette,
  SlidersHorizontal,
  SplitSquareHorizontal,
  Check,
  Upload,
  RefreshCw,
} from 'lucide-react';
import {
  ReactCompareSlider,
  ReactCompareSliderImage,
} from 'react-compare-slider';
import type { BiRefNetState, SegmentationOutput } from '../lib/useBiRefNet';
import type { ModelDtype } from '../lib/modelStorage';

export interface StudioJob {
  id: string;
  name: string;
  originalUrl: string;
  width: number;
  height: number;
  segmentation?: SegmentationOutput;
  status: 'processing' | 'done' | 'error';
  errorMessage?: string;
}

interface EditorWorkspaceProps {
  job: StudioJob;
  modelState: BiRefNetState;
  gpuLimitPercent: number;
  onChangeGpuLimit: (percent: number) => void;
  onAddNewFile: (file: File) => void;
  onRetryJob: (dtypeOverride?: ModelDtype) => void;
}

const SOLID_COLORS = [
  { id: 'transparent', label: 'Transparent', value: 'transparent' },
  { id: 'white', label: 'White', value: '#ffffff' },
  { id: 'black', label: 'Black', value: '#111827' },
  { id: 'gray', label: 'Gray', value: '#e5e7eb' },
  { id: 'blue', label: 'Blue', value: '#0d6efd' },
  { id: 'yellow', label: 'Yellow', value: '#ffc107' },
  { id: 'emerald', label: 'Green', value: '#10b981' },
  { id: 'rose', label: 'Red', value: '#f43f5e' },
  { id: 'sky', label: 'Light Blue', value: '#38bdf8' },
];

const PHOTO_BACKDROPS = [
  {
    id: 'none',
    label: 'None',
    css: '',
  },
  {
    id: 'studio-soft',
    label: 'Studio Wall',
    css: 'radial-gradient(circle at 50% 35%, #ffffff 0%, #dfe5ec 100%)',
  },
  {
    id: 'daylight-horizon',
    label: 'Daylight',
    css: 'linear-gradient(180deg, #bae6fd 0%, #f0f9ff 65%, #e2e8f0 100%)',
  },
  {
    id: 'warm-editorial',
    label: 'Desk',
    css: 'linear-gradient(180deg, #f3f4f6 0%, #e5e7eb 68%, #d1d5db 100%)',
  },
  {
    id: 'dark-spotlight',
    label: 'Dark Studio',
    css: 'radial-gradient(circle at 50% 30%, #374151 0%, #111827 100%)',
  },
];

export const EditorWorkspace: React.FC<EditorWorkspaceProps> = ({
  job,
  modelState,
  gpuLimitPercent,
  onChangeGpuLimit,
  onAddNewFile,
  onRetryJob,
}) => {
  const [viewTab, setViewTab] = useState<'removed' | 'original' | 'compare'>('removed');
  const [drawerTab, setDrawerTab] = useState<'background' | 'erase' | 'effects'>('background');

  const [bgColor, setBgColor] = useState<string>('transparent');
  const [customHex, setCustomHex] = useState<string>('#0d6efd');
  const [bgSceneCss, setBgSceneCss] = useState<string>('');
  const [customBgImageUrl, setCustomBgImageUrl] = useState<string | null>(null);
  const [blurOriginalBg, setBlurOriginalBg] = useState<number>(0);
  const [subjectShadow, setSubjectShadow] = useState<boolean>(false);

  const [brushMode, setBrushMode] = useState<'none' | 'erase' | 'restore'>('none');
  const [brushSize, setBrushSize] = useState<number>(36);
  const [zoom, setZoom] = useState<number>(1);
  const [isDrawing, setIsDrawing] = useState<boolean>(false);

  const maskCanvasRef = useRef<HTMLCanvasElement | null>(null);
  const displayCanvasRef = useRef<HTMLCanvasElement | null>(null);
  const sourceImageRef = useRef<HTMLImageElement | null>(null);
  const customBgImageRef = useRef<HTMLImageElement | null>(null);

  const [historyStack, setHistoryStack] = useState<ImageData[]>([]);
  const [historyIndex, setHistoryIndex] = useState<number>(-1);
  const [compositeDataUrl, setCompositeDataUrl] = useState<string | null>(null);

  const renderComposite = useCallback(() => {
    const displayCanvas = displayCanvasRef.current;
    const maskCanvas = maskCanvasRef.current;
    const srcImg = sourceImageRef.current;
    if (!displayCanvas || !maskCanvas || !srcImg) return;

    const w = job.width;
    const h = job.height;
    displayCanvas.width = w;
    displayCanvas.height = h;

    const ctx = displayCanvas.getContext('2d');
    if (!ctx) return;
    ctx.clearRect(0, 0, w, h);

    if (blurOriginalBg > 0) {
      ctx.save();
      ctx.filter = `blur(${blurOriginalBg}px)`;
      ctx.drawImage(srcImg, -16, -16, w + 32, h + 32);
      ctx.restore();
    } else if (customBgImageRef.current) {
      ctx.drawImage(customBgImageRef.current, 0, 0, w, h);
    } else if (bgSceneCss) {
      const grad = ctx.createLinearGradient(0, 0, 0, h);
      if (bgSceneCss.includes('#bae6fd')) {
        grad.addColorStop(0, '#bae6fd');
        grad.addColorStop(0.65, '#f0f9ff');
        grad.addColorStop(1, '#e2e8f0');
      } else if (bgSceneCss.includes('#374151')) {
        grad.addColorStop(0, '#374151');
        grad.addColorStop(1, '#111827');
      } else {
        grad.addColorStop(0, '#ffffff');
        grad.addColorStop(1, '#dfe5ec');
      }
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, w, h);
    } else if (bgColor !== 'transparent') {
      ctx.fillStyle = bgColor;
      ctx.fillRect(0, 0, w, h);
    }

    const fgCanvas = document.createElement('canvas');
    fgCanvas.width = w;
    fgCanvas.height = h;
    const fgCtx = fgCanvas.getContext('2d');
    if (!fgCtx) return;

    fgCtx.drawImage(srcImg, 0, 0, w, h);
    fgCtx.globalCompositeOperation = 'destination-in';
    fgCtx.drawImage(maskCanvas, 0, 0, w, h);

    ctx.save();
    if (subjectShadow) {
      ctx.shadowColor = 'rgba(15, 23, 42, 0.35)';
      ctx.shadowBlur = Math.round(Math.max(w, h) * 0.025);
      ctx.shadowOffsetX = 0;
      ctx.shadowOffsetY = Math.round(Math.max(w, h) * 0.012);
    }
    ctx.drawImage(fgCanvas, 0, 0, w, h);
    ctx.restore();

    setCompositeDataUrl(displayCanvas.toDataURL('image/png'));
  }, [job.width, job.height, bgColor, bgSceneCss, blurOriginalBg, subjectShadow]);

  useEffect(() => {
    if (!job.segmentation) return;

    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.onload = () => {
      sourceImageRef.current = img;
      const w = job.width;
      const h = job.height;

      const { alphaMask, maskWidth, maskHeight } = job.segmentation!;

      const rawMaskCanvas = document.createElement('canvas');
      rawMaskCanvas.width = maskWidth;
      rawMaskCanvas.height = maskHeight;
      const rawCtx = rawMaskCanvas.getContext('2d');
      if (!rawCtx) return;

      const maskImgData = rawCtx.createImageData(maskWidth, maskHeight);
      for (let i = 0; i < alphaMask.length; i++) {
        const a = alphaMask[i];
        const idx = i * 4;
        maskImgData.data[idx] = 255;
        maskImgData.data[idx + 1] = 255;
        maskImgData.data[idx + 2] = 255;
        maskImgData.data[idx + 3] = a;
      }
      rawCtx.putImageData(maskImgData, 0, 0);

      const maskCanvas = document.createElement('canvas');
      maskCanvas.width = w;
      maskCanvas.height = h;
      const mCtx = maskCanvas.getContext('2d');
      if (!mCtx) return;
      mCtx.imageSmoothingEnabled = true;
      mCtx.imageSmoothingQuality = 'high';
      mCtx.drawImage(rawMaskCanvas, 0, 0, w, h);

      maskCanvasRef.current = maskCanvas;
      const initialSnap = mCtx.getImageData(0, 0, w, h);
      setHistoryStack([initialSnap]);
      setHistoryIndex(0);

      renderComposite();
    };
    img.src = job.originalUrl;
  }, [job.segmentation, job.originalUrl, job.width, job.height, renderComposite]);

  useEffect(() => {
    if (job.status === 'done') {
      renderComposite();
    }
  }, [bgColor, bgSceneCss, blurOriginalBg, subjectShadow, customBgImageUrl, job.status, renderComposite]);

  const applyBrushAtEvent = (e: React.PointerEvent<HTMLCanvasElement>) => {
    if (brushMode === 'none') return;
    const displayCanvas = displayCanvasRef.current;
    const maskCanvas = maskCanvasRef.current;
    if (!displayCanvas || !maskCanvas) return;

    const rect = displayCanvas.getBoundingClientRect();
    const scaleX = displayCanvas.width / rect.width;
    const scaleY = displayCanvas.height / rect.height;

    const x = (e.clientX - rect.left) * scaleX;
    const y = (e.clientY - rect.top) * scaleY;
    const scaledRadius = (brushSize * scaleX) / 2;

    const mCtx = maskCanvas.getContext('2d');
    if (!mCtx) return;

    mCtx.save();
    mCtx.beginPath();
    mCtx.arc(x, y, scaledRadius, 0, Math.PI * 2);
    if (brushMode === 'erase') {
      mCtx.globalCompositeOperation = 'destination-out';
      mCtx.fillStyle = 'rgba(0,0,0,1)';
    } else {
      mCtx.globalCompositeOperation = 'source-over';
      mCtx.fillStyle = 'rgba(255,255,255,1)';
    }
    mCtx.fill();
    mCtx.restore();

    renderComposite();
  };

  const handlePointerDown = (e: React.PointerEvent<HTMLCanvasElement>) => {
    if (brushMode === 'none') return;
    e.currentTarget.setPointerCapture(e.pointerId);
    setIsDrawing(true);
    applyBrushAtEvent(e);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLCanvasElement>) => {
    if (!isDrawing || brushMode === 'none') return;
    applyBrushAtEvent(e);
  };

  const handlePointerUp = () => {
    if (!isDrawing) return;
    setIsDrawing(false);
    const maskCanvas = maskCanvasRef.current;
    if (!maskCanvas) return;
    const mCtx = maskCanvas.getContext('2d');
    if (!mCtx) return;
    const snap = mCtx.getImageData(0, 0, maskCanvas.width, maskCanvas.height);
    const nextHistory = historyStack.slice(0, historyIndex + 1);
    nextHistory.push(snap);
    setHistoryStack(nextHistory);
    setHistoryIndex(nextHistory.length - 1);
  };

  const handleUndo = () => {
    if (historyIndex <= 0) return;
    const prevIdx = historyIndex - 1;
    const maskCanvas = maskCanvasRef.current;
    if (!maskCanvas) return;
    const mCtx = maskCanvas.getContext('2d');
    if (!mCtx) return;
    mCtx.putImageData(historyStack[prevIdx], 0, 0);
    setHistoryIndex(prevIdx);
    renderComposite();
  };

  const handleRedo = () => {
    if (historyIndex >= historyStack.length - 1) return;
    const nextIdx = historyIndex + 1;
    const maskCanvas = maskCanvasRef.current;
    if (!maskCanvas) return;
    const mCtx = maskCanvas.getContext('2d');
    if (!mCtx) return;
    mCtx.putImageData(historyStack[nextIdx], 0, 0);
    setHistoryIndex(nextIdx);
    renderComposite();
  };

  const handleResetEdits = () => {
    if (historyStack.length > 0 && maskCanvasRef.current) {
      const mCtx = maskCanvasRef.current.getContext('2d');
      if (mCtx) {
        mCtx.putImageData(historyStack[0], 0, 0);
        setHistoryIndex(0);
      }
    }
    setBgColor('transparent');
    setBgSceneCss('');
    setCustomBgImageUrl(null);
    customBgImageRef.current = null;
    setBlurOriginalBg(0);
    setSubjectShadow(false);
    setBrushMode('none');
    setZoom(1);
    renderComposite();
  };

  const handleDownload = (scaleFactor: number, suffix: string) => {
    const displayCanvas = displayCanvasRef.current;
    if (!displayCanvas) return;

    const targetW = Math.round(job.width * scaleFactor);
    const targetH = Math.round(job.height * scaleFactor);

    const outCanvas = document.createElement('canvas');
    outCanvas.width = targetW;
    outCanvas.height = targetH;
    const outCtx = outCanvas.getContext('2d');
    if (!outCtx) return;
    outCtx.imageSmoothingEnabled = true;
    outCtx.imageSmoothingQuality = 'high';
    outCtx.drawImage(displayCanvas, 0, 0, targetW, targetH);

    const link = document.createElement('a');
    const cleanName = job.name.replace(/\.[^/.]+$/, '');
    link.download = `${cleanName}-removebg-${suffix}.png`;
    link.href = outCanvas.toDataURL('image/png');
    link.click();
  };

  const handleCustomBgUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const url = URL.createObjectURL(file);
    const img = new Image();
    img.onload = () => {
      customBgImageRef.current = img;
      setCustomBgImageUrl(url);
      setBgColor('transparent');
      setBgSceneCss('');
      setBlurOriginalBg(0);
      renderComposite();
    };
    img.src = url;
  };

  const previewW = Math.min(job.width, 620);
  const previewH = Math.round((job.height / job.width) * previewW);

  return (
    <section className="py-8 bg-[#f5f6f8] min-h-[calc(100vh-4rem)]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
        {/* Top Action Bar */}
        <div className="bg-white rbg-panel px-4 py-3 border border-[#e2e6ec] shadow-xs flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            <label
              htmlFor="workspace-add-file"
              className="btn btn-sm h-9 px-3.5 rbg-pill bg-[#0d6efd] hover:bg-[#0b5ed7] border-none text-white font-bold text-xs gap-1.5 cursor-pointer"
            >
              <Plus className="w-4 h-4 stroke-[2.5]" />
              Upload Image
            </label>
            <input
              id="workspace-add-file"
              type="file"
              accept="image/png,image/jpeg,image/webp,image/avif"
              onChange={(e) => {
                const f = e.target.files?.[0];
                if (f) onAddNewFile(f);
              }}
              className="hidden"
            />
          </div>

          <div className="inline-flex items-center p-1 rbg-pill bg-[#f5f6f8] border border-[#e2e6ec]">
            <button
              type="button"
              onClick={() => setViewTab('original')}
              className={`px-4 py-1.5 rbg-pill text-xs font-bold transition-colors ${
                viewTab === 'original'
                  ? 'bg-white text-[#2b3240] shadow-xs'
                  : 'text-[#545f71] hover:text-[#2b3240]'
              }`}
            >
              Original
            </button>
            <button
              type="button"
              onClick={() => setViewTab('removed')}
              className={`px-4 py-1.5 rbg-pill text-xs font-bold transition-colors ${
                viewTab === 'removed'
                  ? 'bg-white text-[#0d6efd] shadow-xs'
                  : 'text-[#545f71] hover:text-[#2b3240]'
              }`}
            >
              Removed Background
            </button>
            <button
              type="button"
              onClick={() => setViewTab('compare')}
              className={`px-3.5 py-1.5 rbg-pill text-xs font-bold flex items-center gap-1 transition-colors ${
                viewTab === 'compare'
                  ? 'bg-white text-[#2b3240] shadow-xs'
                  : 'text-[#545f71] hover:text-[#2b3240]'
              }`}
            >
              <SplitSquareHorizontal className="w-3.5 h-3.5" />
              Compare
            </button>
          </div>

          <div className="flex items-center gap-1">
            <button
              type="button"
              disabled={historyIndex <= 0}
              onClick={handleUndo}
              className="btn btn-ghost btn-sm btn-circle text-[#545f71] disabled:opacity-30"
              title="Undo"
            >
              <Undo2 className="w-4 h-4" />
            </button>
            <button
              type="button"
              disabled={historyIndex >= historyStack.length - 1}
              onClick={handleRedo}
              className="btn btn-ghost btn-sm btn-circle text-[#545f71] disabled:opacity-30"
              title="Redo"
            >
              <Redo2 className="w-4 h-4" />
            </button>
            <div className="h-4 w-px bg-[#e2e6ec] mx-1" />
            <button
              type="button"
              onClick={() => setZoom((z) => Math.max(0.5, Number((z - 0.25).toFixed(2))))}
              className="btn btn-ghost btn-sm btn-circle text-[#545f71]"
              title="Zoom out"
            >
              <ZoomOut className="w-4 h-4" />
            </button>
            <span className="text-xs font-bold text-[#2b3240] w-11 text-center">
              {Math.round(zoom * 100)}%
            </span>
            <button
              type="button"
              onClick={() => setZoom((z) => Math.min(2.5, Number((z + 0.25).toFixed(2))))}
              className="btn btn-ghost btn-sm btn-circle text-[#545f71]"
              title="Zoom in"
            >
              <ZoomIn className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={handleResetEdits}
              className="btn btn-ghost btn-xs rbg-pill text-xs text-[#545f71] hover:text-[#2b3240] gap-1 ml-1"
              title="Reset"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              Reset
            </button>
          </div>
        </div>

        {/* Main Studio Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Canvas Viewport */}
          <div className="lg:col-span-8 bg-white rbg-card border border-[#e2e6ec] shadow-rbg-card overflow-hidden">
            <div className="relative min-h-[460px] sm:min-h-[540px] flex items-center justify-center p-4 sm:p-6 rbg-checkerboard overflow-auto">
              {job.status === 'processing' && (
                <div className="absolute inset-0 z-20 bg-white/90 backdrop-blur-xs flex flex-col items-center justify-center p-6 text-center space-y-4">
                  <span className="loading loading-spinner loading-lg text-[#0d6efd]" />
                  <div className="w-72 space-y-2">
                    <div className="flex items-center justify-between text-sm font-bold text-[#2b3240]">
                      <span>{modelState.processingStage || 'Removing background...'}</span>
                      <span className="tabular-nums text-[#0d6efd]">{modelState.processingPercent}%</span>
                    </div>
                    <progress
                      className="progress progress-primary w-full h-2.5"
                      value={modelState.processingPercent}
                      max="100"
                    />
                    <div className="flex items-center justify-between text-xs font-medium text-[#545f71] tabular-nums">
                      <span>Elapsed: {modelState.elapsedSeconds.toFixed(1)}s</span>
                      {modelState.etaSeconds !== null && modelState.etaSeconds > 0 && (
                        <span>~{modelState.etaSeconds}s remaining</span>
                      )}
                    </div>
                  </div>
                </div>
              )}

              {job.status === 'error' && (
                <div className="max-w-md bg-white p-6 rbg-panel border border-[#dc3545] text-center space-y-3 shadow-md">
                  <p className="font-display font-bold text-base text-[#dc3545]">
                    Could not process image
                  </p>
                  <p className="text-xs text-[#545f71]">{job.errorMessage}</p>
                  <button
                    type="button"
                    onClick={() => onRetryJob()}
                    className="btn btn-sm rbg-pill bg-[#0d6efd] text-white border-none"
                  >
                    Try Again
                  </button>
                </div>
              )}

              {viewTab === 'original' && (
                <img
                  src={job.originalUrl}
                  alt="Original upload"
                  style={{ transform: `scale(${zoom})`, transformOrigin: 'center center' }}
                  className="max-h-[500px] w-auto object-contain rounded-lg shadow-xs transition-transform"
                />
              )}

              {viewTab === 'compare' && compositeDataUrl && (
                <div className="w-full max-w-2xl rounded-xl overflow-hidden shadow-sm border border-[#e2e6ec]">
                  <ReactCompareSlider
                    itemOne={
                      <ReactCompareSliderImage
                        src={job.originalUrl}
                        alt="Original"
                        style={{ objectFit: 'contain', maxHeight: '500px' }}
                      />
                    }
                    itemTwo={
                      <ReactCompareSliderImage
                        src={compositeDataUrl}
                        alt="Removed Background"
                        style={{ objectFit: 'contain', maxHeight: '500px' }}
                        className="rbg-checkerboard"
                      />
                    }
                  />
                </div>
              )}

              <div
                className={viewTab === 'removed' ? 'block' : 'hidden'}
                style={{
                  transform: `scale(${zoom})`,
                  transformOrigin: 'center center',
                }}
              >
                <canvas
                  ref={displayCanvasRef}
                  onPointerDown={handlePointerDown}
                  onPointerMove={handlePointerMove}
                  onPointerUp={handlePointerUp}
                  onPointerCancel={handlePointerUp}
                  style={{
                    cursor:
                      brushMode === 'erase'
                        ? 'crosshair'
                        : brushMode === 'restore'
                          ? 'cell'
                          : 'default',
                  }}
                  className="max-h-[500px] w-auto object-contain rounded-lg shadow-xs touch-none"
                />
              </div>
            </div>
          </div>

          {/* Right Panel: Edit & Download */}
          <div className="lg:col-span-4 space-y-5">
            <div className="bg-white rbg-card border border-[#e2e6ec] shadow-rbg-card overflow-hidden">
              <div className="grid grid-cols-3 border-b border-[#e2e6ec] bg-[#f5f6f8]">
                <button
                  type="button"
                  onClick={() => {
                    setDrawerTab('background');
                    setBrushMode('none');
                  }}
                  className={`py-3.5 text-xs font-bold flex items-center justify-center gap-1.5 border-b-2 transition-colors ${
                    drawerTab === 'background'
                      ? 'bg-white border-[#0d6efd] text-[#0d6efd]'
                      : 'border-transparent text-[#545f71] hover:text-[#2b3240]'
                  }`}
                >
                  <Palette className="w-3.5 h-3.5" />
                  Background
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setDrawerTab('erase');
                    setViewTab('removed');
                    if (brushMode === 'none') setBrushMode('erase');
                  }}
                  className={`py-3.5 text-xs font-bold flex items-center justify-center gap-1.5 border-b-2 transition-colors ${
                    drawerTab === 'erase'
                      ? 'bg-white border-[#0d6efd] text-[#0d6efd]'
                      : 'border-transparent text-[#545f71] hover:text-[#2b3240]'
                  }`}
                >
                  <Eraser className="w-3.5 h-3.5" />
                  Erase / Restore
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setDrawerTab('effects');
                    setBrushMode('none');
                  }}
                  className={`py-3.5 text-xs font-bold flex items-center justify-center gap-1.5 border-b-2 transition-colors ${
                    drawerTab === 'effects'
                      ? 'bg-white border-[#0d6efd] text-[#0d6efd]'
                      : 'border-transparent text-[#545f71] hover:text-[#2b3240]'
                  }`}
                >
                  <SlidersHorizontal className="w-3.5 h-3.5" />
                  Effects
                </button>
              </div>

              <div className="p-5 space-y-5">
                {drawerTab === 'background' && (
                  <>
                    <div className="space-y-2.5">
                      <label className="block text-xs font-bold text-[#2b3240]">
                        Color
                      </label>
                      <div className="flex flex-wrap items-center gap-2">
                        {SOLID_COLORS.map((c) => {
                          const isSelected =
                            bgColor === c.value && !bgSceneCss && !customBgImageUrl && blurOriginalBg === 0;
                          return (
                            <button
                              key={c.id}
                              type="button"
                              onClick={() => {
                                setBgColor(c.value);
                                setBgSceneCss('');
                                setCustomBgImageUrl(null);
                                customBgImageRef.current = null;
                                setBlurOriginalBg(0);
                              }}
                              className={`w-8 h-8 rbg-pill border-2 flex items-center justify-center transition-colors ${
                                isSelected
                                  ? 'border-[#0d6efd] ring-2 ring-[#0d6efd]/25'
                                  : 'border-[#e2e6ec] hover:border-[#8692a6]'
                              } ${c.value === 'transparent' ? 'rbg-checkerboard-sm' : ''}`}
                              style={
                                c.value !== 'transparent' ? { backgroundColor: c.value } : undefined
                              }
                              title={c.label}
                            >
                              {isSelected && (
                                <Check
                                  className={`w-3.5 h-3.5 ${
                                    c.value === '#ffffff' ||
                                    c.value === 'transparent' ||
                                    c.value === '#e5e7eb' ||
                                    c.value === '#ffc107'
                                      ? 'text-[#2b3240]'
                                      : 'text-white'
                                  }`}
                                />
                              )}
                            </button>
                          );
                        })}

                        <label
                          className="w-8 h-8 rbg-pill border-2 border-[#e2e6ec] overflow-hidden cursor-pointer flex items-center justify-center"
                          title="Custom color"
                        >
                          <input
                            type="color"
                            value={customHex}
                            onChange={(e) => {
                              setCustomHex(e.target.value);
                              setBgColor(e.target.value);
                              setBgSceneCss('');
                              setCustomBgImageUrl(null);
                              customBgImageRef.current = null;
                              setBlurOriginalBg(0);
                            }}
                            className="w-10 h-10 -m-1 cursor-pointer"
                          />
                        </label>
                      </div>
                    </div>

                    <div className="space-y-2.5 pt-2 border-t border-[#e2e6ec]">
                      <div className="flex items-center justify-between">
                        <label className="text-xs font-bold text-[#2b3240]">
                          Photo
                        </label>
                        <label
                          htmlFor="custom-bg-photo"
                          className="text-xs font-bold text-[#0d6efd] hover:underline cursor-pointer inline-flex items-center gap-1"
                        >
                          <Upload className="w-3 h-3" />
                          Upload Photo
                        </label>
                        <input
                          id="custom-bg-photo"
                          type="file"
                          accept="image/*"
                          onChange={handleCustomBgUpload}
                          className="hidden"
                        />
                      </div>

                      <div className="grid grid-cols-2 gap-2">
                        {PHOTO_BACKDROPS.slice(1).map((scene) => {
                          const active = bgSceneCss === scene.css;
                          return (
                            <button
                              key={scene.id}
                              type="button"
                              onClick={() => {
                                setBgSceneCss(scene.css);
                                setCustomBgImageUrl(null);
                                customBgImageRef.current = null;
                                setBlurOriginalBg(0);
                              }}
                              className={`h-12 rounded-xl border text-left px-3 flex items-end pb-1.5 transition-all ${
                                active
                                  ? 'border-[#0d6efd] ring-2 ring-[#0d6efd]/25'
                                  : 'border-[#e2e6ec]'
                              }`}
                              style={{ background: scene.css }}
                            >
                              <span
                                className={`text-[11px] font-bold ${
                                  scene.id === 'dark-spotlight' ? 'text-white' : 'text-[#2b3240]'
                                }`}
                              >
                                {scene.label}
                              </span>
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  </>
                )}

                {drawerTab === 'erase' && (
                  <div className="space-y-4">
                    <div className="grid grid-cols-2 gap-2">
                      <button
                        type="button"
                        onClick={() => setBrushMode('erase')}
                        className={`btn btn-sm h-10 rounded-xl font-bold text-xs gap-1.5 ${
                          brushMode === 'erase'
                            ? 'bg-[#0d6efd] text-white border-none'
                            : 'bg-[#f5f6f8] text-[#2b3240] border-[#e2e6ec]'
                        }`}
                      >
                        <Eraser className="w-4 h-4" />
                        Erase
                      </button>
                      <button
                        type="button"
                        onClick={() => setBrushMode('restore')}
                        className={`btn btn-sm h-10 rounded-xl font-bold text-xs gap-1.5 ${
                          brushMode === 'restore'
                            ? 'bg-[#0d6efd] text-white border-none'
                            : 'bg-[#f5f6f8] text-[#2b3240] border-[#e2e6ec]'
                        }`}
                      >
                        <Paintbrush className="w-4 h-4" />
                        Restore
                      </button>
                    </div>

                    <div className="space-y-1.5">
                      <div className="flex items-center justify-between text-xs font-bold text-[#2b3240]">
                        <span>Brush Size</span>
                        <span>{brushSize} px</span>
                      </div>
                      <input
                        type="range"
                        min={6}
                        max={120}
                        value={brushSize}
                        onChange={(e) => setBrushSize(Number(e.target.value))}
                        className="range range-primary range-xs"
                      />
                    </div>
                  </div>
                )}

                {drawerTab === 'effects' && (
                  <div className="space-y-4">
                    <div className="space-y-1.5">
                      <div className="flex items-center justify-between text-xs font-bold text-[#2b3240]">
                        <span>Blur Background</span>
                        <span>{blurOriginalBg === 0 ? 'Off' : `${blurOriginalBg}px`}</span>
                      </div>
                      <input
                        type="range"
                        min={0}
                        max={24}
                        value={blurOriginalBg}
                        onChange={(e) => setBlurOriginalBg(Number(e.target.value))}
                        className="range range-primary range-xs"
                      />
                    </div>

                    <div className="flex items-center justify-between pt-2 border-t border-[#e2e6ec]">
                      <p className="text-xs font-bold text-[#2b3240]">Drop Shadow</p>
                      <input
                        type="checkbox"
                        checked={subjectShadow}
                        onChange={(e) => setSubjectShadow(e.target.checked)}
                        className="toggle toggle-primary toggle-sm"
                      />
                    </div>
                  </div>
                )}
              </div>
            </div>

            {/* Download Card */}
            <div className="bg-white rbg-card p-6 border border-[#e2e6ec] shadow-rbg-card space-y-4">
              <div className="space-y-1.5">
                <button
                  type="button"
                  disabled={job.status !== 'done'}
                  onClick={() => handleDownload(1, 'HD')}
                  className="btn w-full h-12 rbg-pill bg-[#0d6efd] hover:bg-[#0b5ed7] border-none text-white font-display font-bold text-base shadow-rbg-btn gap-2"
                >
                  <Download className="w-5 h-5" />
                  Download HD
                </button>
                <div className="text-center text-xs text-[#545f71]">
                  {job.width} × {job.height} px
                </div>
              </div>

              <div className="pt-3 border-t border-[#e2e6ec] space-y-1.5">
                <button
                  type="button"
                  disabled={job.status !== 'done'}
                  onClick={() => handleDownload(previewW / job.width, 'preview')}
                  className="btn btn-sm w-full h-10 rbg-pill bg-[#f5f6f8] hover:bg-[#e9ecef] border border-[#e2e6ec] text-[#2b3240] font-bold text-xs gap-2"
                >
                  <Download className="w-4 h-4 text-[#0d6efd]" />
                  Download
                </button>
                <div className="text-center text-xs text-[#545f71]">
                  {previewW} × {previewH} px
                </div>
              </div>

              {/* Post-completion model switch + GPU usage limit slider */}
              {job.status === 'done' && job.segmentation && (
                <div className="pt-4 border-t border-[#e2e6ec] space-y-3.5">
                  <button
                    type="button"
                    onClick={() =>
                      onRetryJob(job.segmentation?.dtypeUsed === 'lite512' ? 'fp16' : 'lite512')
                    }
                    className="btn btn-sm w-full h-9 rbg-pill bg-white hover:bg-[#f5f6f8] border border-[#e2e6ec] text-[#2b3240] font-semibold text-xs gap-1.5"
                  >
                    <RefreshCw className="w-3.5 h-3.5 text-[#0d6efd]" />
                    Retry with {job.segmentation.dtypeUsed === 'lite512' ? 'Normal' : 'Light'} Model
                  </button>

                  <div className="space-y-1.5">
                    <div className="flex items-center justify-between text-xs font-semibold text-[#545f71]">
                      <label htmlFor="gpu-limit-slider">GPU Usage Limit</label>
                      <span className="tabular-nums font-bold text-[#2b3240]">
                        {gpuLimitPercent}%
                      </span>
                    </div>
                    <input
                      id="gpu-limit-slider"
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
    </section>
  );
};
