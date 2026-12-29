"use client";

import { useEffect, useState, useRef, useCallback, WheelEvent } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  X,
  ChevronLeft,
  ChevronRight,
  ZoomIn,
  ZoomOut,
  RotateCcw,
} from "lucide-react";
import { usePrefersReducedMotion } from "@/lib/motion";
import { useModalFocusTrap } from "@/lib/useModalFocusTrap";

interface LightboxProps {
  images: string[];
  currentIndex: number;
  isOpen: boolean;
  onClose: () => void;
  onNavigate: (index: number) => void;
  title?: string;
  location?: string;
  camera?: string;
  lens?: string;
  settings?: {
    shutter: string;
    aperture: string;
    iso: string;
  };
}

export default function Lightbox({
  images,
  currentIndex,
  isOpen,
  onClose,
  onNavigate,
  title,
  location,
  camera,
  lens,
  settings,
}: LightboxProps) {
  const [scale, setScale] = useState(1);
  const dialogRef = useRef<HTMLDivElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const reducedMotion = usePrefersReducedMotion();

  useModalFocusTrap(isOpen, dialogRef, closeButtonRef);

  useEffect(() => {
    setScale(1);
  }, [currentIndex, isOpen]);

  const handlePrev = useCallback(() => {
    setScale(1);
    onNavigate((currentIndex - 1 + images.length) % images.length);
  }, [currentIndex, images.length, onNavigate]);

  const handleNext = useCallback(() => {
    setScale(1);
    onNavigate((currentIndex + 1) % images.length);
  }, [currentIndex, images.length, onNavigate]);

  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowLeft") handlePrev();
      if (e.key === "ArrowRight") handleNext();
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, onClose, handlePrev, handleNext]);

  const zoomIn = () => setScale((prev) => Math.min(prev + 0.5, 4));
  const zoomOut = () => setScale((prev) => Math.max(prev - 0.5, 1));
  const resetZoom = () => setScale(1);
  const handleDoubleClick = () => setScale((prev) => (prev > 1 ? 1 : 2.5));

  const handleWheel = (e: WheelEvent<HTMLDivElement>) => {
    const step = 0.25;
    const direction = e.deltaY < 0 ? 1 : -1;
    setScale((prev) => Math.max(1, Math.min(prev + direction * step, 4)));
  };

  if (!isOpen) return null;

  const metaParts = [
    camera,
    lens,
    settings ? `${settings.aperture} · ${settings.shutter} · ISO ${settings.iso}` : null,
  ].filter(Boolean);

  return (
    <AnimatePresence>
      <motion.div
        ref={dialogRef}
        tabIndex={-1}
        data-lenis-prevent
        initial={reducedMotion ? false : { opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={reducedMotion ? { opacity: 1 } : { opacity: 0 }}
        transition={{
          duration: reducedMotion ? 0 : 0.18,
          ease: [0.22, 1, 0.36, 1],
        }}
        className="fixed inset-0 z-[1100] modal-surface flex flex-col justify-between p-4 md:p-8 select-none overscroll-contain outline-none"
        role="dialog"
        aria-modal="true"
        aria-label={title || "Image viewer"}
      >
        {/* Top bar */}
        <div className="flex items-center justify-between gap-4 border-b border-border-light pb-4">
          <div className="min-w-0">
            {title && (
              <h3 className="text-text-light text-lg font-serif truncate">
                {title}
              </h3>
            )}
            {location && (
              <p className="text-text-muted text-xs font-mono mt-1">
                {location}
              </p>
            )}
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <div className="flex items-center gap-1 bg-bg-secondary border border-border-light rounded-lg p-1">
              <button
                type="button"
                onClick={zoomOut}
                disabled={scale <= 1}
                className="w-8 h-8 flex items-center justify-center rounded-md text-text-secondary hover:text-text-light hover:bg-bg-raised disabled:opacity-30 transition-colors duration-150"
                aria-label="Zoom out"
              >
                <ZoomOut size={16} strokeWidth={1.5} />
              </button>
              <span className="text-xs text-text-muted font-mono tabular-nums min-w-[44px] text-center">
                {Math.round(scale * 100)}%
              </span>
              <button
                type="button"
                onClick={zoomIn}
                disabled={scale >= 4}
                className="w-8 h-8 flex items-center justify-center rounded-md text-text-secondary hover:text-text-light hover:bg-bg-raised disabled:opacity-30 transition-colors duration-150"
                aria-label="Zoom in"
              >
                <ZoomIn size={16} strokeWidth={1.5} />
              </button>
              {scale > 1 && (
                <button
                  type="button"
                  onClick={resetZoom}
                  className="w-8 h-8 flex items-center justify-center rounded-md text-text-secondary hover:text-text-light hover:bg-bg-raised transition-colors duration-150 border-l border-border-light ml-1 pl-1"
                  aria-label="Reset zoom"
                >
                  <RotateCcw size={16} strokeWidth={1.5} />
                </button>
              )}
            </div>

            <button
              ref={closeButtonRef}
              type="button"
              onClick={onClose}
              className="w-10 h-10 flex items-center justify-center rounded-lg bg-bg-secondary border border-border-light text-text-secondary hover:text-text-light hover:bg-bg-raised transition-colors duration-150"
              aria-label="Close lightbox"
            >
              <X size={18} strokeWidth={1.5} />
            </button>
          </div>
        </div>

        {/* Center viewer */}
        <div
          ref={containerRef}
          onWheel={handleWheel}
          className="relative flex-1 flex items-center justify-center py-6 overflow-hidden w-full"
        >
          {scale === 1 && images.length > 1 && (
            <button
              type="button"
              onClick={handlePrev}
              className="absolute left-0 md:left-4 z-10 w-10 h-10 flex items-center justify-center rounded-lg bg-bg-secondary border border-border-light text-text-secondary hover:text-text-light hover:bg-bg-raised transition-colors duration-150"
              aria-label="Previous image"
            >
              <ChevronLeft size={18} strokeWidth={1.5} />
            </button>
          )}

          <div className="relative max-w-full max-h-[72vh] flex items-center justify-center overflow-hidden rounded-xl">
            <AnimatePresence mode="wait">
              <motion.img
                key={currentIndex}
                src={images[currentIndex]}
                alt={title || `Frame ${currentIndex + 1}`}
                initial={reducedMotion ? false : { opacity: 0 }}
                animate={{ opacity: 1, scale }}
                exit={reducedMotion ? { opacity: 1 } : { opacity: 0 }}
                transition={{
                  duration: reducedMotion ? 0 : 0.2,
                  ease: [0.22, 1, 0.36, 1],
                }}
                drag={scale > 1}
                dragConstraints={containerRef}
                dragElastic={0.08}
                onDoubleClick={handleDoubleClick}
                className={`max-w-[84vw] max-h-[72vh] object-contain rounded-xl border border-border-light ${
                  scale > 1
                    ? "cursor-grab active:cursor-grabbing touch-none"
                    : "cursor-zoom-in"
                }`}
              />
            </AnimatePresence>
          </div>

          {scale === 1 && images.length > 1 && (
            <button
              type="button"
              onClick={handleNext}
              className="absolute right-0 md:right-4 z-10 w-10 h-10 flex items-center justify-center rounded-lg bg-bg-secondary border border-border-light text-text-secondary hover:text-text-light hover:bg-bg-raised transition-colors duration-150"
              aria-label="Next image"
            >
              <ChevronRight size={18} strokeWidth={1.5} />
            </button>
          )}
        </div>

        {/* Bottom contact-sheet caption bar */}
        <div className="border-t border-border-light pt-4 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 text-xs font-mono text-text-muted">
          <div className="truncate">
            {metaParts.length > 0 ? metaParts.join(" · ") : "Mobile capture"}
          </div>
          <div className="flex items-center gap-4 shrink-0 tabular-nums">
            <span className="hidden md:inline text-text-muted">
              {scale > 1
                ? "Drag to pan · Double-click to reset"
                : "Scroll or double-click to zoom"}
            </span>
            <span className="text-text-secondary">
              {String(currentIndex + 1).padStart(2, "0")} /{" "}
              {String(images.length).padStart(2, "0")}
            </span>
          </div>
        </div>
      </motion.div>
    </AnimatePresence>
  );
}
