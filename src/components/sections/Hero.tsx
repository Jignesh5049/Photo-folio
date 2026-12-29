"use client";

import { useEffect, useRef } from "react";
import { motion } from "framer-motion";
import { ArrowDownRight, Play } from "lucide-react";
import MagneticButton from "../ui/MagneticButton";
import { TextReveal, WordReveal } from "../ui/TextReveal";
import { smoothScrollTo } from "../providers/LenisProvider";
import { EASE_OUT_EXPO, usePrefersReducedMotion } from "@/lib/motion";
import { localImages } from "@/data/mediaData";

const heroPoster = localImages[2]?.src ?? localImages[0]?.src;

export default function Hero() {
  const videoRef = useRef<HTMLVideoElement>(null);
  const reducedMotion = usePrefersReducedMotion();

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;
    if (reducedMotion) {
      video.pause();
    } else {
      video.play().catch(() => {});
    }
  }, [reducedMotion]);

  return (
    <section className="relative h-screen w-full flex items-center justify-center overflow-hidden bg-black select-none">
      {/* Background Video (paused to static poster when reduced motion is enabled) */}
      <motion.div
        initial={reducedMotion ? false : { scale: 1.08, opacity: 0.35 }}
        animate={{ scale: 1.02, opacity: 1 }}
        transition={
          reducedMotion ? { duration: 0 } : { duration: 1.6, ease: EASE_OUT_EXPO }
        }
        className="absolute inset-0 w-full h-full will-change-transform"
      >
        <video
          ref={videoRef}
          autoPlay={!reducedMotion}
          muted
          loop
          playsInline
          poster={heroPoster}
          preload={reducedMotion ? "none" : "metadata"}
          className="w-full h-full object-cover opacity-55"
          src="/photos/WhatsApp%20Video%202026-07-16%20at%205.59.35%20PM.mp4"
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(to top, var(--bg-primary) 0%, rgba(10,10,10,0.42) 50%, rgba(10,10,10,0.72) 100%)",
          }}
        />
      </motion.div>

      {/* Main Content */}
      <div className="relative z-10 text-center max-w-4xl px-6 flex flex-col items-center">
        <div className="flex flex-col items-center gap-5">
          <TextReveal
            immediate
            delay={0.1}
            className="text-xs md:text-sm tracking-[0.22em] text-[#c9a24b] font-mono uppercase"
          >
            Gujarat, India · Mobile archive
          </TextReveal>

          <h1 className="text-4xl sm:text-6xl md:text-7xl font-serif font-normal text-white tracking-[-0.02em] leading-[1.06]">
            <WordReveal
              text="Jignesh Prajapati"
              immediate
              delay={0.22}
              stagger={0.09}
            />
          </h1>

          <TextReveal
            immediate
            delay={0.42}
            className="text-sm md:text-lg text-white/75 max-w-xl font-light leading-relaxed"
          >
            Everyday frames captured on Samsung Galaxy S21 FE &amp; S24 Ultra.
          </TextReveal>

          <motion.div
            initial={reducedMotion ? false : { opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={
              reducedMotion
                ? { duration: 0 }
                : { duration: 0.75, delay: 0.56, ease: EASE_OUT_EXPO }
            }
            className="flex flex-wrap justify-center gap-4 mt-4"
          >
            <MagneticButton
              onClick={() => smoothScrollTo("#gallery")}
              className="group px-7 py-3.5 bg-[#c9a24b] text-[#161513] hover:bg-white transition-colors duration-200 rounded-full text-xs uppercase tracking-widest font-semibold gap-2"
            >
              <span>Explore photos</span>
              <ArrowDownRight
                size={15}
                strokeWidth={2}
                className="transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:translate-x-0.5 group-hover:translate-y-0.5"
              />
            </MagneticButton>

            <MagneticButton
              onClick={() => smoothScrollTo("#videos")}
              className="group px-7 py-3.5 border border-white/25 hover:border-[#c9a24b] text-white hover:text-[#c9a24b] rounded-full text-xs uppercase tracking-widest font-semibold transition-colors duration-200 gap-2"
            >
              <Play
                size={13}
                strokeWidth={2}
                className="transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-110"
              />
              <span>Watch videos</span>
            </MagneticButton>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
