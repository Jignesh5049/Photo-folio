"use client";

import { useState, use } from "react";
import Link from "next/link";
import { ArrowLeft, ArrowRight, Play } from "lucide-react";
import {
  projects,
  formatFrameNumber,
  shortDeviceName,
} from "@/data/portfolioData";
import { getImageDimensions } from "@/data/mediaDimensions";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import Lightbox from "@/components/ui/Lightbox";
import VideoModal from "@/components/ui/VideoModal";
import FullBleedRule from "@/components/ui/FullBleedRule";
import ScrollProgressBar from "@/components/ui/ScrollProgressBar";
import LazyImage from "@/components/ui/LazyImage";
import StoryChapter from "@/components/ui/StoryChapter";
import { WordReveal } from "@/components/ui/TextReveal";

interface ProjectPageProps {
  params: Promise<{ slug: string }>;
}

function fileNameFromSrc(src: string): string {
  const raw = src.split("/").pop() ?? "";
  try {
    return decodeURIComponent(raw);
  } catch {
    return raw;
  }
}

export default function ProjectPage({ params }: ProjectPageProps) {
  const { slug } = use(params);

  const currentIndex = projects.findIndex((p) => p.slug === slug);
  const project = projects[currentIndex];
  const nextProject = projects[(currentIndex + 1) % projects.length];

  const [lightbox, setLightbox] = useState<{
    isOpen: boolean;
    images: string[];
    currentIndex: number;
  }>({
    isOpen: false,
    images: [],
    currentIndex: 0,
  });

  const [activeVideo, setActiveVideo] = useState<{
    url: string;
    title: string;
    meta: string;
  } | null>(null);

  if (!project) {
    return (
      <div className="min-h-screen bg-bg-primary text-text-light flex flex-col">
        <Header />
        <main className="flex-1 flex flex-col items-center justify-center px-6">
          <h1 className="text-[32px] font-serif mb-4">Collection not found</h1>
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-sm text-text-secondary hover:text-text-light"
          >
            <ArrowLeft size={16} strokeWidth={1.5} />
            Back to home
          </Link>
        </main>
        <FullBleedRule />
        <Footer />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-bg-primary text-text-light flex flex-col">
      <ScrollProgressBar />
      <Header />

      <main className="flex-1 pt-28 md:pt-32">
        {/* Header & Cover */}
        <section className="pb-16">
          <div className="max-w-7xl mx-auto px-6 md:px-12">
            <div className="mb-8">
              <Link
                href="/#gallery"
                className="inline-flex items-center gap-2 text-sm text-text-secondary hover:text-text-light transition-colors duration-150"
              >
                <ArrowLeft size={16} strokeWidth={1.5} />
                Back to gallery
              </Link>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
              <div className="lg:col-span-5 space-y-6">
                <p className="font-mono text-xs text-text-muted tabular-nums">
                  {project.location} · {project.year} · {project.images.length}{" "}
                  frames
                </p>
                <h1 className="text-[36px] md:text-[48px] leading-[1.08] tracking-[-0.02em] font-serif text-text-light">
                  <WordReveal text={project.title} immediate stagger={0.06} />
                </h1>
                <p className="text-[16px] leading-[1.7] text-text-secondary">
                  {project.description}
                </p>

                <dl className="pt-6 border-t border-border-light grid grid-cols-2 gap-6 text-sm">
                  <div>
                    <dt className="font-mono text-xs text-text-muted mb-1">
                      Camera
                    </dt>
                    <dd className="text-text-light">{project.camera}</dd>
                  </div>
                  <div>
                    <dt className="font-mono text-xs text-text-muted mb-1">
                      Lens
                    </dt>
                    <dd className="text-text-light">{project.lens}</dd>
                  </div>
                  <div className="col-span-2">
                    <dt className="font-mono text-xs text-text-muted mb-1">
                      Typical settings
                    </dt>
                    <dd className="font-mono text-xs text-text-secondary tabular-nums">
                      {project.settings.aperture} · {project.settings.shutter} ·
                      ISO {project.settings.iso}
                    </dd>
                  </div>
                </dl>
              </div>

              <div className="lg:col-span-7">
                <div className="ui-media aspect-video">
                  {project.videoUrl ? (
                    <video
                      autoPlay
                      muted
                      loop
                      playsInline
                      className="w-full h-full object-cover block"
                      src={project.videoUrl}
                    />
                  ) : (
                    <img
                      src={project.coverImage}
                      alt={project.title}
                      className="w-full h-full object-cover block"
                    />
                  )}
                </div>
              </div>
            </div>
          </div>
        </section>

        <FullBleedRule />

        {/* Photographs grid */}
        <section className="py-16">
          <div className="max-w-7xl mx-auto px-6 md:px-12">
            <h2 className="text-[28px] md:text-[32px] leading-[1.15] tracking-[-0.02em] font-serif text-text-light mb-8">
              Photographs
            </h2>

            <div className="columns-1 sm:columns-2 lg:columns-3 gap-6">
              {project.images.map((image, index) => {
                const dim = getImageDimensions(fileNameFromSrc(image));
                return (
                  <StoryChapter
                    key={image}
                    delay={(index % 3) * 0.05}
                    className="break-inside-avoid mb-8"
                  >
                    <figure className="group">
                      <button
                        type="button"
                        onClick={() =>
                          setLightbox({
                            isOpen: true,
                            images: project.images,
                            currentIndex: index,
                          })
                        }
                        style={{ aspectRatio: `${dim.width} / ${dim.height}` }}
                        className="ui-media block w-full group-hover:border-border-strong transition-[border-color,transform] duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] active:scale-[0.99]"
                        aria-label={`Open ${project.title} frame ${formatFrameNumber(index)}`}
                      >
                        <LazyImage
                          src={image}
                          width={dim.width}
                          height={dim.height}
                          alt={`${project.title} frame ${index + 1}`}
                        />
                      </button>
                      <figcaption className="mt-2 font-mono text-xs text-text-muted tabular-nums">
                        {formatFrameNumber(index)} ·{" "}
                        {shortDeviceName(project.camera)}
                      </figcaption>
                    </figure>
                  </StoryChapter>
                );
              })}
            </div>
          </div>
        </section>

        {/* Video clips */}
        {project.videos && project.videos.length > 0 && (
          <>
            <FullBleedRule />
            <section className="py-16 bg-bg-secondary">
              <div className="max-w-7xl mx-auto px-6 md:px-12">
                <h2 className="text-[28px] md:text-[32px] leading-[1.15] tracking-[-0.02em] font-serif text-text-light mb-8">
                  Video clips
                </h2>

                <div className="columns-1 md:columns-2 gap-8">
                  {project.videos.map((vid, index) => {
                    const isPortrait = vid.aspectRatio === "portrait";
                    const aspectLabel = isPortrait ? "9:16" : "16:9";
                    return (
                      <figure key={vid.url} className="break-inside-avoid mb-8">
                        <button
                          type="button"
                          onClick={() =>
                            setActiveVideo({
                              url: vid.url,
                              title: vid.title,
                              meta: `${vid.category} · ${vid.device} · ${aspectLabel}`,
                            })
                          }
                          className={`group ui-media relative block w-full bg-bg-deep hover:border-border-strong transition-[border-color] duration-150 ${
                            isPortrait ? "aspect-[9/16]" : "aspect-video"
                          }`}
                          aria-label={`Play ${vid.title}`}
                        >
                          <img
                            src={vid.thumbnail}
                            alt={vid.title}
                            className="absolute inset-0 w-full h-full object-cover"
                          />
                          <span className="absolute bottom-4 right-4 w-10 h-10 ui-control bg-bg-primary border-border-strong text-text-light flex items-center justify-center group-hover:bg-accent-gold group-hover:text-accent-contrast group-hover:border-transparent transition-[background-color,color] duration-150">
                            <Play size={16} strokeWidth={1.5} />
                          </span>
                        </button>
                        <figcaption className="mt-3 flex items-baseline justify-between gap-4">
                          <span className="text-sm text-text-light truncate">
                            {vid.title}
                          </span>
                          <span className="font-mono text-xs text-text-muted shrink-0 tabular-nums">
                            {formatFrameNumber(index)} ·{" "}
                            {shortDeviceName(vid.device)} · {aspectLabel}
                          </span>
                        </figcaption>
                      </figure>
                    );
                  })}
                </div>
              </div>
            </section>
          </>
        )}

        <FullBleedRule />

        {/* Next collection */}
        <section className="py-12">
          <div className="max-w-7xl mx-auto px-6 md:px-12 flex flex-col sm:flex-row sm:items-center justify-between gap-6">
            <div>
              <p className="font-mono text-xs text-text-muted mb-1">
                Next collection
              </p>
              <h2 className="text-2xl md:text-3xl font-serif text-text-light">
                {nextProject.title}
              </h2>
            </div>
            <Link
              href={`/project/${nextProject.slug}`}
              className="h-11 px-5 ui-control bg-bg-secondary border-border-strong text-text-light text-sm font-medium inline-flex items-center gap-2 hover:bg-bg-raised transition-colors duration-150 self-start sm:self-auto"
            >
              View collection
              <ArrowRight size={16} strokeWidth={1.5} />
            </Link>
          </div>
        </section>
      </main>

      <FullBleedRule />
      <Footer />

      <Lightbox
        isOpen={lightbox.isOpen}
        images={lightbox.images}
        currentIndex={lightbox.currentIndex}
        onClose={() => setLightbox((prev) => ({ ...prev, isOpen: false }))}
        onNavigate={(index) =>
          setLightbox((prev) => ({ ...prev, currentIndex: index }))
        }
        title={project.title}
        location={project.location}
        camera={project.camera}
        lens={project.lens}
        settings={project.settings}
      />

      {activeVideo && (
        <VideoModal
          isOpen={Boolean(activeVideo)}
          videoUrl={activeVideo.url}
          title={activeVideo.title}
          meta={activeVideo.meta}
          onClose={() => setActiveVideo(null)}
        />
      )}
    </div>
  );
}
