"use client";

import { Camera, MapPin } from "lucide-react";
import { localImages } from "@/data/mediaData";
import { getImageDimensions } from "@/data/mediaDimensions";
import { shortDeviceName } from "@/data/portfolioData";
import StoryChapter from "../ui/StoryChapter";
import LazyImage from "../ui/LazyImage";
import ImageSlot from "../ui/ImageSlot";
import { WordReveal, TextReveal } from "../ui/TextReveal";

const featuredPhoto = localImages[2] ?? localImages[0];
const featuredDim = getImageDimensions(featuredPhoto.name);

export default function FeaturedStory() {
  return (
    <section className="py-24 md:py-32 bg-bg-primary">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Sticky chapter narrative */}
          <div className="lg:col-span-4 lg:sticky lg:top-28 space-y-6">
            <h2 className="text-[32px] md:text-[42px] leading-[1.1] tracking-[-0.02em] font-serif text-text-light">
              <WordReveal text="One frame at a time" stagger={0.06} />
            </h2>
            <TextReveal
              delay={0.14}
              className="text-[15px] leading-[1.7] text-text-secondary max-w-sm"
            >
              Every scene here was photographed handheld while walking—no
              tripods, no studio lights, just waiting for the right light to
              land.
            </TextReveal>

            <StoryChapter
              delay={0.22}
              className="pt-2 flex flex-col gap-3 text-sm text-text-muted"
            >
              <span className="inline-flex items-center gap-2.5">
                <Camera size={16} strokeWidth={1.5} className="shrink-0" />
                <span>Galaxy S24 Ultra &amp; S21 FE</span>
              </span>
              <span className="inline-flex items-center gap-2.5">
                <MapPin size={16} strokeWidth={1.5} className="shrink-0" />
                <span>Gujarat, India</span>
              </span>
            </StoryChapter>
          </div>

          {/* Scrollytelling frames column */}
          <div className="lg:col-span-8 flex flex-col gap-12">
            <StoryChapter delay={0.06}>
              <figure>
                <div
                  className="ui-media w-full"
                  style={{
                    aspectRatio: `${featuredDim.width} / ${featuredDim.height}`,
                  }}
                >
                  <LazyImage
                    src={featuredPhoto.src}
                    width={featuredDim.width}
                    height={featuredDim.height}
                    alt={`${featuredPhoto.category} photograph captured on ${featuredPhoto.device}`}
                    loading="eager"
                  />
                </div>
                <figcaption className="mt-3 flex items-center justify-between gap-4 font-mono text-xs text-text-muted tabular-nums">
                  <span>{featuredPhoto.category}</span>
                  <span>{shortDeviceName(featuredPhoto.device)}</span>
                </figcaption>
              </figure>
            </StoryChapter>

            <StoryChapter delay={0.1}>
              <ImageSlot
                aspect="16/10"
                label="Reserve for a signature photograph"
                hint="Recommended 16:10 · Drop image in public/photos"
              />
            </StoryChapter>
          </div>
        </div>
      </div>
    </section>
  );
}
