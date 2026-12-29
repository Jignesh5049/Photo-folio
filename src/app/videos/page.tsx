"use client";

import { useState, useRef, useEffect } from "react";
import Link from "next/link";
import { Play, ArrowLeft, Film } from "lucide-react";
import {
  allVideos,
  VideoItem,
  formatFrameNumber,
  shortDeviceName,
} from "@/data/portfolioData";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import VideoModal from "@/components/ui/VideoModal";
import FullBleedRule from "@/components/ui/FullBleedRule";
import ScrollProgressBar from "@/components/ui/ScrollProgressBar";
import StoryChapter from "@/components/ui/StoryChapter";
import { WordReveal, TextReveal } from "@/components/ui/TextReveal";
import { usePrefersReducedMotion, prefersReducedMotion } from "@/lib/motion";

export default function VideosPage() {
  const [activeVideo, setActiveVideo] = useState<VideoItem | null>(null);
  const videoRefs = useRef<{ [key: string]: HTMLVideoElement | null }>({});
  const reducedMotion = usePrefersReducedMotion();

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
    <div className="flex flex-col min-h-screen bg-bg-primary text-text-light">
      <ScrollProgressBar />
      <Header />

      <main className="flex-1 pt-28 pb-20 md:pt-32 md:pb-24">
        <div className="max-w-7xl mx-auto px-6 md:px-12 pb-12">
          <div className="mb-8">
            <Link
              href="/"
              className="inline-flex items-center gap-2 text-sm text-text-secondary hover:text-text-light transition-colors duration-150"
            >
              <ArrowLeft size={16} strokeWidth={1.5} />
              Back to home
            </Link>
          </div>

          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div>
              <h1 className="text-[36px] md:text-[52px] leading-[1.06] tracking-[-0.02em] font-serif text-text-light">
                <WordReveal text="Video clips" immediate stagger={0.07} />
              </h1>
              <TextReveal
                immediate
                delay={0.18}
                className="mt-3 text-sm text-text-secondary"
              >
                Hover to preview or select to play with sound.
              </TextReveal>
            </div>
            <span className="inline-flex items-center gap-2 font-mono text-xs text-text-muted tabular-nums">
              <Film size={14} strokeWidth={1.5} />
              <span>{allVideos.length} clips</span>
            </span>
          </div>
        </div>

        <FullBleedRule />

        <div className="max-w-7xl mx-auto px-6 md:px-12 pt-12">
          <div className="columns-1 md:columns-2 gap-8">
            {allVideos.map((video, idx) => {
              const videoId = `video-${idx}`;
              const isPortrait = video.aspectRatio === "portrait";
              const aspectLabel = isPortrait ? "9:16" : "16:9";

              return (
                <StoryChapter
                  key={video.url}
                  delay={(idx % 2) * 0.06}
                  className="break-inside-avoid mb-8"
                >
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
        </div>
      </main>

      <FullBleedRule />
      <Footer />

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
    </div>
  );
}
