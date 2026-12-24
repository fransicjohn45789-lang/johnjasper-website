import { useCallback, useEffect, useRef, useState } from 'react';
import {
  ChevronLeft,
  ChevronRight,
  Maximize2,
  Minimize2,
  RotateCcw,
  ShieldCheck,
  X,
  ZoomIn,
  ZoomOut,
} from 'lucide-react';
import type { EvidenceImage } from '../types/site';

interface TechnicalImageViewerProps {
  images: EvidenceImage[];
  projectTitle: string;
}

export function TechnicalImageViewer({ images, projectTitle }: TechnicalImageViewerProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [zoom, setZoom] = useState(1);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const dialogRef = useRef<HTMLDivElement>(null);

  const current = images[activeIndex] ?? images[0];
  const hasMultiple = images.length > 1;

  const zoomIn = useCallback(() => {
    setZoom((z) => Math.min(3, Number((z + 0.25).toFixed(2))));
  }, []);

  const zoomOut = useCallback(() => {
    setZoom((z) => Math.max(0.75, Number((z - 0.25).toFixed(2))));
  }, []);

  const resetZoom = useCallback(() => {
    setZoom(1);
  }, []);

  const goPrev = useCallback(() => {
    setActiveIndex((idx) => (idx - 1 + images.length) % images.length);
    setZoom(1);
  }, [images.length]);

  const goNext = useCallback(() => {
    setActiveIndex((idx) => (idx + 1) % images.length);
    setZoom(1);
  }, [images.length]);

  const openLightbox = (index: number) => {
    setActiveIndex(index);
    setZoom(1);
    setLightboxOpen(true);
  };

  const closeLightbox = useCallback(() => {
    if (document.fullscreenElement) {
      document.exitFullscreen().catch(() => {});
    }
    setLightboxOpen(false);
    setZoom(1);
  }, []);

  const toggleFullscreen = async () => {
    const target = dialogRef.current;
    if (!target) return;
    try {
      if (!document.fullscreenElement) {
        await target.requestFullscreen();
      } else {
        await document.exitFullscreen();
      }
    } catch {
      // Fullscreen API unavailable in restricted frames; modal remains full-viewport.
    }
  };

  useEffect(() => {
    const onFsChange = () => {
      setIsFullscreen(Boolean(document.fullscreenElement));
    };
    document.addEventListener('fullscreenchange', onFsChange);
    return () => document.removeEventListener('fullscreenchange', onFsChange);
  }, []);

  useEffect(() => {
    if (!lightboxOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        closeLightbox();
      } else if (e.key === '+' || e.key === '=') {
        e.preventDefault();
        zoomIn();
      } else if (e.key === '-' || e.key === '_') {
        e.preventDefault();
        zoomOut();
      } else if (e.key === '0') {
        resetZoom();
      } else if (e.key === 'ArrowLeft' && hasMultiple) {
        goPrev();
      } else if (e.key === 'ArrowRight' && hasMultiple) {
        goNext();
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [lightboxOpen, closeLightbox, zoomIn, zoomOut, resetZoom, goPrev, goNext, hasMultiple]);

  if (!current) return null;

  return (
    <div className="space-y-4">
      <div className="rounded-xl overflow-hidden border border-[#E2E5E1] bg-[#141715]">
        {/* Toolbar above image */}
        <div className="flex flex-wrap items-center justify-between gap-3 px-4 py-3 bg-[#1A1F1C] border-b border-white/10">
          <div className="min-w-0">
            <div className="text-[12px] font-semibold text-[#FAFAF7] truncate">
              {projectTitle}
              {hasMultiple ? ` — View ${activeIndex + 1} of ${images.length}` : ''}
            </div>
            <div className="text-[11px] font-mono-tech text-white/60">
              Original resolution: {current.width} × {current.height} px · Read-only screenshot
            </div>
          </div>

          <button
            type="button"
            onClick={() => openLightbox(activeIndex)}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 text-[12px] font-semibold text-[#FAFAF7] bg-[#154B35] hover:bg-[#1C6045] rounded-md transition-colors cursor-pointer shrink-0"
          >
            <Maximize2 className="w-3.5 h-3.5" />
            Enlarge &amp; Zoom
          </button>
        </div>

        {/* Clickable preview preserving natural aspect ratio */}
        <button
          type="button"
          onClick={() => openLightbox(activeIndex)}
          className="group relative block w-full bg-[#111412] cursor-zoom-in focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-[#EDF3EF]"
          aria-label={`Enlarge technical screenshot: ${current.alt}`}
        >
          <img
            src={current.src}
            alt={current.alt}
            loading="lazy"
            className="w-full h-auto max-h-[580px] object-contain mx-auto block"
          />
          <span className="absolute bottom-3 right-3 inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-md bg-[#202723]/90 text-[#FAFAF7] text-[12px] font-medium border border-white/15 opacity-90 group-hover:opacity-100 transition-opacity">
            <ZoomIn className="w-3.5 h-3.5" />
            Click to inspect full size
          </span>
        </button>

        {/* Caption & redaction notice */}
        <div className="px-4 py-3 bg-[#FAFAF7] border-t border-[#E2E5E1] space-y-2">
          <p className="text-[13px] text-[#4A544E] leading-relaxed">{current.caption}</p>
          {current.redactionNote && (
            <div className="flex items-start gap-2 text-[12px] text-[#154B35] bg-[#EDF3EF] border border-[#D4E2D9] rounded-md px-3 py-2">
              <ShieldCheck className="w-4 h-4 shrink-0 mt-0.5" />
              <span>{current.redactionNote}</span>
            </div>
          )}
        </div>
      </div>

      {/* Multi-view switcher when a workflow has grouped screenshots */}
      {hasMultiple && (
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3" role="tablist" aria-label="Grouped screenshots">
          {images.map((img, idx) => {
            const active = idx === activeIndex;
            return (
              <button
                key={img.src}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setActiveIndex(idx)}
                className={`flex items-center gap-3 p-2.5 rounded-lg border text-left transition-colors cursor-pointer ${
                  active
                    ? 'border-[#154B35] bg-[#EDF3EF]'
                    : 'border-[#E2E5E1] bg-white hover:border-[#154B35]/50'
                }`}
              >
                <img
                  src={img.src}
                  alt={img.alt}
                  loading="lazy"
                  className="w-20 h-14 object-cover rounded border border-[#E2E5E1] bg-[#111412] shrink-0"
                />
                <div className="min-w-0">
                  <div className="text-[12px] font-semibold text-[#202723] truncate">
                    {idx === 0 ? 'Primary view (clean canvas)' : 'Secondary capture (laptop photo)'}
                  </div>
                  <div className="text-[11px] text-[#647068]">
                    {img.width} × {img.height} px
                  </div>
                </div>
              </button>
            );
          })}
        </div>
      )}

      {/* Fullscreen / Lightbox Modal */}
      {lightboxOpen && (
        <div
          ref={dialogRef}
          role="dialog"
          aria-modal="true"
          aria-label={`Fullscreen viewer for ${projectTitle}`}
          className="fixed inset-0 z-50 flex flex-col bg-[#0E1210]/96 text-[#FAFAF7]"
        >
          {/* Top Controls */}
          <div className="flex flex-wrap items-center justify-between gap-3 px-4 sm:px-6 py-3 bg-[#151A17] border-b border-white/10 shrink-0">
            <div className="min-w-0">
              <div className="text-[14px] font-semibold truncate">{projectTitle}</div>
              <div className="text-[11px] text-white/60 font-mono-tech">
                {current.width} × {current.height} px · Zoom {Math.round(zoom * 100)}%
                {hasMultiple ? ` · ${activeIndex + 1} / ${images.length}` : ''}
              </div>
            </div>

            <div className="flex items-center gap-1.5 sm:gap-2">
              <button
                type="button"
                onClick={zoomOut}
                disabled={zoom <= 0.75}
                className="p-2 rounded-md bg-white/10 hover:bg-white/20 disabled:opacity-40 cursor-pointer transition-colors"
                aria-label="Zoom out"
                title="Zoom out (-)"
              >
                <ZoomOut className="w-4 h-4" />
              </button>
              <span className="text-[12px] font-mono-tech w-12 text-center tabular-nums">
                {Math.round(zoom * 100)}%
              </span>
              <button
                type="button"
                onClick={zoomIn}
                disabled={zoom >= 3}
                className="p-2 rounded-md bg-white/10 hover:bg-white/20 disabled:opacity-40 cursor-pointer transition-colors"
                aria-label="Zoom in"
                title="Zoom in (+)"
              >
                <ZoomIn className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={resetZoom}
                className="p-2 rounded-md bg-white/10 hover:bg-white/20 cursor-pointer transition-colors"
                aria-label="Reset zoom"
                title="Reset zoom (0)"
              >
                <RotateCcw className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={toggleFullscreen}
                className="p-2 rounded-md bg-white/10 hover:bg-white/20 cursor-pointer transition-colors"
                aria-label={isFullscreen ? 'Exit fullscreen' : 'Enter fullscreen'}
                title={isFullscreen ? 'Exit fullscreen' : 'Fullscreen'}
              >
                {isFullscreen ? <Minimize2 className="w-4 h-4" /> : <Maximize2 className="w-4 h-4" />}
              </button>
              <button
                type="button"
                onClick={closeLightbox}
                className="inline-flex items-center gap-1 px-3 py-2 rounded-md bg-[#154B35] hover:bg-[#1C6045] text-[12px] font-semibold cursor-pointer transition-colors ml-1"
                aria-label="Close image viewer"
              >
                <X className="w-4 h-4" />
                <span className="hidden sm:inline">Close</span>
              </button>
            </div>
          </div>

          {/* Scrollable zoom canvas */}
          <div className="relative flex-1 overflow-auto thin-scroll flex items-center justify-center p-4 sm:p-8">
            {hasMultiple && (
              <button
                type="button"
                onClick={goPrev}
                className="fixed left-3 sm:left-6 top-1/2 -translate-y-1/2 z-10 p-2.5 rounded-full bg-[#202723]/90 hover:bg-[#154B35] border border-white/20 text-white cursor-pointer transition-colors"
                aria-label="Previous screenshot"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>
            )}

            <img
              src={current.src}
              alt={current.alt}
              style={{
                width: `${zoom * 100}%`,
                maxWidth: zoom === 1 ? '100%' : 'none',
                maxHeight: zoom === 1 ? '100%' : 'none',
              }}
              className="object-contain select-none rounded shadow-2xl transition-[width] duration-150"
            />

            {hasMultiple && (
              <button
                type="button"
                onClick={goNext}
                className="fixed right-3 sm:right-6 top-1/2 -translate-y-1/2 z-10 p-2.5 rounded-full bg-[#202723]/90 hover:bg-[#154B35] border border-white/20 text-white cursor-pointer transition-colors"
                aria-label="Next screenshot"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            )}
          </div>

          {/* Bottom caption */}
          <div className="px-4 sm:px-6 py-3 bg-[#151A17] border-t border-white/10 text-[12px] text-white/75 flex flex-wrap items-center justify-between gap-2 shrink-0">
            <span>{current.caption}</span>
            <span className="text-white/50 hidden sm:inline">
              Keys: Esc to close · + / − to zoom · 0 to reset{hasMultiple ? ' · ← / → to switch views' : ''}
            </span>
          </div>
        </div>
      )}
    </div>
  );
}
