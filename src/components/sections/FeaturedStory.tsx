"use client";

import { Camera, MapPin } from "lucide-react";
import { localImages } from "@/data/mediaData";
import { getImageDimensions } from "@/data/mediaDimensions";
import { shortDeviceName } from "@/data/portfolioData";
import StoryChapter from "../ui/StoryChapter";
import LazyImage from "../ui/LazyImage";
import { WordReveal, TextReveal } from "../ui/TextReveal";

const featuredLead = localImages[2] ?? localImages[0];
const featuredLeadDim = getImageDimensions(featuredLead.name);

// Second real landscape frame (1600x900 Cityscape) distinct from the first 12 gallery frames
const featuredSecondary =
  localImages.find(
    (img) => img.name === "WhatsApp Image 2026-07-16 at 6.19.13 PM (1).jpeg"
  ) ?? localImages[12] ?? localImages[1];
const featuredSecondaryDim = getImageDimensions(featuredSecondary.name);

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
                    aspectRatio: `${featuredLeadDim.width} / ${featuredLeadDim.height}`,
                  }}
                >
                  <LazyImage
                    src={featuredLead.src}
                    width={featuredLeadDim.width}
                    height={featuredLeadDim.height}
                    alt={`${featuredLead.category} photograph captured on ${featuredLead.device}`}
                    loading="eager"
                  />
                </div>
                <figcaption className="mt-3 flex items-center justify-between gap-4 font-mono text-xs text-text-muted tabular-nums">
                  <span>{featuredLead.category}</span>
                  <span>{shortDeviceName(featuredLead.device)}</span>
                </figcaption>
              </figure>
            </StoryChapter>

            <StoryChapter delay={0.1}>
              <figure>
                <div
                  className="ui-media w-full"
                  style={{
                    aspectRatio: `${featuredSecondaryDim.width} / ${featuredSecondaryDim.height}`,
                  }}
                >
                  <LazyImage
                    src={featuredSecondary.src}
                    width={featuredSecondaryDim.width}
                    height={featuredSecondaryDim.height}
                    alt={`${featuredSecondary.category} photograph captured on ${featuredSecondary.device}`}
                  />
                </div>
                <figcaption className="mt-3 flex items-center justify-between gap-4 font-mono text-xs text-text-muted tabular-nums">
                  <span>{featuredSecondary.category}</span>
                  <span>{shortDeviceName(featuredSecondary.device)}</span>
                </figcaption>
              </figure>
            </StoryChapter>
          </div>
        </div>
      </div>
    </section>
  );
}
