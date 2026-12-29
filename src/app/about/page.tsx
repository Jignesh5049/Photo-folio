import Link from "next/link";
import { ArrowLeft, Smartphone, SlidersHorizontal, MapPin } from "lucide-react";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import Contact from "@/components/sections/Contact";
import FullBleedRule from "@/components/ui/FullBleedRule";
import ScrollProgressBar from "@/components/ui/ScrollProgressBar";
import LazyImage from "@/components/ui/LazyImage";
import StoryChapter from "@/components/ui/StoryChapter";
import { WordReveal, TextReveal } from "@/components/ui/TextReveal";
import { personalInfo } from "@/data/portfolioData";

export default function AboutPage() {
  const phones = personalInfo.gear.filter((g) => g.category === "Phone");
  const workflow = personalInfo.gear.filter((g) => g.category !== "Phone");

  return (
    <div className="flex flex-col min-h-screen bg-bg-primary text-text-light">
      <ScrollProgressBar />
      <Header />

      <main className="flex-1 pt-28 md:pt-32">
        {/* Profile */}
        <section className="pb-16 md:pb-24">
          <div className="max-w-7xl mx-auto px-6 md:px-12">
            <div className="mb-8">
              <Link
                href="/"
                className="inline-flex items-center gap-2 text-sm text-text-secondary hover:text-text-light transition-colors duration-150"
              >
                <ArrowLeft size={16} strokeWidth={1.5} />
                Back to home
              </Link>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
              <StoryChapter className="lg:col-span-5">
                <figure>
                  <div className="ui-media w-full max-w-sm aspect-[3/4]">
                    <LazyImage
                      src={personalInfo.profileImage}
                      width={768}
                      height={1024}
                      alt={personalInfo.name}
                      loading="eager"
                    />
                  </div>
                  <figcaption className="mt-3 inline-flex items-center gap-2 font-mono text-xs text-text-muted">
                    <MapPin size={14} strokeWidth={1.5} />
                    <span>{personalInfo.socialLinks.location}</span>
                  </figcaption>
                </figure>
              </StoryChapter>

              <div className="lg:col-span-7 space-y-6">
                <h1 className="text-[36px] md:text-[52px] leading-[1.06] tracking-[-0.02em] font-serif text-text-light">
                  <WordReveal
                    text={`About ${personalInfo.name.split(" ")[0]}`}
                    immediate
                    stagger={0.07}
                  />
                </h1>
                <TextReveal
                  immediate
                  delay={0.16}
                  className="text-[16px] leading-[1.7] text-text-secondary max-w-[38rem]"
                >
                  {personalInfo.bio}
                </TextReveal>

                <StoryChapter delay={0.26} className="pt-4 space-y-2">
                  <h2 className="font-sans text-xs font-medium text-text-muted">
                    Approach
                  </h2>
                  <p className="text-[15px] leading-[1.7] text-text-secondary max-w-[38rem]">
                    {personalInfo.creativePhilosophy}
                  </p>
                </StoryChapter>
              </div>
            </div>
          </div>
        </section>

        <FullBleedRule />

        {/* Stats row */}
        <section className="py-12 bg-bg-secondary">
          <div className="max-w-7xl mx-auto px-6 md:px-12 grid grid-cols-2 md:grid-cols-4 gap-8">
            {personalInfo.stats.map((stat) => (
              <div key={stat.label}>
                <div className="text-[32px] font-serif font-normal text-text-light tabular-nums leading-none">
                  {stat.value}
                  {stat.suffix}
                </div>
                <div className="mt-2 font-mono text-xs text-text-muted">
                  {stat.label}
                </div>
              </div>
            ))}
          </div>
        </section>

        <FullBleedRule />

        {/* Actual gear and workflow */}
        <section className="py-16 md:py-24">
          <div className="max-w-7xl mx-auto px-6 md:px-12">
            <h2 className="text-[32px] leading-[1.15] tracking-[-0.02em] font-serif text-text-light mb-8">
              Kit and workflow
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="ui-card p-6 md:p-8">
                <div className="flex items-center gap-2 text-text-secondary mb-6 pb-4 border-b border-border-light">
                  <Smartphone size={16} strokeWidth={1.5} />
                  <h3 className="font-sans text-sm font-medium text-text-light">
                    Phones
                  </h3>
                </div>
                <ul className="space-y-6">
                  {phones.map((item) => (
                    <li key={item.name}>
                      <div className="text-[15px] font-medium text-text-light">
                        {item.name}
                      </div>
                      <p className="text-sm text-text-secondary mt-1 leading-relaxed">
                        {item.spec}
                      </p>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="ui-card p-6 md:p-8">
                <div className="flex items-center gap-2 text-text-secondary mb-6 pb-4 border-b border-border-light">
                  <SlidersHorizontal size={16} strokeWidth={1.5} />
                  <h3 className="font-sans text-sm font-medium text-text-light">
                    Editing and support
                  </h3>
                </div>
                <ul className="space-y-6">
                  {workflow.map((item) => (
                    <li key={item.name}>
                      <div className="flex items-center justify-between gap-4">
                        <span className="text-[15px] font-medium text-text-light">
                          {item.name}
                        </span>
                        <span className="font-mono text-xs text-text-muted">
                          {item.category}
                        </span>
                      </div>
                      <p className="text-sm text-text-secondary mt-1 leading-relaxed">
                        {item.spec}
                      </p>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </section>

        <FullBleedRule />

        <div className="max-w-7xl mx-auto px-6 md:px-12 pb-20">
          <Contact />
        </div>
      </main>

      <FullBleedRule />
      <Footer />
    </div>
  );
}
