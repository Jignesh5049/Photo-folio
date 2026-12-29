"use client";

import { useState, useMemo } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  ArrowLeft,
  Images,
  Trees,
  Building2,
  Sun,
  Moon,
} from "lucide-react";
import { localImages, MediaImage } from "@/data/mediaData";
import { getImageDimensions } from "@/data/mediaDimensions";
import { formatFrameNumber, shortDeviceName } from "@/data/portfolioData";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import Lightbox from "@/components/ui/Lightbox";
import FullBleedRule from "@/components/ui/FullBleedRule";
import ScrollProgressBar from "@/components/ui/ScrollProgressBar";
import LazyImage from "@/components/ui/LazyImage";
import StoryChapter from "@/components/ui/StoryChapter";
import { WordReveal, TextReveal } from "@/components/ui/TextReveal";
import { SPRING_TAB, SPRING_ICON, usePrefersReducedMotion } from "@/lib/motion";

const categoryOptions = [
  { id: "all", label: "All", icon: Images },
  { id: "Nature", label: "Nature", icon: Trees },
  { id: "Cityscape", label: "Cityscape", icon: Building2 },
  { id: "Everyday Life", label: "Everyday Life", icon: Sun },
  { id: "Low Light", label: "Low Light", icon: Moon },
];

export default function GalleryPage() {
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

  const openLightbox = (index: number) => {
    setLightbox({
      isOpen: true,
      currentIndex: index,
      imagesList: filteredImages,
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
    <div className="flex flex-col min-h-screen bg-bg-primary text-text-light">
      <ScrollProgressBar />
      <Header />

      <main className="flex-1 pt-28 pb-20 md:pt-32 md:pb-24">
        <div className="max-w-7xl mx-auto px-6 md:px-12">
          <div className="mb-8">
            <Link
              href="/"
              className="group inline-flex items-center gap-2 text-sm text-text-secondary hover:text-text-light transition-colors duration-200"
            >
              <ArrowLeft
                size={16}
                strokeWidth={1.5}
                className="transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:-translate-x-1"
              />
              <span>Back to home</span>
            </Link>
          </div>

          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-12">
            <div>
              <h1 className="text-[36px] md:text-[52px] leading-[1.06] tracking-[-0.02em] font-serif text-text-light">
                <WordReveal text="Photo archive" immediate stagger={0.07} />
              </h1>
              <TextReveal
                immediate
                delay={0.18}
                className="mt-3 text-sm text-text-secondary tabular-nums"
              >
                {filteredImages.length} frames
                {selectedCategory !== "all" ? ` in ${selectedCategory}` : ""}
              </TextReveal>
            </div>

            <div
              className="inline-flex flex-wrap gap-1 bg-bg-secondary border border-border-light p-1 rounded-xl self-start lg:self-auto"
              role="tablist"
              aria-label="Filter archive by category"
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
                        layoutId={reducedMotion ? undefined : "archiveGalleryFilterPill"}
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
        </div>

        <FullBleedRule />

        <div className="max-w-7xl mx-auto px-6 md:px-12 pt-12">
          <div className="columns-1 sm:columns-2 lg:columns-3 xl:columns-4 gap-6">
            {filteredImages.map((img, index) => {
              const dim = getImageDimensions(img.name);
              return (
                <StoryChapter
                  key={img.src}
                  delay={(index % 4) * 0.04}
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
                    <figcaption className="mt-2 flex items-center justify-between gap-2 font-mono text-xs text-text-muted tabular-nums">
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
        </div>
      </main>

      <FullBleedRule />
      <Footer />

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
    </div>
  );
}
