"use client";

import { useState, useRef, useMemo, useEffect } from "react";
import Link from "next/link";
import { Play, ArrowRight, Film } from "lucide-react";
import {
  allVideos,
  VideoItem,
  formatFrameNumber,
  shortDeviceName,
} from "@/data/portfolioData";
import VideoModal from "../ui/VideoModal";
import StoryChapter from "../ui/StoryChapter";
import { WordReveal, TextReveal } from "../ui/TextReveal";
import { usePrefersReducedMotion, prefersReducedMotion } from "@/lib/motion";

export default function Videos() {
  const [activeVideo, setActiveVideo] = useState<VideoItem | null>(null);
  const videoRefs = useRef<{ [key: string]: HTMLVideoElement | null }>({});
  const reducedMotion = usePrefersReducedMotion();

  const homepageVideos = useMemo(() => {
    const landscape = allVideos
      .filter((v) => v.aspectRatio === "landscape")
      .slice(0, 2);
    const portrait = allVideos
      .filter((v) => v.aspectRatio === "portrait")
      .slice(0, 2);
    return [...landscape, ...portrait];
  }, []);

  useEffect(() => {
    if (reducedMotion) {
      Object.values(videoRefs.current).forEach((video) => video?.pause());
    }
  }, [reducedMotion]);

  const handleMouseEnter = (id: string) => {
    if (prefersReducedMotion()) return;
    const video = videoRefs.current[id];
    if (video) {
      video.play().catch(() => {});
    }
  };

  const handleMouseLeave = (id: string) => {
    const video = videoRefs.current[id];
    if (video) {
      video.pause();
      video.currentTime = 0;
    }
  };

  return (
    <section id="videos" className="py-24 md:py-32 bg-bg-primary">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="mb-14 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div className="space-y-3">
            <h2 className="text-[32px] md:text-[42px] leading-[1.1] tracking-[-0.02em] font-serif text-text-light">
              <WordReveal text="Video clips" stagger={0.06} />
            </h2>
            <TextReveal delay={0.12} className="text-sm text-text-secondary">
              Hover to preview or select to play with sound
            </TextReveal>
          </div>
          <StoryChapter
            delay={0.16}
            className="inline-flex items-center gap-2 font-mono text-xs text-text-muted tabular-nums"
          >
            <Film size={14} strokeWidth={1.5} />
            <span>
              {homepageVideos.length} of {allVideos.length} clips
            </span>
          </StoryChapter>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-start">
          {homepageVideos.map((video, idx) => {
            const videoId = `video-${idx}`;
            const isPortrait = video.aspectRatio === "portrait";
            const aspectLabel = isPortrait ? "9:16" : "16:9";

            return (
              <StoryChapter key={video.url} delay={(idx % 2) * 0.08}>
                <figure>
                  <button
                    type="button"
                    onMouseEnter={() => handleMouseEnter(videoId)}
                    onMouseLeave={() => handleMouseLeave(videoId)}
                    onClick={() => setActiveVideo(video)}
                    className={`group ui-media relative block w-full bg-bg-deep text-left transition-[border-color,transform] duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] hover:border-border-strong active:scale-[0.99] ${
                      isPortrait ? "aspect-[9/16]" : "aspect-video"
                    }`}
                    aria-label={`Play ${video.title}`}
                  >
                    <video
                      ref={(el) => {
                        videoRefs.current[videoId] = el;
                      }}
                      src={video.url}
                      poster={video.thumbnail || undefined}
                      className="absolute inset-0 w-full h-full object-cover"
                      muted
                      loop
                      playsInline
                      preload="none"
                    />

                    <span className="absolute bottom-4 right-4 w-10 h-10 ui-control bg-bg-primary border-border-strong text-text-light flex items-center justify-center transition-[background-color,color,transform] duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:bg-accent-gold group-hover:text-accent-contrast group-hover:border-transparent group-hover:scale-105">
                      <Play
                        size={16}
                        strokeWidth={1.6}
                        className="transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:translate-x-[1px]"
                      />
                    </span>
                  </button>

                  <figcaption className="mt-3 flex items-baseline justify-between gap-4">
                    <span className="text-sm text-text-light truncate">
                      {video.title}
                    </span>
                    <span className="font-mono text-xs text-text-muted shrink-0 tabular-nums">
                      {formatFrameNumber(idx)} · {shortDeviceName(video.device)}{" "}
                      · {aspectLabel}
                    </span>
                  </figcaption>
                </figure>
              </StoryChapter>
            );
          })}
        </div>

        <div className="mt-12 flex justify-end">
          <Link
            href="/videos"
            className="group h-11 px-5 ui-control bg-bg-secondary border-border-strong text-text-light text-sm font-medium inline-flex items-center gap-2 hover:bg-bg-raised transition-colors duration-200"
          >
            <span>Watch all clips</span>
            <ArrowRight
              size={16}
              strokeWidth={1.5}
              className="transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:translate-x-1"
            />
          </Link>
        </div>
      </div>

      {activeVideo && (
        <VideoModal
          isOpen={Boolean(activeVideo)}
          videoUrl={activeVideo.url}
          title={activeVideo.title}
          meta={`${activeVideo.category} · ${activeVideo.device} · ${
            activeVideo.aspectRatio === "portrait" ? "9:16" : "16:9"
          }`}
          onClose={() => setActiveVideo(null)}
        />
      )}
    </section>
  );
}
