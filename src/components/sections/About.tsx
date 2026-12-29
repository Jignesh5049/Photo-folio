"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { personalInfo } from "@/data/portfolioData";
import StoryChapter from "../ui/StoryChapter";
import LazyImage from "../ui/LazyImage";
import { WordReveal, TextReveal } from "../ui/TextReveal";

export default function About() {
  return (
    <section id="about" className="py-24 md:py-32 bg-bg-primary">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          <StoryChapter className="lg:col-span-5">
            <figure>
              <div className="ui-media w-full max-w-sm aspect-[3/4]">
                <LazyImage
                  src={personalInfo.profileImage}
                  width={768}
                  height={1024}
                  alt={personalInfo.name}
                />
              </div>
              <figcaption className="mt-3 font-mono text-xs text-text-muted">
                {personalInfo.name}
              </figcaption>
            </figure>
          </StoryChapter>

          <div className="lg:col-span-7 space-y-6">
            <h2 className="text-[32px] md:text-[42px] leading-[1.1] tracking-[-0.02em] font-serif text-text-light">
              <WordReveal text="Behind the lens" stagger={0.06} />
            </h2>
            <TextReveal
              delay={0.14}
              className="text-[16px] leading-[1.7] text-text-secondary max-w-[38rem]"
            >
              {personalInfo.creativePhilosophy}
            </TextReveal>
            <StoryChapter delay={0.24} className="pt-2">
              <Link
                href="/about"
                className="group h-11 px-5 ui-control bg-bg-secondary border-border-strong text-text-light text-sm font-medium inline-flex items-center gap-2 hover:bg-bg-raised transition-colors duration-200"
              >
                <span>Read full profile</span>
                <ArrowRight
                  size={16}
                  strokeWidth={1.5}
                  className="transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:translate-x-1"
                />
              </Link>
            </StoryChapter>
          </div>
        </div>
      </div>
    </section>
  );
}
