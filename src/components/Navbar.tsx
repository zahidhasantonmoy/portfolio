"use client";

import { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Bars3Icon,
  XMarkIcon,
  DocumentTextIcon,
  SparklesIcon,
} from "@heroicons/react/24/outline";
import ThemeSwitcher from "./ThemeSwitcher";
import { useAudio } from "@/hooks/useAudio";

const navigation = [
  { name: "Home", href: "/" },
  { name: "About", href: "/#about" },
  { name: "Work", href: "/work" },
  { name: "Services", href: "/services" },
  { name: "Blog", href: "/blog" },
  { name: "Contact", href: "/#contact" },
];

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname();
  const navRef = useRef<HTMLElement | null>(null);
  const { playClick, playHover } = useAudio();

  const isHomeHeroOverlay = pathname === "/" && !scrolled;

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 36);
    };
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Close mobile drawer on Escape or outside click (WCAG 2.2 keyboard/focus hygiene)
  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setIsOpen(false);
    };
    const onPointerDown = (e: MouseEvent) => {
      if (navRef.current && !navRef.current.contains(e.target as Node)) {
        setIsOpen(false);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    document.addEventListener("mousedown", onPointerDown);
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      document.removeEventListener("mousedown", onPointerDown);
    };
  }, [isOpen]);

  const handleNavClick = (e: React.MouseEvent, href: string) => {
    playClick();
    setIsOpen(false);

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
          window.history.pushState(null, "", href.replace("/", ""));
        }
      }
    }
  };

  const openResumeDrawer = () => {
    playClick();
    setIsOpen(false);
    window.dispatchEvent(new CustomEvent("open-resume-drawer"));
  };

  const isActive = (href: string) => {
    if (href === "/") return pathname === "/";
    if (href.startsWith("/#")) return false;
    return pathname === href || pathname?.startsWith(`${href}/`);
  };

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-[padding] duration-300 ease-out ${
        scrolled ? "py-2.5 px-3 sm:px-6" : "py-3.5 sm:py-4 px-3 sm:px-6"
      }`}
    >
      <nav
        ref={navRef}
        aria-label="Main navigation"
        className={`max-w-7xl mx-auto rounded-2xl transition-all duration-300 px-3.5 sm:px-5 ${
          isHomeHeroOverlay
            ? "cinema-glass"
            : scrolled
            ? "bg-[#030712]/88 dark:bg-[#030712]/90 backdrop-blur-xl border border-[#22d3ee]/25 shadow-[0_18px_42px_-18px_rgba(3,7,18,0.75)]"
            : "bg-[#030712]/82 backdrop-blur-xl border border-[#22d3ee]/22 shadow-ocean-md"
        }`}
      >
        <div className="flex items-center justify-between h-14 sm:h-16 gap-3">
          {/* Brand Crest & Positioning */}
          <Link
            href="/"
            onClick={(e) => handleNavClick(e, "/")}
            onMouseEnter={() => playHover()}
            className="flex items-center gap-3 group focus-ring rounded-xl pr-2 min-h-[44px]"
          >
            <span className="relative w-9 h-9 rounded-xl bg-gradient-to-br from-[#030712] via-[#0c1a33] to-[#030712] border border-[#22d3ee]/45 text-[#22d3ee] font-display font-extrabold text-sm flex items-center justify-center shadow-[0_0_20px_-4px_rgba(34,211,238,0.45)] group-hover:scale-105 group-hover:border-[#22d3ee] transition-transform duration-200">
              ZT
            </span>
            <div className="flex flex-col leading-none">
              <span className="font-display font-bold text-base sm:text-lg tracking-tight text-white">
                Zahid Hasan
              </span>
              <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#22d3ee] mt-0.5">
                AI Engineer · Full-Stack
              </span>
            </div>
          </Link>

          {/* Desktop Navigation Pill Rail */}
          <div className="hidden lg:flex items-center gap-1 p-1 rounded-xl bg-white/[0.04] border border-[#22d3ee]/15">
            {navigation.map((item) => {
              const active = isActive(item.href);
              return (
                <Link
                  key={item.name}
                  href={item.href}
                  onMouseEnter={() => playHover()}
                  onClick={(e) => handleNavClick(e, item.href)}
                  className={`relative px-3.5 py-2 rounded-lg text-sm font-semibold transition-all duration-200 focus-ring ${
                    active
                      ? "bg-[#22d3ee] text-[#030712] shadow-[0_0_18px_-4px_rgba(34,211,238,0.6)]"
                      : "text-slate-300 hover:text-white hover:bg-white/[0.07]"
                  }`}
                >
                  {item.name}
                </Link>
              );
            })}
          </div>

          {/* Right Controls */}
          <div className="flex items-center gap-2 sm:gap-2.5">
            <button
              type="button"
              onClick={openResumeDrawer}
              className="hidden sm:inline-flex items-center gap-2 min-h-[40px] px-4 py-2 rounded-xl text-sm font-bold bg-[#22d3ee] text-[#030712] hover:bg-[#67e8f9] transition-all duration-200 shadow-[0_0_22px_-6px_rgba(34,211,238,0.65)] focus-ring active:scale-95 cursor-pointer"
            >
              <DocumentTextIcon className="w-4 h-4" aria-hidden="true" />
              <span>Resume</span>
            </button>

            <div className="flex items-center">
              <ThemeSwitcher />
            </div>

            {/* Mobile Menu Toggle (44x44 touch target) */}
            <button
              type="button"
              onClick={() => {
                playClick();
                setIsOpen((prev) => !prev);
              }}
              aria-expanded={isOpen}
              aria-controls="mobile-nav-drawer"
              aria-label={isOpen ? "Close navigation menu" : "Open navigation menu"}
              className="lg:hidden inline-flex items-center justify-center w-11 h-11 rounded-xl border border-[#22d3ee]/30 bg-white/[0.05] text-slate-100 hover:border-[#22d3ee] hover:text-[#22d3ee] transition-colors focus-ring cursor-pointer"
            >
              {isOpen ? (
                <XMarkIcon className="w-5 h-5" aria-hidden="true" />
              ) : (
                <Bars3Icon className="w-5 h-5" aria-hidden="true" />
              )}
            </button>
          </div>
        </div>

        {/* Mobile Glassmorphism Drawer */}
        {isOpen && (
          <div
            id="mobile-nav-drawer"
            className="lg:hidden border-t border-[#22d3ee]/20 py-3 space-y-1.5"
          >
            <div className="flex items-center gap-2 px-3 py-1.5 text-[11px] font-mono uppercase tracking-wider text-[#22d3ee]">
              <SparklesIcon className="w-3.5 h-3.5" aria-hidden="true" />
              <span>AI Engineer &amp; Full-Stack Developer</span>
            </div>

            {navigation.map((item) => {
              const active = isActive(item.href);
              return (
                <Link
                  key={item.name}
                  href={item.href}
                  onClick={(e) => handleNavClick(e, item.href)}
                  className={`flex items-center min-h-[44px] px-3.5 py-2.5 rounded-xl text-base font-semibold transition-colors ${
                    active
                      ? "bg-[#22d3ee] text-[#030712]"
                      : "text-slate-200 hover:text-white hover:bg-white/[0.07]"
                  }`}
                >
                  {item.name}
                </Link>
              );
            })}

            <div className="pt-2.5 border-t border-[#22d3ee]/15 grid grid-cols-1 gap-2">
              <button
                type="button"
                onClick={openResumeDrawer}
                className="cinema-cta-primary w-full text-sm cursor-pointer"
              >
                <DocumentTextIcon className="w-4 h-4" aria-hidden="true" />
                <span>Request Resume &amp; CV</span>
              </button>
            </div>
          </div>
        )}
      </nav>
    </header>
  );
}
