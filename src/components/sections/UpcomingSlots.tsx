"use client";

import { LayoutGrid } from "lucide-react";
import StoryChapter from "../ui/StoryChapter";
import ImageSlot from "../ui/ImageSlot";
import { WordReveal } from "../ui/TextReveal";

const upcomingSlots = [
  {
    index: "01",
    label: "Monsoon streets",
    hint: "Portrait 4:5 · Upcoming series",
    aspect: "4/5" as const,
  },
  {
    index: "02",
    label: "After midnight",
    hint: "Portrait 4:5 · Upcoming series",
    aspect: "4/5" as const,
  },
  {
    index: "03",
    label: "Open highways",
    hint: "Portrait 4:5 · Upcoming series",
    aspect: "4/5" as const,
  },
];

export default function UpcomingSlots() {
  return (
    <section className="py-24 md:py-32 bg-bg-secondary">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="mb-12 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <h2 className="text-[32px] md:text-[42px] leading-[1.1] tracking-[-0.02em] font-serif text-text-light">
            <WordReveal text="Space for future sets" stagger={0.055} />
          </h2>
          <StoryChapter
            delay={0.14}
            className="inline-flex items-center gap-2 text-sm text-text-muted"
          >
            <LayoutGrid size={16} strokeWidth={1.5} className="shrink-0" />
            <span>Reserved 4:5 frames</span>
          </StoryChapter>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {upcomingSlots.map((slot, idx) => (
            <StoryChapter key={slot.index} delay={idx * 0.08}>
              <figure>
                <ImageSlot
                  aspect={slot.aspect}
                  label={slot.label}
                  hint={slot.hint}
                />
                <figcaption className="mt-3 font-mono text-xs text-text-muted tabular-nums">
                  {slot.index} · Reserved
                </figcaption>
              </figure>
            </StoryChapter>
          ))}
        </div>
      </div>
    </section>
  );
}
