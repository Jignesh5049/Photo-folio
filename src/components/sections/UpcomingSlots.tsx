"use client";

import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { localImages } from "@/data/mediaData";
import { getImageDimensions } from "@/data/mediaDimensions";
import { shortDeviceName } from "@/data/portfolioData";
import StoryChapter from "../ui/StoryChapter";
import LazyImage from "../ui/LazyImage";
import { WordReveal } from "../ui/TextReveal";

interface CollectionHighlight {
  title: string;
  href: string;
  fileName: string;
  fallbackCategory: string;
}

const highlights: CollectionHighlight[] = [
  {
    title: "Street & Cityscape",
    href: "/project/street-cityscapes",
    fileName: "WhatsApp Image 2026-07-16 at 6.19.16 PM (2).jpeg",
    fallbackCategory: "Cityscape",
  },
  {
    title: "Low Light & Shadow",
    href: "/project/low-light-shadows",
    fileName: "WhatsApp Image 2026-07-16 at 5.59.45 PM.jpeg",
    fallbackCategory: "Low Light",
  },
  {
    title: "Nature & Landscape",
    href: "/project/nature-landscapes",
    fileName: "WhatsApp Image 2026-07-16 at 6.00.12 PM.jpeg",
    fallbackCategory: "Nature",
  },
];

export default function UpcomingSlots() {
  return (
    <section className="py-24 md:py-32 bg-bg-secondary">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="mb-12 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <h2 className="text-[32px] md:text-[42px] leading-[1.1] tracking-[-0.02em] font-serif text-text-light">
            <WordReveal text="Explore collections" stagger={0.06} />
          </h2>
          <Link
            href="/gallery"
            className="text-sm text-text-secondary hover:text-text-light transition-colors duration-200"
          >
            Browse all frames
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {highlights.map((item, idx) => {
            const img =
              localImages.find((entry) => entry.name === item.fileName) ??
              localImages.find(
                (entry) => entry.category === item.fallbackCategory
              ) ??
              localImages[0];
            const dim = getImageDimensions(img.name);

            return (
              <StoryChapter key={item.href} delay={idx * 0.08}>
                <figure className="group">
                  <Link
                    href={item.href}
                    style={{ aspectRatio: `${dim.width} / ${dim.height}` }}
                    className="ui-media block w-full transition-[border-color,transform] duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:border-border-strong active:scale-[0.99]"
                    aria-label={`Open ${item.title} collection`}
                  >
                    <LazyImage
                      src={img.src}
                      width={dim.width}
                      height={dim.height}
                      alt={`${item.title} photograph taken on ${img.device}`}
                    />
                  </Link>
                  <figcaption className="mt-3 flex items-center justify-between gap-3">
                    <Link
                      href={item.href}
                      className="text-sm font-medium text-text-light inline-flex items-center gap-1.5 group-hover:text-accent-gold transition-colors duration-200 truncate"
                    >
                      <span className="truncate">{item.title}</span>
                      <ArrowUpRight
                        size={14}
                        strokeWidth={1.6}
                        className="shrink-0 transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                      />
                    </Link>
                    <span className="font-mono text-xs text-text-muted shrink-0">
                      {shortDeviceName(img.device)}
                    </span>
                  </figcaption>
                </figure>
              </StoryChapter>
            );
          })}
        </div>
      </div>
    </section>
  );
}
