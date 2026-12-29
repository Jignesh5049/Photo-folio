"use client";

import { useRef } from "react";
import { X } from "lucide-react";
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
  const dialogRef = useRef<HTMLDialogElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);

  useModalFocusTrap(isOpen, dialogRef, closeButtonRef);



  if (!isOpen) return null;

  return (
    <dialog
      ref={dialogRef}
      data-lenis-prevent
      onCancel={(event) => { event.preventDefault(); onClose(); }}
      className="fixed inset-0 z-[1100] w-full h-[100dvh] max-w-none max-h-none m-0 overflow-hidden modal-surface open:flex flex-col justify-between p-4 md:p-8 overscroll-contain text-text-light"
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

        <div className="flex-1 min-h-0 flex items-center justify-center py-6 overflow-hidden">
          <video
            src={videoUrl}
            className="max-w-full max-h-[min(76vh,calc(100dvh_-_160px))] w-auto h-auto rounded-xl border border-border-light bg-bg-deep"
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
    </dialog>
  );
}
