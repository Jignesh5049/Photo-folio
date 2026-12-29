"use client";

import { useEffect, useState } from "react";

// Shared curved easing graphs (zero linear transitions)
export const EASE_OUT_EXPO = [0.16, 1, 0.3, 1] as const;
export const EASE_EDITORIAL = [0.22, 1, 0.36, 1] as const;
export const EASE_IN_OUT_QUART = [0.76, 0, 0.24, 1] as const;

export const SPRING_TAB = {
  type: "spring" as const,
  stiffness: 380,
  damping: 32,
  mass: 0.7,
};

export const SPRING_ICON = {
  type: "spring" as const,
  stiffness: 420,
  damping: 24,
  mass: 0.5,
};

export const VIEWPORT_ONCE = {
  once: true,
  amount: 0.16,
} as const;

export function prefersReducedMotion(): boolean {
  if (typeof window === "undefined") return false;
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

export function usePrefersReducedMotion(): boolean {
  const [reduced, setReduced] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReduced(mq.matches);
    const onChange = (event: MediaQueryListEvent) => setReduced(event.matches);
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);

  return reduced;
}
