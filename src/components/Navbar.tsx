"use client";

import { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  HomeIcon,
  BriefcaseIcon,
  BookOpenIcon,
  DocumentTextIcon,
} from "@heroicons/react/24/outline";
import ThemeSwitcher from "./ThemeSwitcher";
import OceanCommandSheet from "./OceanCommandSheet";
import { useAudio } from "@/hooks/useAudio";

const navigation = [
  { name: "Home", href: "/" },
  { name: "About", href: "/#about" },
  { name: "Work", href: "/work" },
  { name: "Services", href: "/services" },
  { name: "Blog", href: "/blog" },
  { name: "Contact", href: "/#contact" },
];

const HOME_CHAPTERS: Array<{ id: string; index: string; label: string }> = [
  { id: "home", index: "00", label: "Hero" },
  { id: "about", index: "01", label: "About Me" },
  { id: "projects", index: "02", label: "Selected Work" },
  { id: "skills", index: "03", label: "Tech Stack" },
  { id: "github", index: "04", label: "GitHub Live" },
  { id: "achievements", index: "05", label: "Credentials" },
  { id: "timeline", index: "06", label: "Journey" },
  { id: "review", index: "07", label: "Feedback" },
  { id: "contact", index: "08", label: "Contact" },
];

function getRouteChapter(pathname: string | null): { index: string; label: string } {
  if (!pathname || pathname === "/") return { index: "00", label: "Hero" };
  if (pathname.startsWith("/work") || pathname.startsWith("/bn/work"))
    return { index: "WK", label: "Case Studies" };
  if (pathname.startsWith("/services") || pathname.startsWith("/bn/services"))
    return { index: "SV", label: "Services" };
  if (pathname.startsWith("/bn/blog")) return { index: "BN", label: "বাংলা ব্লগ" };
  if (pathname.startsWith("/blog")) return { index: "BL", label: "Tech Blog" };
  if (pathname.startsWith("/journal")) return { index: "JN", label: "Dev Journal" };
  if (pathname.startsWith("/links")) return { index: "LK", label: "Social Hub" };
  if (pathname.startsWith("/newsletter")) return { index: "NL", label: "Dispatches" };
  return { index: "ZT", label: "Portfolio" };
}

// Inline SVG compass glyph so zero icon version mismatch occurs
function OceanCompassIcon({ className = "w-5 h-5" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.9}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <circle cx="12" cy="12" r="9" />
      <polygon points="15.5 8.5 13.7 13.7 8.5 15.5 10.3 10.3 15.5 8.5" fill="currentColor" />
    </svg>
  );
}

const RING_RADIUS = 11;
const RING_CIRCUMFERENCE = 2 * Math.PI * RING_RADIUS;

export default function Navbar() {
  const pathname = usePathname();
  const [isCompactCompass, setIsCompactCompass] = useState(false);
  const [isCompassHovered, setIsCompassHovered] = useState(false);
  const [commandOpen, setCommandOpen] = useState(false);
  const [chapter, setChapter] = useState<{ index: string; label: string }>(() =>
    getRouteChapter(pathname)
  );

  const desktopRingRef = useRef<SVGCircleElement | null>(null);
  const mobileRingRef = useRef<SVGCircleElement | null>(null);
  const { playClick, playHover } = useAudio();

  // Global Cmd+K / Ctrl+K shortcut for Ocean Command Sheet
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setCommandOpen((prev) => !prev);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  // Scroll depth ring (rAF direct DOM mutation — zero 60fps React re-renders) + morph threshold
  useEffect(() => {
    let rafId = 0;

    const updateScroll = () => {
      rafId = 0;
      const y = window.scrollY;
      setIsCompactCompass(y > 140);

      const doc = document.documentElement;
      const scrollable = doc.scrollHeight - window.innerHeight;
      const progress = scrollable > 0 ? Math.min(1, Math.max(0, y / scrollable)) : 0;
      const offset = RING_CIRCUMFERENCE * (1 - progress);

      if (desktopRingRef.current) {
        desktopRingRef.current.style.strokeDashoffset = String(offset);
      }
      if (mobileRingRef.current) {
        mobileRingRef.current.style.strokeDashoffset = String(offset);
      }
    };

    const onScroll = () => {
      if (!rafId) rafId = window.requestAnimationFrame(updateScroll);
    };

    updateScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });
    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, [pathname]);

  // Live section chapter tracking on Homepage via IntersectionObserver
  useEffect(() => {
    if (pathname !== "/") {
      setChapter(getRouteChapter(pathname));
      return;
    }

    setChapter({ index: "00", label: "Hero" });

    const observedElements = HOME_CHAPTERS.map((c) => document.getElementById(c.id)).filter(
      Boolean
    ) as HTMLElement[];

    if (observedElements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);

        if (visible.length > 0) {
          const hitId = visible[0].target.id;
          const match = HOME_CHAPTERS.find((c) => c.id === hitId);
          if (match) {
            setChapter({ index: match.index, label: match.label });
          }
        }
      },
      {
        rootMargin: "-25% 0px -55% 0px",
        threshold: [0.05, 0.2, 0.45],
      }
    );

    observedElements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [pathname]);

  const handleNavClick = (e: React.MouseEvent, href: string) => {
    playClick();
    if (pathname === "/") {
      if (href === "/") {
        e.preventDefault();
        window.scrollTo({ top: 0, behavior: "smooth" });
      } else if (href.startsWith("/#")) {
        e.preventDefault();
        const id = href.replace("/#", "");
        const el = document.getElementById(id);
        if (el) {
          el.scrollIntoView({ behavior: "smooth" });
          window.history.pushState(null, "", `#${id}`);
        }
      }
    }
  };

  const openResumeDrawer = () => {
    playClick();
    window.dispatchEvent(new CustomEvent("open-resume-drawer"));
  };

  const isActive = (href: string) => {
    if (href === "/") return pathname === "/";
    if (href.startsWith("/#")) return false;
    return pathname === href || pathname?.startsWith(`${href}/`);
  };

  const showMorphedCompass = isCompactCompass && !isCompassHovered;

  return (
    <>
      {/* ═══════════════════════════════════════════════════════════════
          DESKTOP SCULPTURAL 3-POD HORIZON + LIVING COMPASS ISLAND (lg+)
          ═══════════════════════════════════════════════════════════════ */}
      <header className="hidden lg:block fixed top-4 inset-x-0 z-50 px-6 pointer-events-none">
        <div className="max-w-7xl mx-auto flex items-center justify-between gap-4">
          {/* LEFT POD — Independent Floating Ocean Crest */}
          <Link
            href="/"
            onClick={(e) => handleNavClick(e, "/")}
            onMouseEnter={() => playHover()}
            className="pointer-events-auto ocean-pod rounded-2xl px-3.5 py-2 flex items-center gap-3 group focus-ring transition-transform duration-200 hover:-translate-y-0.5"
          >
            <span className="w-9 h-9 rounded-xl bg-gradient-to-br from-[#03045E] via-[#0077B6] to-[#00B4D8] text-white font-display font-extrabold text-sm flex items-center justify-center shadow-ocean-sm group-hover:scale-105 transition-transform">
              ZT
            </span>
            <div className="flex flex-col leading-none pr-1">
              <span className="font-display font-bold text-sm tracking-tight text-[var(--text-primary)]">
                Zahid Hasan
              </span>
              <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-[var(--accent-primary)] mt-0.5">
                AI · Full-Stack
              </span>
            </div>
          </Link>

          {/* CENTER ISLAND — Morphing Section Compass ⇄ Magnetic Route Rail */}
          <nav
            aria-label="Main navigation"
            onMouseEnter={() => setIsCompassHovered(true)}
            onMouseLeave={() => setIsCompassHovered(false)}
            className="pointer-events-auto ocean-pod rounded-full p-1.5 flex items-center gap-1 transition-all duration-300"
          >
            {showMorphedCompass ? (
              /* MORPHED COMPACT LIVE SECTION COMPASS */
              <button
                type="button"
                onClick={() => {
                  playClick();
                  setCommandOpen(true);
                }}
                aria-label="Open Ocean Command Navigator"
                className="flex items-center gap-3 pl-1.5 pr-3 py-1 rounded-full hover:bg-[var(--bg-surface-hover)] transition-colors focus-ring cursor-pointer"
              >
                {/* Live SVG Scroll-Depth Ring */}
                <span className="relative w-8 h-8 flex items-center justify-center flex-shrink-0">
                  <svg className="w-8 h-8 -rotate-90" viewBox="0 0 28 28" aria-hidden="true">
                    <circle
                      cx="14"
                      cy="14"
                      r={RING_RADIUS}
                      fill="none"
                      stroke="var(--border-strong)"
                      strokeWidth="2.2"
                    />
                    <circle
                      ref={desktopRingRef}
                      cx="14"
                      cy="14"
                      r={RING_RADIUS}
                      fill="none"
                      stroke="var(--accent-primary)"
                      strokeWidth="2.4"
                      strokeLinecap="round"
                      strokeDasharray={RING_CIRCUMFERENCE}
                      strokeDashoffset={RING_CIRCUMFERENCE}
                    />
                  </svg>
                  <span className="absolute w-2 h-2 rounded-full bg-[#00B4D8] ocean-pulse-beat" />
                </span>

                {/* Animated Live Chapter Slot */}
                <span
                  key={`${chapter.index}-${chapter.label}`}
                  className="animate-chapter-slide flex items-center gap-2 pr-1"
                >
                  <span className="font-mono text-[11px] font-bold px-2 py-0.5 rounded-full bg-[#CAF0F8] text-[#03045E] dark:bg-[#0077B6]/40 dark:text-[#CAF0F8]">
                    {chapter.index}
                  </span>
                  <span className="font-display font-bold text-sm text-[var(--text-primary)] whitespace-nowrap">
                    {chapter.label}
                  </span>
                </span>

                {/* Command Shortcut Chip */}
                <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full font-mono text-[10px] font-semibold bg-[var(--bg-surface-soft)] text-[var(--accent-primary)] border border-[var(--border-strong)]">
                  ⌘K
                </span>
              </button>
            ) : (
              /* EXPANDED MAGNETIC ROUTE RAIL */
              <div className="flex items-center gap-1">
                {navigation.map((item) => {
                  const active = isActive(item.href);
                  return (
                    <Link
                      key={item.name}
                      href={item.href}
                      onMouseEnter={() => playHover()}
                      onClick={(e) => handleNavClick(e, item.href)}
                      className={`px-3.5 py-2 rounded-full text-sm font-semibold transition-all duration-200 focus-ring ${
                        active
                          ? "bg-[#0077B6] text-white dark:bg-[#00B4D8] dark:text-[#020520] shadow-ocean-sm"
                          : "text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:bg-[var(--bg-surface-hover)]"
                      }`}
                    >
                      {item.name}
                    </Link>
                  );
                })}

                <div className="w-px h-5 bg-[var(--border-strong)] mx-1" aria-hidden="true" />

                <button
                  type="button"
                  onClick={() => {
                    playClick();
                    setCommandOpen(true);
                  }}
                  aria-label="Open Command Navigator (Ctrl+K)"
                  title="Quick Jump (Ctrl+K)"
                  className="inline-flex items-center gap-1.5 px-3 py-2 rounded-full text-xs font-mono font-semibold bg-[#CAF0F8]/75 text-[#03045E] hover:bg-[#90E0EF] dark:bg-[#0077B6]/30 dark:text-[#CAF0F8] dark:hover:bg-[#0077B6]/50 transition-colors focus-ring cursor-pointer"
                >
                  <OceanCompassIcon className="w-4 h-4 text-[#0077B6] dark:text-[#00B4D8]" />
                  <span>⌘K</span>
                </button>
              </div>
            )}
          </nav>

          {/* RIGHT POD — Resume CTA + Theme Switcher */}
          <div className="pointer-events-auto ocean-pod rounded-2xl p-1.5 flex items-center gap-2">
            <button
              type="button"
              onClick={openResumeDrawer}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-semibold bg-[#03045E] text-white hover:bg-[#0077B6] dark:bg-[#00B4D8] dark:text-[#020520] dark:hover:bg-[#90E0EF] transition-all duration-200 shadow-ocean-sm focus-ring active:scale-95 cursor-pointer"
            >
              <DocumentTextIcon className="w-4 h-4" aria-hidden="true" />
              <span>Resume</span>
            </button>
            <ThemeSwitcher />
          </div>
        </div>
      </header>

      {/* ═══════════════════════════════════════════════════════════════
          MOBILE TOP MICRO-HEADER (< lg) — Zero Clutter Above the Fold
          ═══════════════════════════════════════════════════════════════ */}
      <header className="lg:hidden fixed top-3 inset-x-3 z-40 pointer-events-none">
        <div className="pointer-events-auto ocean-pod rounded-2xl px-3 py-2 flex items-center justify-between gap-2">
          <Link
            href="/"
            onClick={(e) => handleNavClick(e, "/")}
            className="flex items-center gap-2.5 focus-ring rounded-xl pr-1"
          >
            <span className="w-8 h-8 rounded-xl bg-gradient-to-br from-[#03045E] via-[#0077B6] to-[#00B4D8] text-white font-display font-extrabold text-xs flex items-center justify-center shadow-sm">
              ZT
            </span>
            <span className="font-display font-bold text-sm text-[var(--text-primary)]">
              Zahid
            </span>
          </Link>

          {/* Live Chapter Pill (taps open Command Sheet) */}
          <button
            type="button"
            onClick={() => {
              playClick();
              setCommandOpen(true);
            }}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#CAF0F8]/70 dark:bg-[#0077B6]/30 border border-[var(--border-strong)] text-xs font-semibold text-[#03045E] dark:text-[#CAF0F8] max-w-[165px] cursor-pointer focus-ring"
          >
            <span className="font-mono text-[10px] font-bold text-[#0077B6] dark:text-[#00B4D8]">
              {chapter.index}
            </span>
            <span className="truncate">{chapter.label}</span>
          </button>

          <ThemeSwitcher />
        </div>
      </header>

      {/* ═══════════════════════════════════════════════════════════════
          MOBILE THUMB-ZONE FLOATING BOTTOM ARC DOCK (< lg)
          ═══════════════════════════════════════════════════════════════ */}
      <nav
        aria-label="Mobile quick navigation"
        className="lg:hidden fixed bottom-3 inset-x-3 z-50 pointer-events-none"
      >
        <div className="pointer-events-auto max-w-[356px] mx-auto ocean-arc-dock rounded-full px-2 py-1.5 grid grid-cols-5 items-center gap-1">
          <Link
            href="/"
            onClick={(e) => handleNavClick(e, "/")}
            className={`flex flex-col items-center justify-center min-h-[44px] rounded-full text-[10px] font-semibold transition-colors ${
              isActive("/")
                ? "text-[#0077B6] dark:text-[#00B4D8] bg-[#CAF0F8]/60 dark:bg-[#0077B6]/25"
                : "text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
            }`}
          >
            <HomeIcon className="w-5 h-5" aria-hidden="true" />
            <span className="mt-0.5">Home</span>
          </Link>

          <Link
            href="/work"
            onClick={(e) => handleNavClick(e, "/work")}
            className={`flex flex-col items-center justify-center min-h-[44px] rounded-full text-[10px] font-semibold transition-colors ${
              isActive("/work")
                ? "text-[#0077B6] dark:text-[#00B4D8] bg-[#CAF0F8]/60 dark:bg-[#0077B6]/25"
                : "text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
            }`}
          >
            <BriefcaseIcon className="w-5 h-5" aria-hidden="true" />
            <span className="mt-0.5">Work</span>
          </Link>

          {/* RAISED CENTRAL OCEAN COMPASS HUB WITH LIVE DEPTH RING */}
          <div className="flex justify-center">
            <button
              type="button"
              onClick={() => {
                playClick();
                setCommandOpen(true);
              }}
              aria-label="Open Ocean Compass Navigation Menu"
              className="relative -mt-6 w-14 h-14 rounded-full bg-gradient-to-br from-[#03045E] via-[#0077B6] to-[#00B4D8] text-white shadow-ocean-lg flex items-center justify-center ring-4 ring-[var(--bg-base)] active:scale-95 transition-transform focus-ring cursor-pointer"
            >
              <svg
                className="absolute inset-0 w-14 h-14 -rotate-90 pointer-events-none"
                viewBox="0 0 28 28"
                aria-hidden="true"
              >
                <circle
                  cx="14"
                  cy="14"
                  r={RING_RADIUS}
                  fill="none"
                  stroke="rgba(202, 240, 248, 0.25)"
                  strokeWidth="1.5"
                />
                <circle
                  ref={mobileRingRef}
                  cx="14"
                  cy="14"
                  r={RING_RADIUS}
                  fill="none"
                  stroke="#CAF0F8"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                  strokeDasharray={RING_CIRCUMFERENCE}
                  strokeDashoffset={RING_CIRCUMFERENCE}
                />
              </svg>
              <OceanCompassIcon className="w-6 h-6 relative z-10" />
            </button>
          </div>

          <Link
            href="/blog"
            onClick={(e) => handleNavClick(e, "/blog")}
            className={`flex flex-col items-center justify-center min-h-[44px] rounded-full text-[10px] font-semibold transition-colors ${
              isActive("/blog")
                ? "text-[#0077B6] dark:text-[#00B4D8] bg-[#CAF0F8]/60 dark:bg-[#0077B6]/25"
                : "text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
            }`}
          >
            <BookOpenIcon className="w-5 h-5" aria-hidden="true" />
            <span className="mt-0.5">Blog</span>
          </Link>

          <button
            type="button"
            onClick={openResumeDrawer}
            className="flex flex-col items-center justify-center min-h-[44px] rounded-full text-[10px] font-semibold text-[var(--text-secondary)] hover:text-[var(--accent-primary)] transition-colors cursor-pointer"
          >
            <DocumentTextIcon className="w-5 h-5" aria-hidden="true" />
            <span className="mt-0.5">Resume</span>
          </button>
        </div>
      </nav>

      {/* Instant Ocean Command Sheet (⌘K / Compass Trigger) */}
      <OceanCommandSheet
        isOpen={commandOpen}
        onClose={() => setCommandOpen(false)}
        activeChapterLabel={`${chapter.index} · ${chapter.label}`}
      />
    </>
  );
}
