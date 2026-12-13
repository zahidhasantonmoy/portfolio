"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useTheme } from "next-themes";
import {
  AnimatePresence,
  motion,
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
} from "@heroicons/react/24/outline";
import { FaGithub, FaLinkedin, FaTwitter } from "react-icons/fa";
import { useAudio } from "@/hooks/useAudio";
import EditorialCommandPalette from "./EditorialCommandPalette";

const DESKTOP_LINKS = [
  { label: "Work", href: "/work" },
  { label: "Services", href: "/services" },
  { label: "Blog", href: "/blog" },
  { label: "Journal", href: "/journal" },
  { label: "Links", href: "/links" },
] as const;

const MOBILE_ROUTES = [
  { index: "01", label: "Home", href: "/" },
  { index: "02", label: "Work & Case Studies", href: "/work" },
  { index: "03", label: "Services", href: "/services" },
  { index: "04", label: "Tech Blog", href: "/blog" },
  { index: "05", label: "বাংলা ব্লগ", href: "/bn/blog" },
  { index: "06", label: "Dev Journal", href: "/journal" },
  { index: "07", label: "Social Hub", href: "/links" },
  { index: "08", label: "Newsletter", href: "/newsletter" },
] as const;

const SILK_EASE = [0.22, 1, 0.36, 1] as const;

/** GPU-only morphing 2-bar-to-X icon (zero SVG attribute warnings) */
function MorphMenuIcon({ isOpen }: { isOpen: boolean }) {
  return (
    <span
      className="relative w-5 h-5 inline-flex items-center justify-center"
      aria-hidden="true"
    >
      <motion.span
        className="absolute block h-[1.75px] w-4 rounded-full bg-current"
        animate={isOpen ? { y: 0, rotate: 45 } : { y: -3.5, rotate: 0 }}
        transition={{ type: "spring", stiffness: 380, damping: 28 }}
      />
      <motion.span
        className="absolute block h-[1.75px] rounded-full bg-current"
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

/** Crisp Warm Editorial Theme Toggle */
function EditorialThemeButton() {
  const [mounted, setMounted] = useState(false);
  const { resolvedTheme, setTheme } = useTheme();
  const prefersReduced = useReducedMotion();

  useEffect(() => setMounted(true), []);

  if (!mounted) {
    return (
      <span
        className="w-11 h-11 sm:w-9 sm:h-9 rounded-lg border border-[var(--border)] bg-[var(--bg-surface)] block"
        aria-hidden="true"
      />
    );
  }

  const isDark = resolvedTheme === "dark";

  return (
    <motion.button
      type="button"
      whileTap={prefersReduced ? undefined : { scale: 0.94 }}
      onClick={() => setTheme(isDark ? "light" : "dark")}
      aria-label={isDark ? "Switch to Ivory Light Mode" : "Switch to Obsidian Dark Mode"}
      title={isDark ? "Switch to Light Mode" : "Switch to Dark Mode"}
      className="w-11 h-11 sm:w-9 sm:h-9 rounded-lg bg-[var(--bg-surface)] border border-[var(--border)] hover:border-[var(--border-strong)] text-[var(--text-primary)] inline-flex items-center justify-center transition-colors focus-ring cursor-pointer"
    >
      <AnimatePresence mode="wait" initial={false}>
        {isDark ? (
          <motion.span
            key="sun"
            initial={prefersReduced ? false : { rotate: -70, scale: 0.6, opacity: 0 }}
            animate={{ rotate: 0, scale: 1, opacity: 1 }}
            exit={prefersReduced ? undefined : { rotate: 70, scale: 0.6, opacity: 0 }}
            transition={{ duration: 0.18, ease: SILK_EASE }}
          >
            <SunIcon className="w-4 h-4" aria-hidden="true" />
          </motion.span>
        ) : (
          <motion.span
            key="moon"
            initial={prefersReduced ? false : { rotate: 70, scale: 0.6, opacity: 0 }}
            animate={{ rotate: 0, scale: 1, opacity: 1 }}
            exit={prefersReduced ? undefined : { rotate: -70, scale: 0.6, opacity: 0 }}
            transition={{ duration: 0.18, ease: SILK_EASE }}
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
  const prefersReduced = useReducedMotion();
  const { playClick, playHover } = useAudio();

  const [mobileOpen, setMobileOpen] = useState(false);
  const [commandOpen, setCommandOpen] = useState(false);
  const [emailCopied, setEmailCopied] = useState(false);
  const mobileBtnRef = useRef<HTMLButtonElement | null>(null);

  // Smooth 2px Cobalt scroll progress hairline along bottom border
  const { scrollYProgress } = useScroll();
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 220,
    damping: 32,
    restDelta: 0.001,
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

  // Close drawers on route change
  useEffect(() => {
    setMobileOpen(false);
    setCommandOpen(false);
  }, [pathname]);

  // Lock body scroll when mobile sheet is open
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
          HAIRLINE EDITORIAL TOP BAR
          Warm Ivory (#FAF9F6) / Obsidian (#0C0E14) · 1px Warm Hairline
          ═══════════════════════════════════════════════════════════════════ */}
      <header className="fixed top-0 inset-x-0 z-50 h-16 bg-[var(--glass-bg)] backdrop-blur-md border-b border-[var(--border)] transition-colors duration-200">
        <div className="max-w-7xl mx-auto h-full px-4 sm:px-6 lg:px-8 flex items-center justify-between gap-4">
          {/* LEFT — Editorial Brand Lockup (Sans + Instrument Serif Italic) */}
          <Link
            href="/"
            onClick={(e) => {
              playClick();
              setMobileOpen(false);
              if (pathname === "/") {
                e.preventDefault();
                window.scrollTo({ top: 0, behavior: "smooth" });
              }
            }}
            onMouseEnter={() => playHover()}
            className="group inline-flex items-center gap-2.5 min-h-[44px] focus-ring rounded-lg pr-1"
          >
            <span
              className="w-2 h-2 rounded-full bg-[var(--accent-primary)] ocean-pulse-beat flex-shrink-0"
              aria-hidden="true"
            />
            <span className="text-[15px] sm:text-base font-semibold tracking-tight text-[var(--text-primary)] leading-none">
              Zahid{" "}
              <span className="font-serif italic font-normal text-[21px] sm:text-[23px] tracking-normal text-[var(--text-primary)] group-hover:text-[var(--accent-primary)] transition-colors">
                Hasan.
              </span>
            </span>
          </Link>

          {/* CENTER — Clean Inline Editorial Navigation (Desktop lg+) */}
          <nav
            aria-label="Primary navigation"
            className="hidden lg:flex items-center gap-8"
          >
            {DESKTOP_LINKS.map((link) => {
              const active = isRouteActive(link.href);
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => playClick()}
                  onMouseEnter={() => playHover()}
                  aria-current={active ? "page" : undefined}
                  className={`relative py-2 text-sm transition-colors focus-ring rounded-md ${
                    active
                      ? "font-semibold text-[var(--text-primary)]"
                      : "font-medium text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
                  }`}
                >
                  <span>{link.label}</span>
                  {active && (
                    <motion.span
                      layoutId="editorialActiveDot"
                      transition={{ type: "spring", stiffness: 420, damping: 32 }}
                      className="absolute left-1/2 -bottom-0.5 -translate-x-1/2 w-1.5 h-1.5 rounded-full bg-[var(--accent-primary)]"
                      aria-hidden="true"
                    />
                  )}
                </Link>
              );
            })}
          </nav>

          {/* RIGHT — ⌘K Search, Theme Toggle, Bold Ink Resume CTA & Mobile Trigger */}
          <div className="flex items-center gap-2">
            {/* Desktop Search ⌘K Pill */}
            <button
              type="button"
              onClick={() => {
                playClick();
                setCommandOpen(true);
              }}
              aria-label="Open quick search (Command K)"
              className="hidden sm:inline-flex items-center gap-2 h-9 px-3 rounded-lg bg-[var(--bg-surface)] border border-[var(--border)] hover:border-[var(--border-strong)] text-xs font-medium text-[var(--text-secondary)] hover:text-[var(--text-primary)] transition-colors focus-ring cursor-pointer"
            >
              <MagnifyingGlassIcon className="w-3.5 h-3.5 text-[var(--text-muted)]" aria-hidden="true" />
              <span>Search</span>
              <kbd className="font-mono text-[10px] px-1.5 py-0.5 rounded bg-[var(--bg-surface-soft)] border border-[var(--border)] text-[var(--text-muted)]">
                ⌘K
              </kbd>
            </button>

            {/* Mobile Search Icon Button (44x44) */}
            <button
              type="button"
              onClick={() => {
                playClick();
                setMobileOpen(false);
                setCommandOpen(true);
              }}
              aria-label="Open quick search"
              className="inline-flex sm:hidden items-center justify-center w-11 h-11 rounded-lg bg-[var(--bg-surface)] border border-[var(--border)] text-[var(--text-primary)] focus-ring cursor-pointer"
            >
              <MagnifyingGlassIcon className="w-4 h-4" aria-hidden="true" />
            </button>

            {/* Theme Flip Button */}
            <EditorialThemeButton />

            {/* Bold Deep-Ink CTA Pill (Desktop & Tablet sm+) */}
            <motion.button
              type="button"
              whileTap={prefersReduced ? undefined : { scale: 0.96 }}
              onClick={openResumeDrawer}
              onMouseEnter={() => playHover()}
              className="hidden sm:inline-flex items-center gap-1.5 h-9 px-4 rounded-full bg-[#111827] hover:bg-[#0077B6] dark:bg-[#FAF9F6] dark:hover:bg-[#38BDF8] text-[#FAF9F6] dark:text-[#0C0E14] text-xs font-semibold tracking-wide transition-colors focus-ring cursor-pointer"
            >
              <DocumentTextIcon className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Resume</span>
            </motion.button>

            {/* Mobile Menu Trigger (< lg) */}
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
              className="inline-flex lg:hidden items-center justify-center w-11 h-11 rounded-lg bg-[var(--bg-surface)] border border-[var(--border)] text-[var(--text-primary)] focus-ring cursor-pointer"
            >
              <MorphMenuIcon isOpen={mobileOpen} />
            </button>
          </div>
        </div>

        {/* Integrated 2px Cobalt Scroll Progress Hairline */}
        <motion.div
          aria-hidden="true"
          className="absolute bottom-0 left-0 right-0 h-[2px] bg-[var(--accent-primary)] origin-left pointer-events-none"
          style={{ scaleX: prefersReduced ? scrollYProgress : smoothProgress }}
        />
      </header>

      {/* ═══════════════════════════════════════════════════════════════════
          MOBILE WARM EDITORIAL SLIDE-DOWN SHEET (< 1024px)
          Crisp 1px hairlines · 44px+ touch targets · Zero horizontal overflow
          ═══════════════════════════════════════════════════════════════════ */}
      <AnimatePresence>
        {mobileOpen && (
          <>
            {/* Subtle Backdrop Scrim */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              onClick={() => setMobileOpen(false)}
              className="fixed inset-0 top-16 z-40 bg-[#111827]/25 dark:bg-black/60 backdrop-blur-xs lg:hidden"
              aria-hidden="true"
            />

            <motion.nav
              id="editorial-mobile-sheet"
              aria-label="Mobile navigation"
              initial={prefersReduced ? { opacity: 0 } : { opacity: 0, y: -12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={prefersReduced ? { opacity: 0 } : { opacity: 0, y: -12 }}
              transition={{ duration: 0.24, ease: SILK_EASE }}
              className="fixed top-16 inset-x-0 z-[45] lg:hidden bg-[var(--bg-base)] border-b border-[var(--border)] shadow-editorial-lg max-h-[calc(100svh-4rem)] overflow-y-auto overflow-x-hidden"
            >
              <div className="px-4 py-4 space-y-4">
                <ul className="divide-y divide-[var(--border)]">
                  {MOBILE_ROUTES.map((route) => {
                    const active = isRouteActive(route.href);
                    return (
                      <li key={route.href}>
                        <Link
                          href={route.href}
                          onClick={() => {
                            playClick();
                            setMobileOpen(false);
                          }}
                          aria-current={active ? "page" : undefined}
                          className="flex items-center justify-between min-h-[48px] py-2.5 px-1 transition-colors focus-ring rounded-lg"
                        >
                          <span className="flex items-center gap-3 min-w-0">
                            <span className="font-mono text-[11px] text-[var(--text-muted)] w-5">
                              {route.index}
                            </span>
                            <span
                              className={`text-base truncate ${
                                active
                                  ? "font-semibold text-[var(--text-primary)]"
                                  : "font-medium text-[var(--text-secondary)]"
                              }`}
                            >
                              {route.label}
                            </span>
                          </span>
                          {active ? (
                            <span
                              className="w-2 h-2 rounded-full bg-[var(--accent-primary)] flex-shrink-0"
                              aria-hidden="true"
                            />
                          ) : (
                            <ArrowUpRightIcon
                              className="w-4 h-4 text-[var(--text-muted)] flex-shrink-0"
                              aria-hidden="true"
                            />
                          )}
                        </Link>
                      </li>
                    );
                  })}
                </ul>

                {/* Mobile Primary Actions */}
                <div className="grid grid-cols-2 gap-2.5 pt-1">
                  <button
                    type="button"
                    onClick={openResumeDrawer}
                    className="inline-flex items-center justify-center gap-2 min-h-[44px] px-4 rounded-xl bg-[#111827] dark:bg-[#FAF9F6] text-[#FAF9F6] dark:text-[#0C0E14] text-xs font-semibold cursor-pointer focus-ring"
                  >
                    <DocumentTextIcon className="w-4 h-4" aria-hidden="true" />
                    <span>Resume</span>
                  </button>
                  <button
                    type="button"
                    onClick={copyEmail}
                    className="inline-flex items-center justify-center gap-2 min-h-[44px] px-4 rounded-xl bg-[var(--bg-surface)] border border-[var(--border-strong)] text-[var(--text-primary)] text-xs font-semibold cursor-pointer focus-ring"
                  >
                    {emailCopied ? (
                      <>
                        <CheckIcon className="w-4 h-4 text-[var(--accent-primary)]" aria-hidden="true" />
                        <span>Copied</span>
                      </>
                    ) : (
                      <>
                        <ClipboardDocumentIcon className="w-4 h-4" aria-hidden="true" />
                        <span>Copy Email</span>
                      </>
                    )}
                  </button>
                </div>

                {/* Compact Social Row */}
                <div className="pt-3 border-t border-[var(--border)] flex flex-wrap items-center justify-between gap-2 text-xs text-[var(--text-muted)]">
                  <span className="font-mono">Dhaka · Remote</span>
                  <div className="flex items-center gap-2">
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
                        className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-[var(--bg-surface)] border border-[var(--border)] text-[var(--text-secondary)] hover:text-[var(--text-primary)] whitespace-nowrap"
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
