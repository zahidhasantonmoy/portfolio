"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Bars3Icon, XMarkIcon, DocumentTextIcon } from "@heroicons/react/24/outline";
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
  const { playClick, playHover } = useAudio();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 24);
    };
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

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
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${
        scrolled ? "py-2.5 px-3 sm:px-6" : "py-4 px-3 sm:px-6"
      }`}
    >
      <nav
        aria-label="Main navigation"
        className={`max-w-7xl mx-auto rounded-2xl transition-all duration-300 ${
          scrolled
            ? "glass-card shadow-ocean-md px-4 sm:px-5"
            : "bg-[var(--glass-bg)]/70 backdrop-blur-md border border-[var(--border)]/80 px-4 sm:px-5"
        }`}
      >
        <div className="flex items-center justify-between h-14 sm:h-16">
          {/* Brand Monogram & Wordmark */}
          <Link
            href="/"
            onClick={(e) => handleNavClick(e, "/")}
            onMouseEnter={() => playHover()}
            className="flex items-center gap-3 group focus-ring rounded-xl pr-2"
          >
            <span className="w-9 h-9 rounded-xl bg-gradient-to-br from-[#03045E] via-[#0077B6] to-[#00B4D8] text-white font-display font-extrabold text-sm flex items-center justify-center shadow-ocean-sm group-hover:scale-105 transition-transform">
              ZT
            </span>
            <div className="flex flex-col leading-none">
              <span className="font-display font-bold text-base sm:text-lg tracking-tight text-[var(--text-primary)]">
                Zahid Hasan
              </span>
              <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-[var(--accent-primary)] mt-0.5">
                Full-Stack &amp; AI
              </span>
            </div>
          </Link>

          {/* Desktop Navigation Links */}
          <div className="hidden lg:flex items-center gap-1 p-1 rounded-xl bg-[var(--bg-surface-soft)]/80 border border-[var(--border)]">
            {navigation.map((item) => {
              const active = isActive(item.href);
              return (
                <Link
                  key={item.name}
                  href={item.href}
                  onMouseEnter={() => playHover()}
                  onClick={(e) => handleNavClick(e, item.href)}
                  className={`px-3.5 py-2 rounded-lg text-sm font-semibold transition-all duration-200 focus-ring ${
                    active
                      ? "bg-[#0077B6] text-white dark:bg-[#00B4D8] dark:text-[#020520] shadow-sm"
                      : "text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:bg-[var(--bg-surface)]"
                  }`}
                >
                  {item.name}
                </Link>
              );
            })}
          </div>

          {/* Right Controls */}
          <div className="flex items-center gap-2 sm:gap-3">
            <button
              type="button"
              onClick={openResumeDrawer}
              className="hidden sm:inline-flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-semibold bg-[#03045E] text-white hover:bg-[#0077B6] dark:bg-[#00B4D8] dark:text-[#020520] dark:hover:bg-[#90E0EF] transition-all duration-200 shadow-ocean-sm focus-ring active:scale-95"
            >
              <DocumentTextIcon className="w-4 h-4" aria-hidden="true" />
              <span>Resume</span>
            </button>

            <ThemeSwitcher />

            {/* Mobile Menu Button */}
            <button
              type="button"
              onClick={() => {
                playClick();
                setIsOpen(!isOpen);
              }}
              className="lg:hidden inline-flex items-center justify-center w-10 h-10 rounded-xl border border-[var(--border-strong)] bg-[var(--bg-surface)] text-[var(--text-primary)] hover:border-[var(--accent-primary)] hover:text-[var(--accent-primary)] transition-colors focus-ring"
              aria-expanded={isOpen}
              aria-label="Toggle navigation menu"
            >
              {isOpen ? (
                <XMarkIcon className="w-5 h-5" aria-hidden="true" />
              ) : (
                <Bars3Icon className="w-5 h-5" aria-hidden="true" />
              )}
            </button>
          </div>
        </div>

        {/* Mobile Drawer */}
        {isOpen && (
          <div className="lg:hidden border-t border-[var(--border)] py-3 space-y-1">
            {navigation.map((item) => {
              const active = isActive(item.href);
              return (
                <Link
                  key={item.name}
                  href={item.href}
                  onClick={(e) => handleNavClick(e, item.href)}
                  className={`block px-3.5 py-2.5 rounded-xl text-base font-semibold transition-colors ${
                    active
                      ? "bg-[#0077B6] text-white dark:bg-[#00B4D8] dark:text-[#020520]"
                      : "text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:bg-[var(--bg-surface-hover)]"
                  }`}
                >
                  {item.name}
                </Link>
              );
            })}
            <div className="pt-2 border-t border-[var(--border)]">
              <button
                type="button"
                onClick={openResumeDrawer}
                className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl text-sm font-semibold bg-[#03045E] text-white hover:bg-[#0077B6] dark:bg-[#00B4D8] dark:text-[#020520] transition-colors"
              >
                <DocumentTextIcon className="w-4 h-4" aria-hidden="true" />
                <span>Request Resume &amp; Credentials</span>
              </button>
            </div>
          </div>
        )}
      </nav>
    </header>
  );
}
