"use client";

import { ReactNode } from "react";
import { motion } from "framer-motion";
import {
  EASE_OUT_EXPO,
  VIEWPORT_ONCE,
  usePrefersReducedMotion,
} from "@/lib/motion";

interface TextRevealProps {
  children: ReactNode;
  className?: string;
  delay?: number;
  immediate?: boolean;
}

/**
 * Masked line reveal animating only transform + opacity (zero CLS).
 * Renders immediately without transform animation when reduced motion is enabled.
 */
export function TextReveal({
  children,
  className = "",
  delay = 0,
  immediate = false,
}: TextRevealProps) {
  const reducedMotion = usePrefersReducedMotion();

  if (reducedMotion) {
    return <span className={`block ${className}`}>{children}</span>;
  }

  return (
    <span className={`block overflow-hidden ${className}`}>
      <motion.span
        className="motion-reveal block will-change-transform"
        initial={{ y: "105%", opacity: 0 }}
        animate={immediate ? { y: "0%", opacity: 1 } : undefined}
        whileInView={immediate ? undefined : { y: "0%", opacity: 1 }}
        viewport={immediate ? undefined : VIEWPORT_ONCE}
        transition={{
          duration: 0.85,
          delay,
          ease: EASE_OUT_EXPO,
        }}
      >
        {children}
      </motion.span>
    </span>
  );
}

interface WordRevealProps {
  text: string;
  className?: string;
  delay?: number;
  stagger?: number;
  immediate?: boolean;
}

/**
 * Curved word-by-word masked reveal for editorial titles and statements.
 * Renders immediately without transform animation when reduced motion is enabled.
 */
export function WordReveal({
  text,
  className = "",
  delay = 0,
  stagger = 0.045,
  immediate = false,
}: WordRevealProps) {
  const reducedMotion = usePrefersReducedMotion();

  if (reducedMotion) {
    return <span className={`inline ${className}`}>{text}</span>;
  }

  const words = text.split(" ");

  return (
    <span className={`inline ${className}`}>
      {words.map((word, idx) => (
        <span
          key={`${word}-${idx}`}
          className="inline-block overflow-hidden align-top mr-[0.26em] last:mr-0"
        >
          <motion.span
            className="motion-reveal inline-block will-change-transform"
            initial={{ y: "110%", opacity: 0 }}
            animate={immediate ? { y: "0%", opacity: 1 } : undefined}
            whileInView={immediate ? undefined : { y: "0%", opacity: 1 }}
            viewport={immediate ? undefined : VIEWPORT_ONCE}
            transition={{
              duration: 0.8,
              delay: delay + idx * stagger,
              ease: EASE_OUT_EXPO,
            }}
          >
            {word}
          </motion.span>
        </span>
      ))}
    </span>
  );
}
