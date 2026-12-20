"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useTheme } from "next-themes";
import {
  AnimatePresence,
  motion,
  useMotionValueEvent,
  useReducedMotion,
  useScroll,
  useSpring,
} from "framer-motion";
import toast from "react-hot-toast";
import {
  MagnifyingGlassIcon,
  SunIcon,
  MoonIcon,
  DocumentTextIcon,
  ClipboardDocumentIcon,
  CheckIcon,
  ArrowUpRightIcon,
  HomeIcon,
  BriefcaseIcon,
  WrenchScrewdriverIcon,
  BookOpenIcon,
  CalendarDaysIcon,
  LanguageIcon,
  LinkIcon,
  EnvelopeIcon,
  UserIcon,
} from "@heroicons/react/24/outline";
import { FaGithub, FaLinkedin, FaTwitter } from "react-icons/fa";
import { useAudio } from "@/hooks/useAudio";
import EditorialCommandPalette from "./EditorialCommandPalette";

interface NavLinkItem {
  label: string;
  href: string;
  icon: React.ComponentType<{ className?: string }>;
}

const DESKTOP_LINKS: NavLinkItem[] = [
  { label: "Home", href: "/", icon: HomeIcon },
  { label: "About", href: "/about", icon: UserIcon },
  { label: "Services", href: "/services", icon: WrenchScrewdriverIcon },
  { label: "Work", href: "/work", icon: BriefcaseIcon },
  { label: "Blog", href: "/blog", icon: BookOpenIcon },
];

const MOBILE_ROUTES = [
  { index: "01", label: "Home", subtitle: "Overview & builds", href: "/", icon: HomeIcon },
  { index: "02", label: "About", subtitle: "Story, toolbox & timeline", href: "/about", icon: UserIcon },
  { index: "03", label: "Services", subtitle: "Full-Stack & AI Agents", href: "/services", icon: WrenchScrewdriverIcon },
  { index: "04", label: "Work & Case Studies", subtitle: "Shipped architecture", href: "/work", icon: BriefcaseIcon },
  { index: "05", label: "Tech Blog", subtitle: "Engineering guides", href: "/blog", icon: BookOpenIcon },
  { index: "06", label: "বাংলা ব্লগ", subtitle: "বাংলায় টেক নোটস", href: "/bn/blog", icon: LanguageIcon },
  { index: "07", label: "Dev Journal", subtitle: "Daily build logs", href: "/journal", icon: CalendarDaysIcon },
  { index: "08", label: "Social Hub", subtitle: "All verified links", href: "/links", icon: LinkIcon },
  { index: "09", label: "Newsletter", subtitle: "Curated dispatches", href: "/newsletter", icon: EnvelopeIcon },
] as const;

const SILK_EASE = [0.22, 1, 0.36, 1] as const;
const SPRING_PILL = { type: "spring", stiffness: 420, damping: 32 } as const;
const BRAND_SUBTITLES = ["AI & Full-Stack", "Dhaka · Remote"] as const;

/** Creative Kinetic Brand Signature for "Zahid Hasan Tonmoy." */
function BrandSignature({
  pathname,
  onNavigateHome,
  onHoverSound,
}: {
  pathname: string | null;
  onNavigateHome: (e: React.MouseEvent<HTMLAnchorElement>) => void;
  onHoverSound: () => void;
}) {
  const prefersReduced = useReducedMotion();
  const [hovered, setHovered] = useState(false);
  const [subIdx, setSubIdx] = useState(0);

  useEffect(() => {
    if (prefersReduced || hovered) return;
    const id = window.setInterval(() => {
      setSubIdx((prev) => (prev + 1) % BRAND_SUBTITLES.length);
    }, 3600);
    return () => window.clearInterval(id);
  }, [prefersReduced, hovered]);

  const subtitleText = hovered
    ? pathname === "/"
      ? "Back to Top ↑"
      : "Go Home ↗"
    : BRAND_SUBTITLES[subIdx];

  return (
    <Link
      href="/"
      onClick={onNavigateHome}
      onMouseEnter={() => {
        setHovered(true);
        onHoverSound();
      }}
      onMouseLeave={() => setHovered(false)}
      className="group inline-flex items-center gap-2 sm:gap-2.5 pl-0.5 pr-2 sm:pr-3 py-1 rounded-full hover:bg-[var(--bg-surface-soft)] transition-colors focus-ring min-h-[44px] flex-shrink-0"
    >
      {/* Orbital ZHT Monogram Crest */}
      <span className="relative w-8 h-8 sm:w-9 sm:h-9 rounded-full flex items-center justify-center flex-shrink-0">
        {/* Rotating Cobalt Conic Orbital Ring */}
        <span
          className="absolute -inset-[2px] rounded-full brand-orbit-spin opacity-75 group-hover:opacity-100 transition-opacity"
          style={{
            background:
              "conic-gradient(from 0deg, transparent 0deg, #0077B6 90deg, #00B4D8 155deg, transparent 220deg)",
          }}
          aria-hidden="true"
        />
        {/* Inner Sculpted Core */}
        <motion.span
          animate={
            prefersReduced
              ? undefined
              : hovered
                ? { scale: 1.06, rotate: -6 }
                : { scale: 1, rotate: 0 }
          }
          transition={{ type: "spring", stiffness: 420, damping: 24 }}
          className="relative w-full h-full rounded-full bg-gradient-to-br from-[#111827] via-[#0B2C4A] to-[#0077B6] dark:from-[#0F172A] dark:via-[#0077B6] dark:to-[#38BDF8] text-[#FAF9F6] font-display font-extrabold text-[10px] sm:text-[11px] tracking-tight flex items-center justify-center shadow-[0_4px_14px_-2px_rgba(0,119,182,0.45)] ring-[1.5px] ring-white dark:ring-[#141824]"
        >
          ZHT
        </motion.span>
        {/* Live Availability Pulse Dot */}
        <span
          className="absolute -bottom-0.5 -right-0.5 w-2.5 h-2.5 rounded-full bg-[#00B4D8] ring-2 ring-white dark:ring-[#141824] ocean-pulse-beat z-10"
          aria-hidden="true"
        />
      </span>

      {/* Full Name Lockup + Kinetic Silk Micro-Ticker */}
      <span className="flex flex-col leading-none">
        <span className="relative inline-flex items-baseline gap-1 whitespace-nowrap">
          <span className="text-[12.5px] sm:text-[14px] font-semibold tracking-tight text-[var(--text-primary)]">
            Zahid Hasan
          </span>
          <span className="relative font-serif italic font-normal text-[16.5px] sm:text-[20px] leading-none text-[var(--accent-primary)]">
            Tonmoy.
            {/* Animated Cobalt Ink Underline Stroke on Hover */}
            <motion.span
              aria-hidden="true"
              initial={false}
              animate={{ scaleX: hovered ? 1 : 0, opacity: hovered ? 1 : 0 }}
              transition={{ duration: 0.28, ease: SILK_EASE }}
              className="absolute left-0 right-0 -bottom-[2px] h-[1.5px] rounded-full bg-gradient-to-r from-[#0077B6] to-[#00B4D8] dark:from-[#38BDF8] dark:to-[#7DD3FC] origin-left"
            />
          </span>
        </span>

        {/* Animated Silk Micro-Ticker Underneath (Desktop & Tablet sm+) */}
        <span className="hidden sm:inline-grid overflow-hidden h-[13px] mt-0.5">
          <AnimatePresence mode="wait" initial={false}>
            <motion.span
              key={subtitleText}
              initial={prefersReduced ? false : { y: 8, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={prefersReduced ? undefined : { y: -8, opacity: 0 }}
              transition={{ duration: 0.24, ease: SILK_EASE }}
              className={`col-start-1 row-start-1 font-mono text-[9.5px] uppercase tracking-[0.14em] whitespace-nowrap ${
                hovered ? "text-[var(--accent-primary)] font-semibold" : "text-[var(--text-muted)]"
              }`}
            >
              {subtitleText}
            </motion.span>
          </AnimatePresence>
        </span>
      </span>
    </Link>
  );
}

/** GPU-only morphing 2-bar-to-X icon */
function MorphMenuIcon({ isOpen }: { isOpen: boolean }) {
  return (
    <span
      className="relative w-5 h-5 inline-flex items-center justify-center"
      aria-hidden="true"
    >
      <motion.span
        className="absolute block h-[2px] w-4 rounded-full bg-current"
        animate={isOpen ? { y: 0, rotate: 45 } : { y: -3.5, rotate: 0 }}
        transition={{ type: "spring", stiffness: 380, damping: 28 }}
      />
      <motion.span
        className="absolute block h-[2px] rounded-full bg-current"
        animate={
          isOpen
            ? { y: 0, rotate: -45, width: 16 }
            : { y: 3.5, rotate: 0, width: 12 }
        }
        transition={{ type: "spring", stiffness: 380, damping: 28 }}
        style={{ right: 2 }}
      />
    </span>
  );
}

/** Sculpted Circular Theme Flip Button */
function SculptedThemeButton() {
  const [mounted, setMounted] = useState(false);
  const { resolvedTheme, setTheme } = useTheme();
  const prefersReduced = useReducedMotion();

  useEffect(() => setMounted(true), []);

  if (!mounted) {
    return (
      <span
        className="w-11 h-11 sm:w-9 sm:h-9 rounded-full bg-[var(--bg-surface-soft)] border border-[var(--border)] block"
        aria-hidden="true"
      />
    );
  }

  const isDark = resolvedTheme === "dark";

  return (
    <motion.button
      type="button"
      whileHover={prefersReduced ? undefined : { scale: 1.06 }}
      whileTap={prefersReduced ? undefined : { scale: 0.92 }}
      onClick={() => setTheme(isDark ? "light" : "dark")}
      aria-label={isDark ? "Switch to Ivory Light Mode" : "Switch to Obsidian Dark Mode"}
      title={isDark ? "Switch to Light Mode" : "Switch to Dark Mode"}
      className="w-11 h-11 sm:w-9 sm:h-9 rounded-full bg-[var(--bg-surface-soft)] hover:bg-[var(--bg-surface-hover)] border border-[var(--border)] hover:border-[var(--accent-primary)] text-[var(--text-primary)] inline-flex items-center justify-center transition-colors focus-ring cursor-pointer"
    >
      <AnimatePresence mode="wait" initial={false}>
        {isDark ? (
          <motion.span
            key="sun"
            initial={prefersReduced ? false : { rotate: -90, scale: 0.55, opacity: 0 }}
            animate={{ rotate: 0, scale: 1, opacity: 1 }}
            exit={prefersReduced ? undefined : { rotate: 90, scale: 0.55, opacity: 0 }}
            transition={{ duration: 0.2, ease: SILK_EASE }}
          >
            <SunIcon className="w-4 h-4 text-[#38BDF8]" aria-hidden="true" />
          </motion.span>
        ) : (
          <motion.span
            key="moon"
            initial={prefersReduced ? false : { rotate: 90, scale: 0.55, opacity: 0 }}
            animate={{ rotate: 0, scale: 1, opacity: 1 }}
            exit={prefersReduced ? undefined : { rotate: -90, scale: 0.55, opacity: 0 }}
            transition={{ duration: 0.2, ease: SILK_EASE }}
          >
            <MoonIcon className="w-4 h-4 text-[#0077B6]" aria-hidden="true" />
          </motion.span>
        )}
      </AnimatePresence>
    </motion.button>
  );
}

export default function Navbar() {
  const pathname = usePathname();
  const prefersReduced = useReducedMotion();
  const { playClick, playHover } = useAudio();

  const [mobileOpen, setMobileOpen] = useState(false);
  const [commandOpen, setCommandOpen] = useState(false);
  const [hoveredHref, setHoveredHref] = useState<string | null>(null);
  const [scrolled, setScrolled] = useState(false);
  const [emailCopied, setEmailCopied] = useState(false);
  const mobileBtnRef = useRef<HTMLButtonElement | null>(null);

  const { scrollY, scrollYProgress } = useScroll();
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 220,
    damping: 32,
    restDelta: 0.001,
  });

  useMotionValueEvent(scrollY, "change", (latest) => {
    setScrolled(latest > 24);
  });

  // Global Cmd/Ctrl+K shortcut & Escape for mobile sheet
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setMobileOpen(false);
        setCommandOpen((prev) => !prev);
      } else if (e.key === "Escape" && mobileOpen) {
        e.preventDefault();
        setMobileOpen(false);
        mobileBtnRef.current?.focus();
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [mobileOpen]);

  useEffect(() => {
    setMobileOpen(false);
    setCommandOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (mobileOpen) {
      document.body.style.overflow = "hidden";
    } else if (!commandOpen) {
      document.body.style.overflow = "";
    }
    return () => {
      if (!commandOpen) document.body.style.overflow = "";
    };
  }, [mobileOpen, commandOpen]);

  const isRouteActive = (href: string) => {
    if (href === "/") return pathname === "/";
    return pathname === href || pathname?.startsWith(`${href}/`);
  };

  const openResumeDrawer = () => {
    playClick();
    setMobileOpen(false);
    setCommandOpen(false);
    window.dispatchEvent(new CustomEvent("open-resume-drawer"));
  };

  const copyEmail = () => {
    playClick();
    navigator.clipboard
      ?.writeText("zahidhasantonmoy.dev@gmail.com")
      .then(() => {
        setEmailCopied(true);
        toast.success("Email copied to clipboard");
        window.setTimeout(() => setEmailCopied(false), 2000);
      })
      .catch(() => toast.error("Could not copy email"));
  };

  return (
    <>
      {/* ═══════════════════════════════════════════════════════════════════
          FLOATING SCULPTED PILL ISLAND NAVBAR
          Layered Glassmorphism · Icon + Label Spring Pill · Glowing CTA
          ═══════════════════════════════════════════════════════════════════ */}
      <header className="fixed top-3 sm:top-4 inset-x-0 z-50 px-3 sm:px-6 pointer-events-none">
        <div
          style={{ maxWidth: scrolled ? 960 : 1060 }}
          className={`pointer-events-auto relative mx-auto w-full rounded-full overflow-hidden backdrop-blur-2xl border transition-[max-width,background-color,border-color,box-shadow] duration-300 ease-out ${
            scrolled
              ? "bg-white/90 dark:bg-[#141824]/90 border-[#D1CDC0] dark:border-[#2E3548] shadow-[0_14px_40px_-12px_rgba(17,24,39,0.18)] dark:shadow-[0_18px_44px_-12px_rgba(0,0,0,0.65)] ring-1 ring-inset ring-white/80 dark:ring-white/10"
              : "bg-white/80 dark:bg-[#141824]/80 border-[#E5E2D9] dark:border-[#232735] shadow-[0_10px_30px_-10px_rgba(17,24,39,0.12)] dark:shadow-[0_14px_36px_-12px_rgba(0,0,0,0.5)] ring-1 ring-inset ring-white/70 dark:ring-white/5"
          }`}
        >
          <div className="h-[58px] sm:h-[60px] pl-2.5 pr-2 sm:px-3 flex items-center justify-between gap-2 sm:gap-3">
            {/* LEFT — Creative Kinetic Signature: Zahid Hasan Tonmoy. */}
            <BrandSignature
              pathname={pathname}
              onHoverSound={() => playHover()}
              onNavigateHome={(e) => {
                playClick();
                setMobileOpen(false);
                if (pathname === "/") {
                  e.preventDefault();
                  window.scrollTo({ top: 0, behavior: "smooth" });
                }
              }}
            />

            {/* CENTER — Interactive Icon + Label Floating Pill Rail (Desktop lg+) */}
            <nav
              aria-label="Primary navigation"
              onMouseLeave={() => setHoveredHref(null)}
              className="hidden lg:flex items-center gap-1 p-1 rounded-full bg-[var(--bg-surface-soft)] border border-[var(--border)]"
            >
              {DESKTOP_LINKS.map((link) => {
                const active = isRouteActive(link.href);
                const isHovered = hoveredHref === link.href;
                const Icon = link.icon;

                return (
                  <Link
                    key={link.href}
                    href={link.href}
                    onClick={() => playClick()}
                    onMouseEnter={() => {
                      setHoveredHref(link.href);
                      playHover();
                    }}
                    aria-current={active ? "page" : undefined}
                    className={`group relative inline-flex items-center gap-1.5 h-9 px-3.5 rounded-full text-[13px] transition-colors focus-ring ${
                      active
                        ? "font-semibold text-[var(--text-primary)]"
                        : "font-medium text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
                    }`}
                  >
                    {/* Active Route Crisp Elevated Pill */}
                    {active && (
                      <motion.span
                        layoutId="islandActivePill"
                        transition={SPRING_PILL}
                        className="absolute inset-0 rounded-full bg-[var(--bg-surface)] border border-[var(--border-strong)] shadow-[0_2px_10px_-2px_rgba(0,119,182,0.18)]"
                        aria-hidden="true"
                      />
                    )}

                    {/* Sliding Hover Pill Behind Non-Active Link */}
                    {!active && isHovered && (
                      <motion.span
                        layoutId="islandHoverPill"
                        transition={SPRING_PILL}
                        className="absolute inset-0 rounded-full bg-[var(--bg-surface-hover)]"
                        aria-hidden="true"
                      />
                    )}

                    <Icon
                      className={`relative z-10 w-3.5 h-3.5 transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:scale-110 ${
                        active
                          ? "text-[var(--accent-primary)]"
                          : "text-[var(--text-muted)] group-hover:text-[var(--accent-primary)]"
                      }`}
                      aria-hidden="true"
                    />
                    <span className="relative z-10">{link.label}</span>
                  </Link>
                );
              })}
            </nav>

            {/* RIGHT — ⌘K Search, Sculpted Theme Switcher, Glowing Resume Pill & Mobile Trigger */}
            <div className="flex items-center gap-1.5">
              {/* Desktop ⌘K Pill */}
              <motion.button
                type="button"
                whileHover={prefersReduced ? undefined : { scale: 1.03 }}
                whileTap={prefersReduced ? undefined : { scale: 0.95 }}
                onClick={() => {
                  playClick();
                  setCommandOpen(true);
                }}
                aria-label="Open quick search (Command K)"
                className="hidden sm:inline-flex items-center gap-1.5 h-9 px-3 rounded-full bg-[var(--bg-surface-soft)] hover:bg-[var(--bg-surface-hover)] border border-[var(--border)] hover:border-[var(--accent-primary)] text-xs font-medium text-[var(--text-secondary)] hover:text-[var(--text-primary)] transition-colors focus-ring cursor-pointer"
              >
                <MagnifyingGlassIcon
                  className="w-3.5 h-3.5 text-[var(--accent-primary)]"
                  aria-hidden="true"
                />
                <kbd className="font-mono text-[10px] text-[var(--text-muted)]">⌘K</kbd>
              </motion.button>

              {/* Mobile Search Circle Button (44x44) */}
              <button
                type="button"
                onClick={() => {
                  playClick();
                  setMobileOpen(false);
                  setCommandOpen(true);
                }}
                aria-label="Open quick search"
                className="inline-flex sm:hidden items-center justify-center w-11 h-11 rounded-full bg-[var(--bg-surface-soft)] border border-[var(--border)] text-[var(--text-primary)] focus-ring cursor-pointer"
              >
                <MagnifyingGlassIcon className="w-4 h-4 text-[var(--accent-primary)]" aria-hidden="true" />
              </button>

              {/* Theme Toggle */}
              <SculptedThemeButton />

              {/* Glowing Tactile Resume CTA Pill (sm+) */}
              <motion.button
                type="button"
                whileHover={prefersReduced ? undefined : { scale: 1.03, y: -1 }}
                whileTap={prefersReduced ? undefined : { scale: 0.96 }}
                transition={{ type: "spring", stiffness: 420, damping: 24 }}
                onClick={openResumeDrawer}
                onMouseEnter={() => playHover()}
                className="hidden sm:inline-flex items-center gap-1.5 h-9 px-4 rounded-full ocean-btn-sheen bg-gradient-to-r from-[#111827] via-[#0B2C4A] to-[#0077B6] dark:from-[#0077B6] dark:via-[#0096C7] dark:to-[#38BDF8] text-[#FAF9F6] dark:text-[#0C0E14] text-xs font-bold tracking-wide shadow-[0_6px_20px_-4px_rgba(0,119,182,0.45)] hover:shadow-[0_10px_26px_-4px_rgba(0,119,182,0.6)] transition-shadow focus-ring cursor-pointer"
              >
                <DocumentTextIcon className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Resume</span>
              </motion.button>

              {/* Mobile Menu Morphing Trigger (< lg) */}
              <button
                ref={mobileBtnRef}
                type="button"
                onClick={() => {
                  playClick();
                  setMobileOpen((prev) => !prev);
                }}
                aria-expanded={mobileOpen}
                aria-controls="editorial-mobile-sheet"
                aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
                className={`inline-flex lg:hidden items-center justify-center w-11 h-11 rounded-full border transition-colors focus-ring cursor-pointer ${
                  mobileOpen
                    ? "bg-[#111827] dark:bg-[#FAF9F6] text-[#FAF9F6] dark:text-[#0C0E14] border-transparent"
                    : "bg-[var(--bg-surface-soft)] border-[var(--border)] text-[var(--text-primary)]"
                }`}
              >
                <MorphMenuIcon isOpen={mobileOpen} />
              </button>
            </div>
          </div>

          {/* Subtle Integrated Cobalt Scroll Progress Hairline Along Bottom Arc */}
          <motion.div
            aria-hidden="true"
            className="absolute bottom-0 left-5 right-5 h-[2px] rounded-full bg-gradient-to-r from-[#0077B6] via-[#00B4D8] to-[#38BDF8] origin-left pointer-events-none"
            style={{ scaleX: prefersReduced ? scrollYProgress : smoothProgress }}
          />
        </div>
      </header>

      {/* ═══════════════════════════════════════════════════════════════════
          FLOATING GLASS MOBILE NAVIGATION CARD (< 1024px)
          Detached rounded-3xl card · Icons for every route · Zero overflow
          ═══════════════════════════════════════════════════════════════════ */}
      <AnimatePresence>
        {mobileOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              onClick={() => setMobileOpen(false)}
              className="fixed inset-0 z-40 bg-[#111827]/30 dark:bg-black/65 backdrop-blur-sm lg:hidden"
              aria-hidden="true"
            />

            <motion.nav
              id="editorial-mobile-sheet"
              aria-label="Mobile navigation"
              initial={prefersReduced ? { opacity: 0 } : { opacity: 0, y: -12, scale: 0.97 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={prefersReduced ? { opacity: 0 } : { opacity: 0, y: -10, scale: 0.97 }}
              transition={{ duration: 0.24, ease: SILK_EASE }}
              className="fixed top-[82px] inset-x-3 z-[45] lg:hidden rounded-3xl bg-white/95 dark:bg-[#141824]/95 backdrop-blur-2xl border border-[var(--border-strong)] shadow-editorial-lg max-h-[calc(100svh-6rem)] overflow-y-auto overflow-x-hidden"
            >
              <div className="p-3.5 space-y-3">
                <ul className="grid grid-cols-1 gap-1">
                  {MOBILE_ROUTES.map((route) => {
                    const active = isRouteActive(route.href);
                    const Icon = route.icon;
                    return (
                      <li key={route.href}>
                        <Link
                          href={route.href}
                          onClick={() => {
                            playClick();
                            setMobileOpen(false);
                          }}
                          aria-current={active ? "page" : undefined}
                          className={`flex items-center justify-between gap-3 min-h-[48px] px-3 py-2 rounded-2xl transition-colors focus-ring ${
                            active
                              ? "bg-[var(--bg-tint)] border border-[var(--accent-primary)] text-[var(--text-primary)]"
                              : "hover:bg-[var(--bg-surface-soft)] text-[var(--text-secondary)]"
                          }`}
                        >
                          <span className="flex items-center gap-3 min-w-0">
                            <span
                              className={`w-9 h-9 rounded-xl flex items-center justify-center flex-shrink-0 border ${
                                active
                                  ? "bg-[var(--accent-primary)] text-white dark:text-[#0C0E14] border-transparent"
                                  : "bg-[var(--bg-surface-soft)] border-[var(--border)] text-[var(--accent-primary)]"
                              }`}
                            >
                              <Icon className="w-4 h-4" aria-hidden="true" />
                            </span>
                            <span className="min-w-0">
                              <span className="block text-sm font-semibold text-[var(--text-primary)] truncate">
                                {route.label}
                              </span>
                              <span className="block text-[11px] text-[var(--text-muted)] truncate">
                                {route.subtitle}
                              </span>
                            </span>
                          </span>

                          <ArrowUpRightIcon
                            className={`w-4 h-4 flex-shrink-0 ${
                              active ? "text-[var(--accent-primary)]" : "text-[var(--text-muted)]"
                            }`}
                            aria-hidden="true"
                          />
                        </Link>
                      </li>
                    );
                  })}
                </ul>

                {/* Mobile Action Row */}
                <div className="grid grid-cols-2 gap-2 pt-2 border-t border-[var(--border)]">
                  <button
                    type="button"
                    onClick={openResumeDrawer}
                    className="inline-flex items-center justify-center gap-2 min-h-[44px] px-4 rounded-2xl bg-gradient-to-r from-[#111827] to-[#0077B6] dark:from-[#0077B6] dark:to-[#38BDF8] text-[#FAF9F6] dark:text-[#0C0E14] text-xs font-bold shadow-sm cursor-pointer focus-ring"
                  >
                    <DocumentTextIcon className="w-4 h-4" aria-hidden="true" />
                    <span>Resume</span>
                  </button>
                  <button
                    type="button"
                    onClick={copyEmail}
                    className="inline-flex items-center justify-center gap-2 min-h-[44px] px-4 rounded-2xl bg-[var(--bg-surface-soft)] border border-[var(--border-strong)] text-[var(--text-primary)] text-xs font-semibold cursor-pointer focus-ring"
                  >
                    {emailCopied ? (
                      <>
                        <CheckIcon className="w-4 h-4 text-[var(--accent-primary)]" aria-hidden="true" />
                        <span>Copied</span>
                      </>
                    ) : (
                      <>
                        <ClipboardDocumentIcon className="w-4 h-4 text-[var(--accent-primary)]" aria-hidden="true" />
                        <span>Copy Email</span>
                      </>
                    )}
                  </button>
                </div>

                {/* Compact Social Strip */}
                <div className="pt-2.5 border-t border-[var(--border)] flex flex-wrap items-center justify-between gap-2 text-xs text-[var(--text-muted)]">
                  <span className="font-mono text-[11px]">Dhaka · Remote</span>
                  <div className="flex items-center gap-1.5">
                    {[
                      { href: "https://github.com/zahidhasantonmoy", label: "GitHub", icon: FaGithub },
                      {
                        href: "https://www.linkedin.com/in/zahidhasantonmoy/",
                        label: "LinkedIn",
                        icon: FaLinkedin,
                      },
                      { href: "https://x.com/zahidhasan_bd", label: "X", icon: FaTwitter },
                    ].map(({ href, label, icon: Icon }) => (
                      <a
                        key={href}
                        href={href}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={label}
                        className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-full bg-[var(--bg-surface-soft)] border border-[var(--border)] text-[var(--text-secondary)] hover:text-[var(--text-primary)] whitespace-nowrap"
                      >
                        <Icon size={12} aria-hidden="true" />
                        <span>{label}</span>
                      </a>
                    ))}
                  </div>
                </div>
              </div>
            </motion.nav>
          </>
        )}
      </AnimatePresence>

      {/* Global Editorial ⌘K Command Palette */}
      <EditorialCommandPalette
        open={commandOpen}
        onClose={() => setCommandOpen(false)}
      />
    </>
  );
}
