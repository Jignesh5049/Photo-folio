"use client";

import { useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X } from "lucide-react";
import { usePrefersReducedMotion } from "@/lib/motion";
import { useModalFocusTrap } from "@/lib/useModalFocusTrap";

interface VideoModalProps {
  isOpen: boolean;
  videoUrl: string;
  title: string;
  meta?: string;
  onClose: () => void;
}

export default function VideoModal({
  isOpen,
  videoUrl,
  title,
  meta,
  onClose,
}: VideoModalProps) {
  const dialogRef = useRef<HTMLDivElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const reducedMotion = usePrefersReducedMotion();

  useModalFocusTrap(isOpen, dialogRef, closeButtonRef);

  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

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
        className="fixed inset-0 z-[1100] modal-surface flex flex-col justify-between p-4 md:p-8 overscroll-contain outline-none"
        role="dialog"
        aria-modal="true"
        aria-label={title}
      >
        <div className="flex items-center justify-between gap-4 border-b border-border-light pb-4">
          <div className="min-w-0">
            <h3 className="text-text-light text-lg font-serif truncate">
              {title}
            </h3>
            {meta && (
              <p className="text-text-muted text-xs font-mono mt-1">{meta}</p>
            )}
          </div>
          <button
            ref={closeButtonRef}
            type="button"
            onClick={onClose}
            className="w-10 h-10 flex items-center justify-center rounded-lg bg-bg-secondary border border-border-light text-text-secondary hover:text-text-light hover:bg-bg-raised transition-colors duration-150 shrink-0"
            aria-label="Close video player"
          >
            <X size={18} strokeWidth={1.5} />
          </button>
        </div>

        <div className="flex-1 flex items-center justify-center py-6 overflow-hidden">
          <video
            src={videoUrl}
            className="max-w-full max-h-[76vh] w-auto h-auto rounded-xl border border-border-light bg-bg-deep"
            controls
            autoPlay
            playsInline
            loop
          />
        </div>

        <div className="border-t border-border-light pt-4 text-xs font-mono text-text-muted flex justify-between">
          <span>Video playback</span>
          <span>Esc to close</span>
        </div>
      </motion.div>
    </AnimatePresence>
  );
}
