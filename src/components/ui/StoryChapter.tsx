"use client";

import { ReactNode } from "react";
import { motion } from "framer-motion";
import { EASE_OUT_EXPO, VIEWPORT_ONCE } from "@/lib/motion";

interface StoryChapterProps {
  children: ReactNode;
  className?: string;
  delay?: number;
}

/**
 * Animates only opacity and transform with an exponential ease-out curve (zero CLS).
 */
export default function StoryChapter({
  children,
  className = "",
  delay = 0,
}: StoryChapterProps) {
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
      className={`will-change-transform ${className}`}
    >
      {children}
    </motion.div>
  );
}
