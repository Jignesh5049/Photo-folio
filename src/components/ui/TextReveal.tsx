"use client";

import { ReactNode } from "react";
import { motion } from "framer-motion";
import { EASE_OUT_EXPO, VIEWPORT_ONCE } from "@/lib/motion";

interface TextRevealProps {
  children: ReactNode;
  className?: string;
  delay?: number;
  immediate?: boolean;
}

/**
 * Masked line reveal animating only transform + opacity (zero CLS).
 */
export function TextReveal({
  children,
  className = "",
  delay = 0,
  immediate = false,
}: TextRevealProps) {
  return (
    <span className={`block overflow-hidden ${className}`}>
      <motion.span
        className="block will-change-transform"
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
 */
export function WordReveal({
  text,
  className = "",
  delay = 0,
  stagger = 0.045,
  immediate = false,
}: WordRevealProps) {
  const words = text.split(" ");

  return (
    <span className={`inline ${className}`}>
      {words.map((word, idx) => (
        <span
          key={`${word}-${idx}`}
          className="inline-block overflow-hidden align-top mr-[0.26em] last:mr-0"
        >
          <motion.span
            className="inline-block will-change-transform"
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
