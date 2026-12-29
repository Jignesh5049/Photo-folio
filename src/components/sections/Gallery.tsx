"use client";

import { useState, useMemo } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  ArrowRight,
  Images,
  Trees,
  Building2,
  Sun,
  Moon,
} from "lucide-react";
import { localImages, MediaImage } from "@/data/mediaData";
import { getImageDimensions } from "@/data/mediaDimensions";
import { formatFrameNumber, shortDeviceName } from "@/data/portfolioData";
import Lightbox from "../ui/Lightbox";
import StoryChapter from "../ui/StoryChapter";
import LazyImage from "../ui/LazyImage";
import { WordReveal, TextReveal } from "../ui/TextReveal";
import { SPRING_TAB, SPRING_ICON, usePrefersReducedMotion } from "@/lib/motion";

const categoryOptions = [
  { id: "all", label: "All", icon: Images },
  { id: "Nature", label: "Nature", icon: Trees },
  { id: "Cityscape", label: "Cityscape", icon: Building2 },
  { id: "Everyday Life", label: "Everyday Life", icon: Sun },
  { id: "Low Light", label: "Low Light", icon: Moon },
];

export default function Gallery() {
  const [selectedCategory, setSelectedCategory] = useState<string>("all");
  const reducedMotion = usePrefersReducedMotion();

  const [lightbox, setLightbox] = useState<{
    isOpen: boolean;
    currentIndex: number;
    imagesList: MediaImage[];
  }>({
    isOpen: false,
    currentIndex: 0,
    imagesList: [],
  });

  const filteredImages = useMemo(
    () =>
      localImages.filter(
        (img) => selectedCategory === "all" || img.category === selectedCategory
      ),
    [selectedCategory]
  );

  const visibleImages = useMemo(
    () => filteredImages.slice(0, 12),
    [filteredImages]
  );

  const openLightbox = (index: number) => {
    setLightbox({
      isOpen: true,
      currentIndex: index,
      imagesList: visibleImages,
    });
  };

  const getPhotoMetadata = (img: MediaImage) => {
    if (img.device.includes("S24 Ultra")) {
      return {
        lens: "24mm main wide",
        settings: { aperture: "f/1.7", shutter: "1/250s", iso: "50" },
      };
    }
    return {
      lens: "26mm main wide",
      settings: { aperture: "f/1.8", shutter: "1/125s", iso: "100" },
    };
  };

  const currentLightboxImg = lightbox.isOpen
    ? lightbox.imagesList[lightbox.currentIndex]
    : null;
  const currentLightboxMeta = currentLightboxImg
    ? getPhotoMetadata(currentLightboxImg)
    : null;

  return (
    <section id="gallery" className="py-24 md:py-32 bg-bg-secondary">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 mb-14">
          <div className="space-y-3">
            <h2 className="text-[32px] md:text-[42px] leading-[1.1] tracking-[-0.02em] font-serif text-text-light">
              <WordReveal text="Selected photographs" stagger={0.06} />
            </h2>
            <TextReveal
              delay={0.12}
              className="text-sm text-text-secondary tabular-nums"
            >
              Showing {visibleImages.length} of {filteredImages.length}
              {selectedCategory !== "all" ? ` in ${selectedCategory}` : ""}
            </TextReveal>
          </div>

          {/* Interactive filter bar with sliding spring indicator */}
          <div
            className="inline-flex flex-wrap gap-1 bg-bg-primary border border-border-light p-1 rounded-xl self-start lg:self-auto"
            role="tablist"
            aria-label="Filter photographs by category"
          >
            {categoryOptions.map(({ id, label, icon: Icon }) => {
              const active = selectedCategory === id;
              return (
                <button
                  key={id}
                  role="tab"
                  aria-selected={active}
                  onClick={() => setSelectedCategory(id)}
                  className={`relative h-9 px-3 rounded-lg text-[13px] inline-flex items-center gap-2 transition-colors duration-200 whitespace-nowrap ${
                    active
                      ? "text-accent-contrast font-medium"
                      : "text-text-secondary hover:text-text-light"
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId={reducedMotion ? undefined : "homeGalleryFilterPill"}
                      transition={reducedMotion ? { duration: 0 } : SPRING_TAB}
                      className="absolute inset-0 rounded-lg bg-accent-gold"
                    />
                  )}
                  <motion.span
                    className="relative z-10 inline-flex"
                    animate={reducedMotion ? { scale: 1 } : { scale: active ? 1.08 : 1 }}
                    transition={reducedMotion ? { duration: 0 } : SPRING_ICON}
                  >
                    <Icon size={14} strokeWidth={1.6} />
                  </motion.span>
                  <span className="relative z-10">{label}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Zero-CLS masonry grid with smooth darkroom lazy-load reveals */}
        <div className="columns-1 sm:columns-2 lg:columns-3 gap-8">
          {visibleImages.map((img, index) => {
            const dim = getImageDimensions(img.name);
            return (
              <StoryChapter
                key={img.src}
                delay={(index % 3) * 0.06}
                className="break-inside-avoid mb-8"
              >
                <figure className="group">
                  <button
                    type="button"
                    onClick={() => openLightbox(index)}
                    style={{ aspectRatio: `${dim.width} / ${dim.height}` }}
                    className="ui-media block w-full text-left transition-[border-color,transform] duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:border-border-strong cursor-pointer active:scale-[0.99]"
                    aria-label={`Open frame ${formatFrameNumber(index)} (${img.category})`}
                  >
                    <LazyImage
                      src={img.src}
                      width={dim.width}
                      height={dim.height}
                      alt={`${img.category} photograph taken on ${img.device}`}
                    />
                  </button>
                  <figcaption className="mt-2.5 flex items-center justify-between gap-2 font-mono text-xs text-text-muted tabular-nums">
                    <span className="truncate">
                      {formatFrameNumber(index)} · {img.category}
                    </span>
                    <span className="shrink-0">
                      {shortDeviceName(img.device)}
                    </span>
                  </figcaption>
                </figure>
              </StoryChapter>
            );
          })}
        </div>

        <div className="mt-12 flex justify-end">
          <Link
            href="/gallery"
            className="group h-11 px-5 ui-control bg-bg-primary border-border-strong text-text-light text-sm font-medium inline-flex items-center gap-2 hover:bg-bg-raised transition-colors duration-200"
          >
            <span>Open full archive</span>
            <ArrowRight
              size={16}
              strokeWidth={1.5}
              className="transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:translate-x-1"
            />
          </Link>
        </div>
      </div>

      <Lightbox
        isOpen={lightbox.isOpen}
        images={lightbox.imagesList.map((img) => img.src)}
        currentIndex={lightbox.currentIndex}
        onClose={() => setLightbox((prev) => ({ ...prev, isOpen: false }))}
        onNavigate={(index) =>
          setLightbox((prev) => ({ ...prev, currentIndex: index }))
        }
        title={
          currentLightboxImg
            ? `Frame ${formatFrameNumber(lightbox.currentIndex)} · ${currentLightboxImg.category}`
            : undefined
        }
        location="Gujarat, India"
        camera={currentLightboxImg?.device}
        lens={currentLightboxMeta?.lens}
        settings={currentLightboxMeta?.settings}
      />
    </section>
  );
}
