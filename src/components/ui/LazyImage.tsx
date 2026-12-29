"use client";

import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import { EASE_OUT_EXPO, usePrefersReducedMotion } from "@/lib/motion";

interface LazyImageProps {
  src: string;
  alt: string;
  width: number;
  height: number;
  className?: string;
  loading?: "lazy" | "eager";
}

/**
 * Zero-CLS lazy-load image reveal: a calm tonal plate settles away
 * with an exponential ease-out curve once the image finishes decoding.
 * With reduced motion enabled, images display immediately with no scale or fade.
 */
export default function LazyImage({
  src,
  alt,
  width,
  height,
  className = "",
  loading = "lazy",
}: LazyImageProps) {
  const imgRef = useRef<HTMLImageElement>(null);
  const [loaded, setLoaded] = useState(false);
  const reducedMotion = usePrefersReducedMotion();

  useEffect(() => {
    const el = imgRef.current;
    if (el && el.complete && el.naturalWidth > 0) {
      setLoaded(true);
    }
  }, [src]);

  if (reducedMotion) {
    return (
      <span className="relative block w-full h-full overflow-hidden bg-bg-raised">
        <img
          ref={imgRef}
          src={src}
          alt={alt}
          width={width}
          height={height}
          loading={loading}
          decoding="async"
          onLoad={() => setLoaded(true)}
          className={`w-full h-full object-cover block ${className}`}
        />
      </span>
    );
  }

  return (
    <span className="relative block w-full h-full overflow-hidden bg-bg-raised">
      <motion.span
        aria-hidden="true"
        initial={false}
        animate={{ opacity: loaded ? 0 : 1 }}
        transition={{ duration: 0.55, ease: EASE_OUT_EXPO }}
        className="image-reveal-veil absolute inset-0 bg-bg-raised pointer-events-none z-10"
      />

      <motion.img
        ref={imgRef}
        src={src}
        alt={alt}
        width={width}
        height={height}
        loading={loading}
        decoding="async"
        onLoad={() => setLoaded(true)}
        initial={false}
        animate={{
          opacity: loaded ? 1 : 0,
          scale: loaded ? 1 : 1.045,
        }}
        transition={{
          opacity: { duration: 0.65, ease: EASE_OUT_EXPO },
          scale: { duration: 0.95, ease: EASE_OUT_EXPO },
        }}
        className={`motion-reveal w-full h-full object-cover block will-change-transform ${className}`}
      />
    </span>
  );
}
