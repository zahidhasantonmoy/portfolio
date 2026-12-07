"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useTheme } from "next-themes";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import toast from "react-hot-toast";
import {
  ArrowUpRightIcon,
  DocumentTextIcon,
  MagnifyingGlassIcon,
  ClipboardDocumentIcon,
  CheckIcon,
  SunIcon,
  MoonIcon,
  HomeIcon,
  BriefcaseIcon,
  WrenchScrewdriverIcon,
  BookOpenIcon,
  CalendarDaysIcon,
  LinkIcon,
  EnvelopeIcon,
  LanguageIcon,
} from "@heroicons/react/24/outline";
import { FaGithub, FaLinkedin, FaTwitter } from "react-icons/fa";
import { useAudio } from "@/hooks/useAudio";

interface PrimaryRoute {
  index: string;
  label: string;
  subtitle: string;
  href: string;
  icon: React.ComponentType<{ className?: string }>;
}

const PRIMARY_ROUTES: PrimaryRoute[] = [
  {
    index: "01",
    label: "Home",
    subtitle: "Overview, 8s reels & interactive builds",
    href: "/",
    icon: HomeIcon,
  },
  {
    index: "02",
    label: "Work & Case Studies",
    subtitle: "Architecture deep-dives & trade-offs",
    href: "/work",
    icon: BriefcaseIcon,
  },
  {
    index: "03",
    label: "Services",
    subtitle: "Full-Stack MVPs, AI Agents & consulting",
    href: "/services",
    icon: WrenchScrewdriverIcon,
  },
  {
    index: "04",
    label: "Tech Blog",
    subtitle: "MERN, Next.js, PostgreSQL & ML guides",
    href: "/blog",
    icon: BookOpenIcon,
  },
  {
    index: "05",
    label: "বাংলা ব্লগ",
    subtitle: "বাংলায় প্রোগ্রামিং ও এআই নোটস",
    href: "/bn/blog",
    icon: LanguageIcon,
  },
  {
    index: "06",
    label: "Dev Journal",
    subtitle: "Daily logs, debugging & breakthroughs",
    href: "/journal",
    icon: CalendarDaysIcon,
  },
  {
    index: "07",
    label: "Social Hub",
    subtitle: "All verified profiles & direct links",
    href: "/links",
    icon: LinkIcon,
  },
  {
    index: "08",
    label: "Newsletter",
    subtitle: "Curated engineering dispatches",
    href: "/newsletter",
    icon: EnvelopeIcon,
  },
];

const HOME_CHAPTERS = [
  { id: "home", num: "00", label: "Hero" },
  { id: "about", num: "01", label: "About" },
  { id: "projects", num: "02", label: "Projects" },
  { id: "skills", num: "03", label: "Stack" },
  { id: "github", num: "04", label: "GitHub" },
  { id: "achievements", num: "05", label: "Honors" },
  { id: "timeline", num: "06", label: "Journey" },
  { id: "contact", num: "08", label: "Contact" },
];

const SILK_EASE = [0.22, 1, 0.36, 1] as const;

/** Morphing 2-bar-to-X animated icon using GPU CSS transforms (zero SVG attribute errors) */
function MorphMenuIcon({ isOpen }: { isOpen: boolean }) {
  return (
    <span
      className="relative w-5 h-5 inline-flex items-center justify-center"
      aria-hidden="true"
    >
      <motion.span
        className="absolute block h-[2px] w-4 rounded-full bg-current"
        animate={isOpen ? { y: 0, rotate: 45 } : { y: -3.5, rotate: 0 }}
        transition={{ type: "spring", stiffness: 360, damping: 26 }}
      />
      <motion.span
        className="absolute block h-[2px] rounded-full bg-current"
        animate={
          isOpen
            ? { y: 0, rotate: -45, width: 16 }
            : { y: 3.5, rotate: 0, width: 12 }
        }
        transition={{ type: "spring", stiffness: 360, damping: 26 }}
        style={{ right: 2 }}
      />
    </span>
  );
}

/** Spring-animated Ocean Theme Icon */
function MotionThemeButton({ inverted = false }: { inverted?: boolean }) {
  const [mounted, setMounted] = useState(false);
  const { resolvedTheme, setTheme } = useTheme();
  const prefersReduced = useReducedMotion();

  useEffect(() => setMounted(true), []);

  if (!mounted) {
    return <span className="w-10 h-10 rounded-full block" aria-hidden="true" />;
  }

  const isDark = resolvedTheme === "dark";

  return (
    <motion.button
      type="button"
      whileHover={prefersReduced ? undefined : { scale: 1.06 }}
      whileTap={prefersReduced ? undefined : { scale: 0.92 }}
      onClick={() => setTheme(isDark ? "light" : "dark")}
      aria-label={isDark ? "Switch to Arctic Light Mode" : "Switch to Abyssal Dark Mode"}
      title={isDark ? "Switch to Light Mode" : "Switch to Dark Mode"}
      className={`w-10 h-10 rounded-full inline-flex items-center justify-center transition-colors focus-ring cursor-pointer ${
        inverted
          ? "bg-white/15 text-white hover:bg-[#00B4D8] hover:text-[#03045E]"
          : "bg-white/15 text-white hover:bg-[#00B4D8] hover:text-[#03045E] dark:bg-[#03045E]/70 dark:text-[#90E0EF] dark:hover:bg-[#00B4D8] dark:hover:text-[#020520]"
      }`}
    >
      <AnimatePresence mode="wait" initial={false}>
        {isDark ? (
          <motion.span
            key="sun"
            initial={prefersReduced ? false : { rotate: -90, scale: 0.5, opacity: 0 }}
            animate={{ rotate: 0, scale: 1, opacity: 1 }}
            exit={prefersReduced ? undefined : { rotate: 90, scale: 0.5, opacity: 0 }}
            transition={{ duration: 0.2, ease: SILK_EASE }}
          >
            <SunIcon className="w-4 h-4" aria-hidden="true" />
          </motion.span>
        ) : (
          <motion.span
            key="moon"
            initial={prefersReduced ? false : { rotate: 90, scale: 0.5, opacity: 0 }}
            animate={{ rotate: 0, scale: 1, opacity: 1 }}
            exit={prefersReduced ? undefined : { rotate: -90, scale: 0.5, opacity: 0 }}
            transition={{ duration: 0.2, ease: SILK_EASE }}
          >
            <MoonIcon className="w-4 h-4" aria-hidden="true" />
          </motion.span>
        )}
      </AnimatePresence>
    </motion.button>
  );
}

export default function Navbar() {
  const pathname = usePathname();
  const router = useRouter();
  const prefersReduced = useReducedMotion();
  const { playClick, playHover } = useAudio();

  const [menuOpen, setMenuOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [activeChapterId, setActiveChapterId] = useState("home");
  const [hoveredChapterId, setHoveredChapterId] = useState<string | null>(null);
  const [emailCopied, setEmailCopied] = useState(false);

  const searchInputRef = useRef<HTMLInputElement | null>(null);
  const menuTriggerRef = useRef<HTMLButtonElement | null>(null);

  // Lock body scroll & manage keyboard shortcuts (Cmd/Ctrl+K, Escape)
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setMenuOpen((prev) => !prev);
      } else if (e.key === "Escape" && menuOpen) {
        e.preventDefault();
        setMenuOpen(false);
        menuTriggerRef.current?.focus();
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [menuOpen]);

  useEffect(() => {
    if (menuOpen) {
      document.body.style.overflow = "hidden";
      setSearchQuery("");
      if (typeof window !== "undefined" && window.matchMedia("(min-width: 1024px)").matches) {
        window.setTimeout(() => {
          searchInputRef.current?.focus({ preventScroll: true });
        }, 220);
      }
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  // Close curtain on route navigation
  useEffect(() => {
    setMenuOpen(false);
  }, [pathname]);

  // Track active chapter on homepage for the Right-Edge Architectural Spine
  useEffect(() => {
    if (pathname !== "/") return;

    const elements = HOME_CHAPTERS.map((ch) => document.getElementById(ch.id)).filter(
      Boolean
    ) as HTMLElement[];
    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible.length > 0) {
          setActiveChapterId(visible[0].target.id);
        }
      },
      { rootMargin: "-25% 0px -55% 0px", threshold: [0.05, 0.25, 0.5] }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [pathname]);

  const filteredRoutes = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return PRIMARY_ROUTES;
    return PRIMARY_ROUTES.filter(
      (r) =>
        r.label.toLowerCase().includes(q) ||
        r.subtitle.toLowerCase().includes(q) ||
        r.href.toLowerCase().includes(q)
    );
  }, [searchQuery]);

  const jumpToSection = (sectionId: string) => {
    playClick();
    setMenuOpen(false);
    if (pathname === "/") {
      if (sectionId === "home") {
        window.scrollTo({ top: 0, behavior: "smooth" });
      } else {
        document.getElementById(sectionId)?.scrollIntoView({ behavior: "smooth" });
        window.history.pushState(null, "", `#${sectionId}`);
      }
      return;
    }
    router.push(sectionId === "home" ? "/" : `/#${sectionId}`);
  };

  const openResumeDrawer = () => {
    playClick();
    setMenuOpen(false);
    window.dispatchEvent(new CustomEvent("open-resume-drawer"));
  };

  const copyEmail = () => {
    navigator.clipboard
      ?.writeText("zahidhasantonmoy.dev@gmail.com")
      .then(() => {
        setEmailCopied(true);
        toast.success("Email copied to clipboard");
        window.setTimeout(() => setEmailCopied(false), 2000);
      })
      .catch(() => toast.error("Could not copy email"));
  };

  const isRouteActive = (href: string) => {
    if (href === "/") return pathname === "/";
    return pathname === href || pathname?.startsWith(`${href}/`);
  };

  const activeChapter =
    HOME_CHAPTERS.find((c) => c.id === activeChapterId) || HOME_CHAPTERS[0];

  return (
    <>
      {/* ═══════════════════════════════════════════════════════════════════
          1. ARCHITECTURAL CORNER ANCHORS (Zero Full-Width Header Bar!)
             High-contrast #03045E capsule in Light Mode & #07103B/#00B4D8 in Dark
          ═══════════════════════════════════════════════════════════════════ */}
      <header className="fixed top-4 sm:top-5 inset-x-0 z-50 px-4 sm:px-6 lg:px-8 pointer-events-none">
        <div className="max-w-7xl mx-auto flex items-center justify-between gap-3">
          {/* LEFT CORNER — Minimal Sculptural Brand Crest */}
          <motion.div
            whileHover={prefersReduced ? undefined : { y: -1 }}
            className="pointer-events-auto"
          >
            <Link
              href="/"
              onClick={(e) => {
                playClick();
                if (pathname === "/") {
                  e.preventDefault();
                  setMenuOpen(false);
                  window.scrollTo({ top: 0, behavior: "smooth" });
                }
              }}
              onMouseEnter={() => playHover()}
              className={`group inline-flex items-center gap-2.5 pl-1.5 pr-3.5 py-1.5 rounded-full backdrop-blur-xl border shadow-ocean-sm transition-colors focus-ring ${
                menuOpen
                  ? "bg-white/10 border-[#90E0EF]/35 hover:border-[#00B4D8]"
                  : "bg-[var(--bg-surface)]/92 dark:bg-[#07103B]/92 border-[var(--border-strong)] hover:border-[var(--accent-primary)]"
              }`}
            >
              <span className="relative w-9 h-9 rounded-full bg-gradient-to-br from-[#03045E] via-[#0077B6] to-[#00B4D8] text-white font-display font-extrabold text-xs flex items-center justify-center shadow-sm group-hover:scale-105 transition-transform">
                ZT
                <span
                  className={`absolute -bottom-0.5 -right-0.5 w-2.5 h-2.5 rounded-full bg-[#00B4D8] ring-2 ocean-pulse-beat ${
                    menuOpen ? "ring-[#03045E]" : "ring-[var(--bg-surface)]"
                  }`}
                />
              </span>
              <span className="flex flex-col leading-none">
                <span
                  className={`font-display font-bold text-sm tracking-tight transition-colors ${
                    menuOpen ? "text-white" : "text-[var(--text-primary)]"
                  }`}
                >
                  Zahid Hasan
                </span>
                <span
                  className={`font-mono text-[10px] uppercase tracking-[0.15em] mt-0.5 transition-colors ${
                    menuOpen ? "text-[#90E0EF]" : "text-[var(--accent-primary)]"
                  }`}
                >
                  {pathname === "/" ? `${activeChapter.num} · ${activeChapter.label}` : "Portfolio"}
                </span>
              </span>
            </Link>
          </motion.div>

          {/* RIGHT CORNER — High-Contrast Ocean Command Capsule (Guaranteed Zero Conflict!) */}
          <div className="pointer-events-auto inline-flex items-center gap-1.5 p-1.5 rounded-full bg-[#03045E] dark:bg-[#07103B]/95 border border-[#0077B6]/60 dark:border-[#00B4D8]/45 shadow-ocean-md">
            {/* Desktop Quick Resume Pill */}
            <motion.button
              type="button"
              whileHover={prefersReduced ? undefined : { scale: 1.03 }}
              whileTap={prefersReduced ? undefined : { scale: 0.96 }}
              onClick={openResumeDrawer}
              className="hidden sm:inline-flex items-center gap-1.5 h-10 px-4 rounded-full text-xs font-bold bg-[#00B4D8] text-[#03045E] hover:bg-[#CAF0F8] transition-colors focus-ring cursor-pointer"
            >
              <DocumentTextIcon className="w-4 h-4" aria-hidden="true" />
              <span>Resume</span>
            </motion.button>

            {/* Animated Theme Flip Button */}
            <MotionThemeButton />

            {/* Kinetic Morphing Menu Trigger */}
            <motion.button
              ref={menuTriggerRef}
              type="button"
              whileTap={prefersReduced ? undefined : { scale: 0.94 }}
              onClick={() => {
                playClick();
                setMenuOpen((prev) => !prev);
              }}
              aria-expanded={menuOpen}
              aria-controls="ocean-curtain-nav"
              aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
              className={`inline-flex items-center gap-2.5 h-10 pl-3.5 pr-3 rounded-full text-xs sm:text-sm font-bold transition-colors focus-ring cursor-pointer ${
                menuOpen
                  ? "bg-[#CAF0F8] text-[#03045E]"
                  : "bg-[#0077B6] text-white hover:bg-[#00B4D8] hover:text-[#03045E]"
              }`}
            >
              <span className="font-display tracking-wide">
                {menuOpen ? "Close" : "Menu"}
              </span>
              <MorphMenuIcon isOpen={menuOpen} />
            </motion.button>
          </div>
        </div>
      </header>

      {/* ═══════════════════════════════════════════════════════════════════
          2. RIGHT-EDGE ARCHITECTURAL CHAPTER SPINE (Wide Desktop 1440px+ on Homepage)
             Zero overlap with Hero/Content; spring layoutId active tracker
          ═══════════════════════════════════════════════════════════════════ */}
      {pathname === "/" && !menuOpen && (
        <aside
          aria-label="Section index"
          className="hidden min-[1440px]:flex fixed right-5 top-1/2 -translate-y-1/2 z-40 flex-col items-center gap-1.5 p-2 rounded-full ocean-spine-glass"
        >
          {HOME_CHAPTERS.map((ch) => {
            const isActive = activeChapterId === ch.id;
            const isHovered = hoveredChapterId === ch.id;
            return (
              <div key={ch.id} className="relative flex items-center">
                {/* Floating Label Tooltip on Hover */}
                <AnimatePresence>
                  {isHovered && (
                    <motion.span
                      initial={prefersReduced ? false : { opacity: 0, x: 8, scale: 0.95 }}
                      animate={{ opacity: 1, x: 0, scale: 1 }}
                      exit={prefersReduced ? undefined : { opacity: 0, x: 6, scale: 0.95 }}
                      transition={{ duration: 0.16, ease: SILK_EASE }}
                      className="absolute right-10 whitespace-nowrap px-3 py-1 rounded-full bg-[#03045E] text-[#CAF0F8] dark:bg-[#00B4D8] dark:text-[#020520] font-mono text-[11px] font-semibold shadow-ocean-sm pointer-events-none"
                    >
                      {ch.num} · {ch.label}
                    </motion.span>
                  )}
                </AnimatePresence>

                <button
                  type="button"
                  onClick={() => jumpToSection(ch.id)}
                  onMouseEnter={() => {
                    setHoveredChapterId(ch.id);
                    playHover();
                  }}
                  onMouseLeave={() => setHoveredChapterId(null)}
                  aria-label={`Jump to ${ch.label}`}
                  className="relative w-7 h-7 rounded-full flex items-center justify-center focus-ring cursor-pointer"
                >
                  {isActive && (
                    <motion.span
                      layoutId="oceanSpineActive"
                      transition={{ type: "spring", stiffness: 380, damping: 30 }}
                      className="absolute inset-0 rounded-full bg-[#0077B6] dark:bg-[#00B4D8] shadow-sm"
                    />
                  )}
                  <span
                    className={`relative z-10 w-2 h-2 rounded-full transition-colors ${
                      isActive
                        ? "bg-white dark:bg-[#020520]"
                        : "bg-[#03045E]/35 dark:bg-[#90E0EF]/45 hover:bg-[#0077B6] dark:hover:bg-[#00B4D8]"
                    }`}
                  />
                </button>
              </div>
            );
          })}
        </aside>
      )}

      {/* ═══════════════════════════════════════════════════════════════════
          3. CINEMATIC FULL-VIEWPORT SPLIT OCEAN CURTAIN DRAWER
             Deep Midnight Navy (#03045E) Canvas · Guaranteed Zero Conflict
          ═══════════════════════════════════════════════════════════════════ */}
      <AnimatePresence>
        {menuOpen && (
          <motion.nav
            id="ocean-curtain-nav"
            aria-label="Main navigation"
            role="dialog"
            aria-modal="true"
            initial={
              prefersReduced
                ? { opacity: 0 }
                : { clipPath: "inset(0% 0% 100% 0%)", opacity: 0.96 }
            }
            animate={
              prefersReduced
                ? { opacity: 1 }
                : { clipPath: "inset(0% 0% 0% 0%)", opacity: 1 }
            }
            exit={
              prefersReduced
                ? { opacity: 0 }
                : { clipPath: "inset(0% 0% 100% 0%)", opacity: 0.96 }
            }
            transition={{ duration: prefersReduced ? 0.15 : 0.45, ease: SILK_EASE }}
            className="fixed inset-0 z-[45] bg-gradient-to-br from-[#020520] via-[#03045E] to-[#005082] text-white overflow-y-auto overflow-x-hidden"
          >
            {/* Clipped Decorative Ocean Bathymetry Backdrop (Zero Horizontal Overflow) */}
            <div className="fixed inset-0 overflow-hidden pointer-events-none" aria-hidden="true">
              <div
                className="absolute inset-0 opacity-20"
                style={{
                  backgroundImage:
                    "radial-gradient(rgba(144, 224, 239, 0.35) 1px, transparent 1px)",
                  backgroundSize: "30px 30px",
                }}
              />
              <div
                className="absolute -bottom-32 -right-24 w-[520px] h-[520px] rounded-full blur-[120px] opacity-25"
                style={{ background: "radial-gradient(circle, #00B4D8 0%, transparent 70%)" }}
              />
            </div>

            {/* Sticky Top Fade Scrim so scrolled content never collides with corner pills */}
            <div
              className="fixed top-0 inset-x-0 h-20 sm:h-24 bg-gradient-to-b from-[#020520] via-[#020520]/85 to-transparent pointer-events-none z-20"
              aria-hidden="true"
            />

            <div className="relative z-10 max-w-7xl mx-auto px-5 sm:px-8 pt-20 sm:pt-24 pb-8 min-h-screen flex flex-col justify-between">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
                {/* LEFT 7 COLUMNS — Staggered Kinetic Display Routes */}
                <div className="lg:col-span-7 space-y-1">
                  <div className="flex items-center justify-between gap-4 pb-3 mb-1 border-b border-[#90E0EF]/20">
                    <span className="font-mono text-xs uppercase tracking-[0.22em] text-[#90E0EF]">
                      Site Navigation · Directory
                    </span>
                    <span className="font-mono text-xs text-[#CAF0F8]/70 hidden sm:inline">
                      Press ESC to close
                    </span>
                  </div>

                  {filteredRoutes.length === 0 ? (
                    <p className="py-8 text-sm text-[#CAF0F8]/75">
                      No route matched &ldquo;{searchQuery}&rdquo;. Try &ldquo;Work&rdquo;, &ldquo;Blog&rdquo;, or &ldquo;Services&rdquo;.
                    </p>
                  ) : (
                    <ul className="divide-y divide-[#90E0EF]/15">
                      {filteredRoutes.map((route, i) => {
                        const active = isRouteActive(route.href);
                        const Icon = route.icon;
                        return (
                          <motion.li
                            key={route.href}
                            initial={prefersReduced ? false : { opacity: 0, y: 18 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{
                              delay: prefersReduced ? 0 : 0.08 + i * 0.04,
                              duration: 0.35,
                              ease: SILK_EASE,
                            }}
                          >
                            <Link
                              href={route.href}
                              onClick={() => {
                                playClick();
                                setMenuOpen(false);
                              }}
                              onMouseEnter={() => playHover()}
                              className="group flex items-center justify-between gap-4 py-2.5 sm:py-3 focus-ring rounded-xl"
                            >
                              <div className="flex items-center gap-3.5 min-w-0">
                                <span
                                  className={`font-mono text-xs font-bold px-2.5 py-1 rounded-lg transition-colors ${
                                    active
                                      ? "bg-[#00B4D8] text-[#03045E]"
                                      : "bg-white/10 text-[#90E0EF] group-hover:bg-[#00B4D8] group-hover:text-[#03045E]"
                                  }`}
                                >
                                  {route.index}
                                </span>

                                <div className="min-w-0 transition-transform duration-200 group-hover:translate-x-2">
                                  <span
                                    className={`font-display text-xl sm:text-2xl lg:text-[1.75rem] font-extrabold tracking-tight block leading-tight transition-colors ${
                                      active
                                        ? "text-[#90E0EF]"
                                        : "text-white group-hover:text-[#CAF0F8]"
                                    }`}
                                  >
                                    {route.label}
                                  </span>
                                  <span className="text-xs sm:text-sm text-[#CAF0F8]/70 block mt-0.5 truncate">
                                    {route.subtitle}
                                  </span>
                                </div>
                              </div>

                              <span className="w-9 h-9 sm:w-10 sm:h-10 rounded-full border border-[#90E0EF]/25 bg-white/5 text-[#CAF0F8] group-hover:bg-[#00B4D8] group-hover:text-[#03045E] group-hover:border-[#00B4D8] flex items-center justify-center flex-shrink-0 transition-all duration-200 group-hover:rotate-12">
                                <Icon className="w-4 h-4 sm:w-5 sm:h-5" aria-hidden="true" />
                              </span>
                            </Link>
                          </motion.li>
                        );
                      })}
                    </ul>
                  )}
                </div>

                {/* RIGHT 5 COLUMNS — Quick Search, Homepage Sections & Hire Card */}
                <motion.div
                  initial={prefersReduced ? false : { opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: prefersReduced ? 0 : 0.16, duration: 0.4, ease: SILK_EASE }}
                  className="lg:col-span-5 space-y-5"
                >
                  {/* Integrated Command Filter */}
                  <div className="rounded-2xl bg-white/[0.07] border border-[#90E0EF]/25 p-2 flex items-center gap-2.5 focus-within:border-[#00B4D8]">
                    <MagnifyingGlassIcon
                      className="w-5 h-5 text-[#90E0EF] ml-2 flex-shrink-0"
                      aria-hidden="true"
                    />
                    <input
                      ref={searchInputRef}
                      id="ocean-nav-filter"
                      name="navFilter"
                      type="text"
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      placeholder="Filter routes (Work, Blog, বাংলা...)"
                      aria-label="Filter navigation routes"
                      className="flex-1 bg-transparent py-2 pr-2 text-sm text-white placeholder:text-[#CAF0F8]/55 focus:outline-none"
                    />
                    <span className="font-mono text-[10px] px-2 py-1 rounded-lg bg-white/10 text-[#90E0EF] mr-1">
                      ⌘K
                    </span>
                  </div>

                  {/* Quick Jump Homepage Sections */}
                  <div className="rounded-3xl bg-white/[0.06] border border-[#90E0EF]/20 p-5 space-y-3">
                    <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#90E0EF] font-semibold">
                      Homepage Chapters
                    </p>
                    <div className="flex flex-wrap gap-2">
                      {HOME_CHAPTERS.map((ch) => (
                        <button
                          key={ch.id}
                          type="button"
                          onClick={() => jumpToSection(ch.id)}
                          className={`px-3 py-1.5 rounded-xl text-xs font-semibold transition-all cursor-pointer ${
                            pathname === "/" && activeChapterId === ch.id
                              ? "bg-[#00B4D8] text-[#03045E]"
                              : "bg-white/10 text-[#CAF0F8] hover:bg-[#0077B6] hover:text-white border border-[#90E0EF]/20"
                          }`}
                        >
                          <span className="font-mono opacity-75 mr-1.5">{ch.num}</span>
                          {ch.label}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Direct Portrait & Hire Card */}
                  <div className="rounded-3xl bg-[#0077B6]/25 border border-[#90E0EF]/30 p-6 space-y-5">
                    <div className="flex items-center gap-3.5">
                      <div className="w-14 h-14 rounded-2xl overflow-hidden border-2 border-[#00B4D8] flex-shrink-0 bg-[#03045E]">
                        <img
                          src="/images/optimized/portrait-suit.webp"
                          alt="Zahid Hasan Tonmoy"
                          width={112}
                          height={112}
                          className="w-full h-full object-cover object-top"
                        />
                      </div>
                      <div className="min-w-0">
                        <p className="font-display font-bold text-base text-white truncate">
                          Zahid Hasan Tonmoy
                        </p>
                        <p className="text-xs text-[#90E0EF] truncate">
                          AI Engineer &amp; Full-Stack Developer
                        </p>
                        <p className="inline-flex items-center gap-1.5 text-[11px] font-mono text-[#CAF0F8] mt-1">
                          <span className="w-2 h-2 rounded-full bg-[#00B4D8] ocean-pulse-beat" />
                          Available · Dhaka / Remote
                        </p>
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                      <button
                        type="button"
                        onClick={openResumeDrawer}
                        className="inline-flex items-center justify-center gap-2 min-h-[44px] px-4 py-2.5 rounded-xl bg-[#00B4D8] text-[#03045E] hover:bg-[#CAF0F8] font-bold text-xs sm:text-sm transition-colors cursor-pointer"
                      >
                        <DocumentTextIcon className="w-4 h-4" aria-hidden="true" />
                        <span>Request Resume</span>
                      </button>

                      <button
                        type="button"
                        onClick={copyEmail}
                        className="inline-flex items-center justify-center gap-2 min-h-[44px] px-4 py-2.5 rounded-xl bg-white/10 text-white hover:bg-white/20 border border-[#90E0EF]/30 font-semibold text-xs sm:text-sm transition-colors cursor-pointer"
                      >
                        {emailCopied ? (
                          <>
                            <CheckIcon className="w-4 h-4 text-[#00B4D8]" aria-hidden="true" />
                            <span>Copied Email</span>
                          </>
                        ) : (
                          <>
                            <ClipboardDocumentIcon className="w-4 h-4" aria-hidden="true" />
                            <span>Copy Email</span>
                          </>
                        )}
                      </button>
                    </div>
                  </div>
                </motion.div>
              </div>

              {/* Curtain Bottom Social Strip */}
              <div className="mt-6 pt-5 border-t border-[#90E0EF]/20 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-[#CAF0F8]/75">
                <p className="font-mono text-center sm:text-left">
                  zahidhasantonmoy.dev@gmail.com · Mirpur, Dhaka
                </p>
                <div className="flex flex-wrap items-center justify-center gap-2">
                  {[
                    { href: "https://github.com/zahidhasantonmoy", label: "GitHub", icon: FaGithub },
                    {
                      href: "https://www.linkedin.com/in/zahidhasantonmoy/",
                      label: "LinkedIn",
                      icon: FaLinkedin,
                    },
                    { href: "https://x.com/zahidhasan_bd", label: "X / Twitter", icon: FaTwitter },
                  ].map(({ href, label, icon: Icon }) => (
                    <a
                      key={href}
                      href={href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white/10 hover:bg-[#00B4D8] hover:text-[#03045E] text-[#CAF0F8] font-semibold whitespace-nowrap transition-colors"
                    >
                      <Icon size={13} aria-hidden="true" />
                      <span>{label}</span>
                      <ArrowUpRightIcon className="w-3 h-3" aria-hidden="true" />
                    </a>
                  ))}
                </div>
              </div>
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </>
  );
}
