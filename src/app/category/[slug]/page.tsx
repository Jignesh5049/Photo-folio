"use client";

import { useState, use } from "react";
import Link from "next/link";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { categories, projects, Project } from "@/data/portfolioData";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import Lightbox from "@/components/ui/Lightbox";
import FullBleedRule from "@/components/ui/FullBleedRule";
import ScrollProgressBar from "@/components/ui/ScrollProgressBar";

interface CategoryPageProps {
  params: Promise<{ slug: string }>;
}

export default function CategoryPage({ params }: CategoryPageProps) {
  const { slug } = use(params);

  const category = categories.find((c) => c.slug === slug);
  const categoryProjects = projects.filter((p) => p.category === slug);

  const [lightbox, setLightbox] = useState<{
    isOpen: boolean;
    images: string[];
    currentIndex: number;
    project?: Project;
  }>({
    isOpen: false,
    images: [],
    currentIndex: 0,
  });

  if (!category) {
    return (
      <div className="min-h-screen bg-bg-primary text-text-light flex flex-col">
        <Header />
        <main className="flex-1 flex flex-col items-center justify-center px-6">
          <h1 className="text-[32px] font-serif mb-4">Category not found</h1>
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

      <main className="flex-1 pt-28 pb-20 md:pt-32 md:pb-24">
        <div className="max-w-7xl mx-auto px-6 md:px-12">
          <div className="mb-8">
            <Link
              href="/gallery"
              className="inline-flex items-center gap-2 text-sm text-text-secondary hover:text-text-light transition-colors duration-150"
            >
              <ArrowLeft size={16} strokeWidth={1.5} />
              Back to gallery
            </Link>
          </div>

          <div className="max-w-2xl mb-12">
            <p className="font-mono text-xs text-text-muted mb-3">Collection</p>
            <h1 className="text-[36px] md:text-[48px] leading-[1.08] tracking-[-0.02em] font-serif text-text-light">
              {category.name}
            </h1>
            <p className="mt-4 text-[16px] leading-relaxed text-text-secondary">
              {category.description}
            </p>
          </div>

          {categoryProjects.length === 0 ? (
            <p className="text-sm text-text-muted">
              No collections found in this category yet.
            </p>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {categoryProjects.map((project) => (
                <article
                  key={project.slug}
                  className="ui-card overflow-hidden"
                >
                  <button
                    type="button"
                    onClick={() =>
                      setLightbox({
                        isOpen: true,
                        images: project.images,
                        currentIndex: 0,
                        project,
                      })
                    }
                    className="block w-full aspect-[16/10] overflow-hidden bg-bg-deep"
                    aria-label={`Preview ${project.title}`}
                  >
                    <img
                      src={project.coverImage}
                      alt={project.title}
                      className="w-full h-full object-cover"
                    />
                  </button>

                  <div className="p-6 flex items-end justify-between gap-4">
                    <div>
                      <h2 className="text-2xl font-serif text-text-light">
                        {project.title}
                      </h2>
                      <p className="mt-2 font-mono text-xs text-text-muted tabular-nums">
                        {project.location} · {project.year} ·{" "}
                        {project.images.length} photos
                      </p>
                    </div>

                    <Link
                      href={`/project/${project.slug}`}
                      className="h-9 px-3 rounded-lg border border-border-strong bg-bg-primary text-text-light text-sm inline-flex items-center gap-2 hover:bg-bg-raised transition-colors duration-150 shrink-0"
                    >
                      Open
                      <ArrowRight size={14} strokeWidth={1.5} />
                    </Link>
                  </div>
                </article>
              ))}
            </div>
          )}
        </div>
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
        title={lightbox.project?.title}
        location={lightbox.project?.location}
        camera={lightbox.project?.camera}
        lens={lightbox.project?.lens}
        settings={lightbox.project?.settings}
      />
    </div>
  );
}
