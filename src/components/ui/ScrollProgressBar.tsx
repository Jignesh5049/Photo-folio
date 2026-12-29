"use client";

import { motion, useScroll, useSpring } from "framer-motion";
import { usePrefersReducedMotion } from "@/lib/motion";

export default function ScrollProgressBar() {
  const { scrollYProgress } = useScroll();
  const reducedMotion = usePrefersReducedMotion();
  const smoothScale = useSpring(scrollYProgress, {
    stiffness: 160,
    damping: 26,
    restDelta: 0.001,
  });

  return (
    <motion.div
      style={{ scaleX: reducedMotion ? scrollYProgress : smoothScale }}
      className="fixed top-0 left-0 right-0 h-[2px] bg-accent-gold origin-left z-[1000] pointer-events-none will-change-transform"
      aria-hidden="true"
    />
  );
}
