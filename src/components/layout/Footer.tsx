"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowUp, MapPin, Images, Film, User } from "lucide-react";
import { personalInfo } from "@/data/portfolioData";
import { InstagramIcon, YoutubeIcon } from "@/components/ui/SocialIcons";
import FullBleedRule from "@/components/ui/FullBleedRule";
import { smoothScrollTo } from "@/components/providers/LenisProvider";
import { SPRING_ICON, usePrefersReducedMotion } from "@/lib/motion";

export default function Footer() {
  const reducedMotion = usePrefersReducedMotion();
  return (
    <footer className="bg-bg-deep">
      <div className="max-w-7xl mx-auto px-6 md:px-12 py-16">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12">
          {/* Identity */}
          <div className="md:col-span-6 space-y-4">
            <Link
              href="/"
              className="inline-flex items-center gap-3 text-text-light"
            >
              <img
                src="/logo.png"
                width={225}
                height={225}
                alt="JP"
                className="h-7 w-7 object-contain logo-mark"
              />
              <span className="font-sans text-[15px] font-medium">
                {personalInfo.name}
              </span>
            </Link>
            <p className="text-sm text-text-secondary max-w-sm leading-relaxed">
              Independent mobile photography archive from Gujarat.
            </p>
            <div className="flex items-center gap-2 pt-1">
              <motion.a
                href={personalInfo.socialLinks.instagram}
                target="_blank"
                rel="noopener noreferrer"
                whileHover={reducedMotion ? undefined : { y: -2 }}
                whileTap={reducedMotion ? undefined : { scale: 0.94 }}
                transition={reducedMotion ? { duration: 0 } : SPRING_ICON}
                className="w-9 h-9 ui-control bg-bg-secondary text-text-secondary hover:text-text-light hover:bg-bg-raised transition-colors duration-200 flex items-center justify-center"
                aria-label="Instagram"
              >
                <InstagramIcon size={16} />
              </motion.a>
              <motion.a
                href={personalInfo.socialLinks.youtube}
                target="_blank"
                rel="noopener noreferrer"
                whileHover={reducedMotion ? undefined : { y: -2 }}
                whileTap={reducedMotion ? undefined : { scale: 0.94 }}
                transition={reducedMotion ? { duration: 0 } : SPRING_ICON}
                className="w-9 h-9 ui-control bg-bg-secondary text-text-secondary hover:text-text-light hover:bg-bg-raised transition-colors duration-200 flex items-center justify-center"
                aria-label="YouTube"
              >
                <YoutubeIcon size={16} />
              </motion.a>
            </div>
          </div>

          {/* Navigation */}
          <div className="md:col-span-3">
            <h3 className="font-sans text-xs font-medium text-text-muted mb-4">
              Explore
            </h3>
            <ul className="space-y-3 text-sm text-text-secondary">
              <li>
                <Link
                  href="/gallery"
                  className="group inline-flex items-center gap-2 hover:text-text-light transition-colors duration-200"
                >
                  <Images
                    size={14}
                    strokeWidth={1.5}
                    className="transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:-translate-y-0.5"
                  />
                  <span>Gallery</span>
                </Link>
              </li>
              <li>
                <Link
                  href="/videos"
                  className="group inline-flex items-center gap-2 hover:text-text-light transition-colors duration-200"
                >
                  <Film
                    size={14}
                    strokeWidth={1.5}
                    className="transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:-translate-y-0.5"
                  />
                  <span>Videos</span>
                </Link>
              </li>
              <li>
                <Link
                  href="/about"
                  className="group inline-flex items-center gap-2 hover:text-text-light transition-colors duration-200"
                >
                  <User
                    size={14}
                    strokeWidth={1.5}
                    className="transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:-translate-y-0.5"
                  />
                  <span>About</span>
                </Link>
              </li>
            </ul>
          </div>

          {/* Location */}
          <div className="md:col-span-3">
            <h3 className="font-sans text-xs font-medium text-text-muted mb-4">
              Based in
            </h3>
            <p className="inline-flex items-center gap-2 text-sm text-text-secondary">
              <MapPin size={14} strokeWidth={1.5} className="shrink-0" />
              <span>{personalInfo.socialLinks.location}</span>
            </p>
          </div>
        </div>
      </div>

      <FullBleedRule />

      <div className="max-w-7xl mx-auto px-6 md:px-12 py-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-text-muted">
        <span>
          © {new Date().getFullYear()} {personalInfo.name}
        </span>
        <button
          onClick={() => smoothScrollTo(0)}
          className="group inline-flex items-center gap-2 text-text-secondary hover:text-text-light transition-colors duration-200"
        >
          <span>Back to top</span>
          <ArrowUp
            size={14}
            strokeWidth={1.5}
            className="transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:-translate-y-0.5"
          />
        </button>
      </div>
    </footer>
  );
}
