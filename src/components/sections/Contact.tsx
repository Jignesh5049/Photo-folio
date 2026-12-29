import { MapPin, ArrowUpRight } from "lucide-react";
import { personalInfo } from "@/data/portfolioData";
import { InstagramIcon, YoutubeIcon } from "@/components/ui/SocialIcons";

export default function Contact() {
  return (
    <section id="contact" className="pt-16">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
        <div className="lg:col-span-5 space-y-4">
          <h2 className="text-[32px] md:text-[40px] leading-[1.15] tracking-[-0.02em] font-serif text-text-light">
            Connect
          </h2>
          <p className="text-sm md:text-[15px] leading-relaxed text-text-secondary max-w-md">
            Always glad to talk mobile photography, Lightroom curves, or local
            shooting spots around Gujarat.
          </p>
          <p className="inline-flex items-center gap-2 text-sm text-text-muted pt-2">
            <MapPin size={16} strokeWidth={1.5} className="shrink-0" />
            <span>{personalInfo.socialLinks.location}</span>
          </p>
        </div>

        <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4">
          <a
            href={personalInfo.socialLinks.instagram}
            target="_blank"
            rel="noopener noreferrer"
            className="group ui-card p-6 hover:border-border-strong hover:bg-bg-raised transition-[background-color,border-color] duration-150 flex flex-col justify-between gap-8"
          >
            <div className="flex items-center justify-between text-text-secondary">
              <InstagramIcon size={18} />
              <ArrowUpRight
                size={16}
                strokeWidth={1.5}
                className="text-text-muted group-hover:text-text-light transition-colors duration-150"
              />
            </div>
            <div>
              <div className="text-[15px] font-medium text-text-light">
                Instagram
              </div>
              <div className="font-mono text-xs text-text-muted mt-1">
                @jignesh_5049
              </div>
            </div>
          </a>

          <a
            href={personalInfo.socialLinks.youtube}
            target="_blank"
            rel="noopener noreferrer"
            className="group ui-card p-6 hover:border-border-strong hover:bg-bg-raised transition-[background-color,border-color] duration-150 flex flex-col justify-between gap-8"
          >
            <div className="flex items-center justify-between text-text-secondary">
              <YoutubeIcon size={18} />
              <ArrowUpRight
                size={16}
                strokeWidth={1.5}
                className="text-text-muted group-hover:text-text-light transition-colors duration-150"
              />
            </div>
            <div>
              <div className="text-[15px] font-medium text-text-light">
                YouTube
              </div>
              <div className="font-mono text-xs text-text-muted mt-1">
                @jignesh_5049
              </div>
            </div>
          </a>
        </div>
      </div>
    </section>
  );
}
