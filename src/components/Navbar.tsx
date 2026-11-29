'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { usePathname } from 'next/navigation';
import { motion, AnimatePresence } from 'framer-motion';
import { FiArrowUpRight, FiMenu, FiX } from 'react-icons/fi';
import ThemeSwitcher from './ThemeSwitcher';
import { useAudio } from '@/hooks/useAudio';

const navigation = [
  { name: 'Projects', href: '/#projects' },
  { name: 'Stack', href: '/#skills' },
  { name: 'About', href: '/#about' },
  { name: 'Work', href: '/work' },
  { name: 'Services', href: '/services' },
  { name: 'Blog', href: '/blog' },
];

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [hoveredItem, setHoveredItem] = useState<string | null>(null);
  const pathname = usePathname();
  const { playClick, playHover } = useAudio();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    setIsOpen(false);
  }, [pathname]);

  const handleNavClick = (e: React.MouseEvent, href: string) => {
    playClick();
    setIsOpen(false);

    if (pathname === '/') {
      if (href === '/') {
        e.preventDefault();
        window.scrollTo({ top: 0, behavior: 'smooth' });
      } else if (href.startsWith('/#')) {
        e.preventDefault();
        const id = href.replace('/#', '');
        const el = document.getElementById(id);
        if (el) {
          el.scrollIntoView({ behavior: 'smooth' });
          window.history.pushState(null, '', href.replace('/', ''));
        }
      }
    }
  };

  const isActive = (href: string) => {
    if (href.startsWith('/#')) return false;
    return pathname === href || pathname?.startsWith(`${href}/`) || pathname?.startsWith(`/bn${href}`);
  };

  return (
    <header className="fixed top-0 inset-x-0 z-50 pointer-events-none px-3 sm:px-6 pt-3 sm:pt-4">
      <motion.nav
        initial={{ y: -24, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
        aria-label="Main navigation"
        className={`pointer-events-auto mx-auto transition-all duration-300 rounded-2xl border ${
          scrolled
            ? 'max-w-5xl bg-[var(--glass-bg)] backdrop-blur-2xl border-[var(--border-strong)] shadow-[0_16px_40px_-16px_rgba(0,0,0,0.45)]'
            : 'max-w-6xl bg-[var(--glass-bg)]/80 backdrop-blur-xl border-[var(--border)] shadow-[0_10px_30px_-15px_rgba(0,0,0,0.28)]'
        }`}
        style={{
          boxShadow: scrolled
            ? '0 16px 40px -16px rgba(0,0,0,0.45), inset 0 1px 0 rgba(255,255,255,0.08)'
            : '0 8px 28px -14px rgba(0,0,0,0.25), inset 0 1px 0 rgba(255,255,255,0.06)',
        }}
      >
        <div className="px-3 sm:px-4 h-14 sm:h-[60px] flex items-center justify-between gap-3">
          {/* LEFT — Real Human Identity Pill */}
          <Link
            href="/"
            onClick={(e) => handleNavClick(e, '/')}
            onMouseEnter={() => playHover()}
            className="flex items-center gap-2.5 group focus-ring rounded-xl pr-2"
          >
            <div className="relative w-9 h-9 rounded-full overflow-hidden ring-2 ring-[var(--border-strong)] group-hover:ring-[var(--accent-primary)] transition-all flex-shrink-0">
              <Image
                src="/images/portrait-cafe.jpg"
                alt="Zahid Hasan Tonmoy"
                fill
                sizes="36px"
                priority
                className="object-cover object-top"
              />
            </div>
            <div className="leading-tight">
              <div className="flex items-center gap-1.5">
                <span className="font-display text-sm sm:text-[15px] font-bold tracking-tight text-[var(--text-primary)]">
                  Zahid Tonmoy
                </span>
                <span
                  title="Available for work"
                  className="relative flex h-2 w-2 flex-shrink-0"
                >
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[var(--accent-primary)] opacity-75" />
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-[var(--accent-primary)]" />
                </span>
              </div>
              <p className="hidden sm:block font-mono text-[10px] text-[var(--text-muted)] tracking-wide">
                Full-Stack &amp; AI Engineer
              </p>
            </div>
          </Link>

          {/* CENTER — Sliding Pill Navigation Dock */}
          <div
            className="hidden md:flex items-center gap-0.5 px-1.5 py-1 rounded-xl bg-[var(--bg-surface)]/65 border border-[var(--border)]"
            onMouseLeave={() => setHoveredItem(null)}
          >
            {navigation.map((item) => {
              const active = isActive(item.href);
              const isHighlighted = hoveredItem === item.name || (!hoveredItem && active);

              return (
                <Link
                  key={item.name}
                  href={item.href}
                  onMouseEnter={() => {
                    setHoveredItem(item.name);
                    playHover();
                  }}
                  onClick={(e) => handleNavClick(e, item.href)}
                  className={`relative px-3.5 py-1.5 rounded-lg text-[13px] font-medium transition-colors duration-150 focus-ring ${
                    active || hoveredItem === item.name
                      ? 'text-[var(--text-primary)]'
                      : 'text-[var(--text-secondary)]'
                  }`}
                >
                  {isHighlighted && (
                    <motion.span
                      layoutId="navbar-active-pill"
                      transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                      className="absolute inset-0 rounded-lg bg-[var(--bg-surface-elevated)] border border-[var(--border-strong)] -z-10"
                    />
                  )}
                  <span className="relative z-10 flex items-center gap-1.5">
                    {active && (
                      <span className="w-1.5 h-1.5 rounded-full bg-[var(--accent-primary)]" />
                    )}
                    {item.name}
                  </span>
                </Link>
              );
            })}
          </div>

          {/* RIGHT — Theme Switcher + Primary Hire CTA + Mobile Trigger */}
          <div className="flex items-center gap-2">
            <ThemeSwitcher />

            <Link
              href="/#contact"
              onClick={(e) => handleNavClick(e, '/#contact')}
              className="hidden sm:inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-semibold transition-all duration-200 hover:-translate-y-0.5 focus-ring"
              style={{
                background: 'var(--accent-primary)',
                color: 'var(--accent-on-primary)',
                boxShadow: '0 6px 20px -8px var(--glow-primary)',
              }}
            >
              <span>Hire Me</span>
              <FiArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
            </Link>

            <button
              type="button"
              onClick={() => setIsOpen(!isOpen)}
              aria-expanded={isOpen}
              aria-label={isOpen ? 'Close navigation menu' : 'Open navigation menu'}
              className="md:hidden inline-flex items-center justify-center w-9 h-9 rounded-xl border border-[var(--border)] bg-[var(--bg-surface)] text-[var(--text-secondary)] hover:text-[var(--text-primary)] transition-colors focus-ring"
            >
              {isOpen ? <FiX className="w-4 h-4" /> : <FiMenu className="w-4 h-4" />}
            </button>
          </div>
        </div>

        {/* MOBILE FLOATING SHEET DRAWER */}
        <AnimatePresence>
          {isOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.22, ease: 'easeInOut' }}
              className="md:hidden overflow-hidden border-t border-[var(--border)]"
            >
              <div className="px-4 py-4 space-y-1">
                {navigation.map((item, idx) => {
                  const active = isActive(item.href);
                  return (
                    <Link
                      key={item.name}
                      href={item.href}
                      onClick={(e) => handleNavClick(e, item.href)}
                      className={`flex items-center justify-between px-3 py-2.5 rounded-xl text-sm font-medium transition-colors ${
                        active
                          ? 'bg-[var(--accent-soft)] text-[var(--accent-primary)] font-semibold'
                          : 'text-[var(--text-primary)] hover:bg-[var(--bg-surface-elevated)]'
                      }`}
                    >
                      <span>{item.name}</span>
                      <span className="font-mono text-[11px] text-[var(--text-muted)]">
                        0{idx + 1}
                      </span>
                    </Link>
                  );
                })}

                <div className="pt-3 mt-2 border-t border-[var(--border)] flex items-center justify-between gap-3">
                  <span className="font-mono text-[11px] text-[var(--accent-primary)] flex items-center gap-1.5">
                    <span className="w-2 h-2 rounded-full bg-[var(--accent-primary)]" />
                    Available for work
                  </span>
                  <Link
                    href="/#contact"
                    onClick={(e) => handleNavClick(e, '/#contact')}
                    className="btn-primary px-4 py-2 text-xs"
                  >
                    <span>Hire Me</span>
                    <FiArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </Link>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.nav>
    </header>
  );
}
