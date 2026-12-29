"use client";

import { ReactNode } from "react";
import { motion } from "framer-motion";
import {
  EASE_OUT_EXPO,
  VIEWPORT_ONCE,
  usePrefersReducedMotion,
} from "@/lib/motion";

interface StoryChapterProps {
  children: ReactNode;
  className?: string;
  delay?: number;
}

/**
 * Animates only opacity and transform with an exponential ease-out curve (zero CLS).
 * Renders immediately with zero animation when reduced motion is enabled.
 */
export default function StoryChapter({
  children,
  className = "",
  delay = 0,
}: StoryChapterProps) {
  const reducedMotion = usePrefersReducedMotion();

  if (reducedMotion) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={VIEWPORT_ONCE}
      transition={{
        duration: 0.85,
        delay,
        ease: EASE_OUT_EXPO,
      }}
      className={`motion-reveal will-change-transform ${className}`}
    >
      {children}
    </motion.div>
  );
}
