"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import {
  Menu,
  X,
  Sun,
  Moon,
  Home as HomeIcon,
  Images,
  Film,
  User,
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import {
  EASE_OUT_EXPO,
  SPRING_TAB,
  SPRING_ICON,
  usePrefersReducedMotion,
} from "@/lib/motion";

interface NavLink {
  label: string;
  href: string;
  icon: typeof HomeIcon;
}

const navLinks: NavLink[] = [
  { label: "Home", href: "/", icon: HomeIcon },
  { label: "Gallery", href: "/gallery", icon: Images },
  { label: "Videos", href: "/videos", icon: Film },
  { label: "About", href: "/about", icon: User },
];

export default function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [hoveredHref, setHoveredHref] = useState<string | null>(null);
  const [theme, setTheme] = useState<"dark" | "light">("dark");
  const pathname = usePathname();
  const router = useRouter();
  const reducedMotion = usePrefersReducedMotion();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    const saved = window.localStorage.getItem("theme");
    if (saved === "light") {
      document.documentElement.classList.add("light-mode");
      setTheme("light");
    } else if (saved === "dark") {
      document.documentElement.classList.remove("light-mode");
      setTheme("dark");
    } else if (document.documentElement.classList.contains("light-mode")) {
      setTheme("light");
    }
  }, []);

  useEffect(() => {
    setMobileMenuOpen(false);
  }, [pathname]);

  const handleLinkClick = (
    e: React.MouseEvent<HTMLAnchorElement>,
    link: NavLink
  ) => {
    e.preventDefault();
    setMobileMenuOpen(false);
    router.push(link.href);
  };

  const isLinkActive = (link: NavLink) => {
    return link.href === "/"
      ? pathname === "/"
      : pathname.startsWith(link.href);
  };

  const applyTheme = (nextTheme: "dark" | "light") => {
    if (nextTheme === "light") {
      document.documentElement.classList.add("light-mode");
    } else {
      document.documentElement.classList.remove("light-mode");
    }
    window.localStorage.setItem("theme", nextTheme);
    setTheme(nextTheme);
  };

  // Concentric water-ripple theme toggle wave effect (instant swap when reduced motion is enabled)
  const toggleThemeWithRipple = (e: React.MouseEvent<HTMLButtonElement>) => {
    const nextTheme = theme === "dark" ? "light" : "dark";

    if (reducedMotion) {
      applyTheme(nextTheme);
      return;
    }

    const x = e.clientX;
    const y = e.clientY;

    const container = document.createElement("div");
    container.style.position = "fixed";
    container.style.top = "0";
    container.style.left = "0";
    container.style.width = "100vw";
    container.style.height = "100vh";
    container.style.pointerEvents = "none";
    container.style.zIndex = "99999";
    container.style.overflow = "hidden";
    document.body.appendChild(container);

    const targetBg = nextTheme === "light" ? "#f7f4ee" : "#161513";
    const maxRadius =
      Math.max(x, window.innerWidth - x) +
      Math.max(y, window.innerHeight - y) +
      200;

    const circle = document.createElement("div");
    circle.style.position = "absolute";
    circle.style.left = `${x}px`;
    circle.style.top = `${y}px`;
    circle.style.width = "10px";
    circle.style.height = "10px";
    circle.style.borderRadius = "50%";
    circle.style.transform = "translate(-50%, -50%) scale(0)";
    circle.style.transition = "transform 0.85s cubic-bezier(0.16, 1, 0.3, 1)";
    circle.style.pointerEvents = "none";
    circle.style.backgroundColor = targetBg;
    circle.style.opacity = "1";

    container.appendChild(circle);

    setTimeout(() => {
      const scaleVal = maxRadius / 5;
      circle.style.transform = `translate(-50%, -50%) scale(${scaleVal})`;
    }, 30);

    setTimeout(() => {
      applyTheme(nextTheme);
    }, 380);

    setTimeout(() => {
      container.style.transition = "opacity 0.3s cubic-bezier(0.22, 1, 0.36, 1)";
      container.style.opacity = "0";
      setTimeout(() => {
        if (container.parentNode) {
          document.body.removeChild(container);
        }
      }, 300);
    }, 560);
  };

  const overDarkHero = pathname === "/" && !isScrolled && !mobileMenuOpen;
  const iconTransition = reducedMotion ? { duration: 0 } : SPRING_ICON;
  const tabTransition = reducedMotion ? { duration: 0 } : SPRING_TAB;
  const instantZero = { duration: 0 };

  return (
    <>
      <header
        className={`fixed z-[999] left-1/2 -translate-x-1/2 flex items-center justify-between transition-[width,max-width,top,padding,background-color,border-color,border-radius,box-shadow] duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] ${
          isScrolled
            ? "w-[92%] max-w-3xl top-4 py-2 px-5 rounded-full border border-border-strong header-surface"
            : "w-full max-w-full top-0 py-5 px-6 md:px-12 rounded-none border border-transparent bg-transparent"
        }`}
        style={isScrolled ? { boxShadow: "var(--shadow-soft)" } : undefined}
      >
        <div className="w-full flex items-center justify-between">
          {/* Logo */}
          <Link
            href="/"
            className="group inline-flex items-center gap-2.5"
            aria-label="Jignesh Prajapati Home"
          >
            <motion.img
              src="/logo.png"
              width={225}
              height={225}
              alt="JP Logo"
              whileHover={reducedMotion ? undefined : { rotate: -6, scale: 1.06 }}
              whileTap={reducedMotion ? undefined : { scale: 0.94 }}
              transition={iconTransition}
              className={`h-8 w-8 object-contain ${
                overDarkHero ? "invert" : "logo-mark"
              }`}
            />
          </Link>

          {/* Desktop Navigation */}
          <nav
            className="hidden md:flex items-center gap-1"
            onMouseLeave={() => setHoveredHref(null)}
            aria-label="Main navigation"
          >
            {navLinks.map((link) => {
              const active = isLinkActive(link);
              const hovered = hoveredHref === link.href;
              const Icon = link.icon;
              return (
                <a
                  key={link.label}
                  href={link.href}
                  onClick={(e) => handleLinkClick(e, link)}
                  onMouseEnter={() => setHoveredHref(link.href)}
                  className={`relative px-3.5 h-9 rounded-full text-xs tracking-wide inline-flex items-center gap-2 transition-colors duration-200 ${
                    overDarkHero
                      ? active
                        ? "text-white"
                        : "text-white/70 hover:text-white"
                      : active
                      ? "text-text-light"
                      : "text-text-secondary hover:text-text-light"
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId={reducedMotion ? undefined : "activeNavPill"}
                      transition={tabTransition}
                      className={`absolute inset-0 rounded-full ${
                        overDarkHero
                          ? "bg-white/15 border border-white/20"
                          : "bg-bg-raised border border-border-strong"
                      }`}
                    />
                  )}
                  <motion.span
                    className="relative z-10 inline-flex"
                    animate={
                      reducedMotion
                        ? { y: 0, scale: 1 }
                        : {
                            y: hovered ? -1.5 : 0,
                            scale: hovered || active ? 1.08 : 1,
                          }
                    }
                    transition={iconTransition}
                  >
                    <Icon size={14} strokeWidth={1.6} />
                  </motion.span>
                  <span className="relative z-10 font-medium">{link.label}</span>
                  {active && (
                    <motion.span
                      layoutId={reducedMotion ? undefined : "activeNavUnderline"}
                      transition={tabTransition}
                      className="absolute bottom-1 left-1/2 -translate-x-1/2 w-1 h-1 rounded-full bg-accent-gold"
                    />
                  )}
                </a>
              );
            })}
          </nav>

          {/* Desktop Theme Toggle */}
          <div className="hidden md:flex items-center">
            <motion.button
              type="button"
              onClick={toggleThemeWithRipple}
              whileHover={reducedMotion ? undefined : { scale: 1.06 }}
              whileTap={reducedMotion ? undefined : { scale: 0.92 }}
              transition={iconTransition}
              className={`w-9 h-9 rounded-full border flex items-center justify-center overflow-hidden transition-colors duration-200 ${
                overDarkHero
                  ? "text-white/85 border-white/25 hover:bg-white/10"
                  : "text-text-secondary hover:text-text-light border-border-strong hover:bg-bg-raised"
              }`}
              title={`Switch to ${theme === "dark" ? "light" : "dark"} mode`}
              aria-label={`Switch to ${theme === "dark" ? "light" : "dark"} mode`}
            >
              {reducedMotion ? (
                theme === "dark" ? (
                  <Sun size={15} strokeWidth={1.6} />
                ) : (
                  <Moon size={15} strokeWidth={1.6} />
                )
              ) : (
                <AnimatePresence mode="wait" initial={false}>
                  <motion.span
                    key={theme}
                    initial={{ rotate: -60, opacity: 0, scale: 0.7 }}
                    animate={{ rotate: 0, opacity: 1, scale: 1 }}
                    exit={{ rotate: 60, opacity: 0, scale: 0.7 }}
                    transition={{ duration: 0.28, ease: EASE_OUT_EXPO }}
                    className="inline-flex"
                  >
                    {theme === "dark" ? (
                      <Sun size={15} strokeWidth={1.6} />
                    ) : (
                      <Moon size={15} strokeWidth={1.6} />
                    )}
                  </motion.span>
                </AnimatePresence>
              )}
            </motion.button>
          </div>

          {/* Mobile Controls */}
          <div className="md:hidden flex items-center gap-2">
            <motion.button
              type="button"
              onClick={toggleThemeWithRipple}
              whileTap={reducedMotion ? undefined : { scale: 0.92 }}
              transition={iconTransition}
              className={`w-9 h-9 rounded-full border flex items-center justify-center transition-colors duration-200 ${
                overDarkHero
                  ? "text-white/85 border-white/25"
                  : "text-text-secondary border-border-strong"
              }`}
              aria-label={`Switch to ${theme === "dark" ? "light" : "dark"} mode`}
            >
              {theme === "dark" ? (
                <Sun size={15} strokeWidth={1.6} />
              ) : (
                <Moon size={15} strokeWidth={1.6} />
              )}
            </motion.button>

            <motion.button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              whileTap={reducedMotion ? undefined : { scale: 0.92 }}
              transition={iconTransition}
              className={`w-9 h-9 rounded-full border flex items-center justify-center transition-colors duration-200 ${
                overDarkHero
                  ? "text-white border-white/25"
                  : "text-text-light border-border-strong"
              }`}
              aria-label="Toggle navigation menu"
              aria-expanded={mobileMenuOpen}
            >
              {mobileMenuOpen ? (
                <X size={18} strokeWidth={1.6} />
              ) : (
                <Menu size={18} strokeWidth={1.6} />
              )}
            </motion.button>
          </div>
        </div>
      </header>

      {/* Mobile Drawer Menu */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={reducedMotion ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={reducedMotion ? { opacity: 1 } : { opacity: 0 }}
            transition={
              reducedMotion
                ? instantZero
                : { duration: 0.35, ease: EASE_OUT_EXPO }
            }
            className="fixed inset-0 z-[998] modal-surface backdrop-blur-lg flex flex-col justify-center items-center md:hidden"
          >
            <nav
              className="flex flex-col items-center gap-6"
              aria-label="Mobile navigation"
            >
              {navLinks.map((link, idx) => {
                const Icon = link.icon;
                const active = isLinkActive(link);
                return (
                  <motion.a
                    key={link.label}
                    href={link.href}
                    onClick={(e) => handleLinkClick(e, link)}
                    initial={reducedMotion ? false : { opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={reducedMotion ? { opacity: 1 } : { opacity: 0, y: 12 }}
                    transition={
                      reducedMotion
                        ? instantZero
                        : {
                            duration: 0.5,
                            delay: idx * 0.055,
                            ease: EASE_OUT_EXPO,
                          }
                    }
                    className={`inline-flex items-center gap-3 text-2xl font-serif py-2 transition-colors duration-200 ${
                      active
                        ? "text-accent-gold"
                        : "text-text-light hover:text-accent-gold"
                    }`}
                  >
                    <Icon size={20} strokeWidth={1.5} />
                    <span>{link.label}</span>
                  </motion.a>
                );
              })}
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
