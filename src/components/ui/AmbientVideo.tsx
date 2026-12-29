"use client";

import { useEffect, useRef } from "react";
import { usePrefersReducedMotion, prefersReducedMotion } from "@/lib/motion";

/** Background video remains still for reduced-motion users; explicit video players are unaffected. */
export default function AmbientVideo({ src, poster, className }: {
  src: string;
  poster?: string;
  className?: string;
}) {
  const ref = useRef<HTMLVideoElement>(null);
  const reduced = usePrefersReducedMotion();

  useEffect(() => {
    const video = ref.current;
    if (!video) return;
    if (prefersReducedMotion()) {
      video.pause();
    } else {
      void video.play().catch(() => {});
    }
    return () => video.pause();
  }, [src, reduced]);

  return <video ref={ref} src={src} poster={poster} className={className} muted loop playsInline preload="metadata" aria-hidden="true" />;
}
