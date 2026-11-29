'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { motion, AnimatePresence } from 'framer-motion';
import { Bars3Icon, XMarkIcon } from '@heroicons/react/24/outline';
import { FiArrowUpRight } from 'react-icons/fi';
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
  const pathname = usePathname();
  const { playClick, playHover } = useAudio();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 18);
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
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-[var(--glass-bg)] backdrop-blur-xl border-b border-[var(--border)]'
          : 'bg-transparent border-b border-transparent'
      }`}
    >
      <nav aria-label="Main navigation" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Brand Monogram + Name */}
          <Link
            href="/"
            onClick={(e) => handleNavClick(e, '/')}
            onMouseEnter={() => playHover()}
            className="flex items-center gap-2.5 group focus-ring rounded-md"
          >
            <span className="w-2 h-2 rounded-full bg-[var(--accent-primary)] transition-transform duration-200 group-hover:scale-125" />
            <span className="font-display text-base font-bold tracking-tight text-[var(--text-primary)]">
              Zahid Tonmoy
            </span>
            <span className="hidden sm:inline font-mono text-[11px] text-[var(--text-muted)]">
              / dev
            </span>
          </Link>

          {/* Desktop Typographic Navigation (Clean, zero pill clutter) */}
          <div className="hidden md:flex items-center gap-7">
            {navigation.map((item) => {
              const active = isActive(item.href);
              return (
                <Link
                  key={item.name}
                  href={item.href}
                  onMouseEnter={() => playHover()}
                  onClick={(e) => handleNavClick(e, item.href)}
                  className={`relative py-1 text-[13.5px] font-medium transition-colors duration-200 focus-ring ${
                    active
                      ? 'text-[var(--text-primary)]'
                      : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                  }`}
                >
                  {item.name}
                  {active && (
                    <span className="absolute -bottom-1 left-0 right-0 h-[1.5px] bg-[var(--accent-primary)]" />
                  )}
                </Link>
              );
            })}
          </div>

          {/* Right Utilities */}
          <div className="flex items-center gap-3">
            <Link
              href="/#contact"
              onClick={(e) => handleNavClick(e, '/#contact')}
              className="hidden sm:inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg text-xs font-semibold border border-[var(--border-strong)] text-[var(--text-primary)] hover:border-[var(--accent-primary)] hover:text-[var(--accent-primary)] transition-colors focus-ring"
            >
              <span>Let&apos;s Talk</span>
              <FiArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
            </Link>

            <ThemeSwitcher />

            <button
              type="button"
              onClick={() => setIsOpen(!isOpen)}
              aria-expanded={isOpen}
              aria-label={isOpen ? 'Close main menu' : 'Open main menu'}
              className="md:hidden inline-flex items-center justify-center w-9 h-9 rounded-lg border border-[var(--border)] bg-[var(--bg-surface)] text-[var(--text-secondary)] hover:text-[var(--text-primary)] transition-colors focus-ring"
            >
              {isOpen ? (
                <XMarkIcon className="h-5 w-5" aria-hidden="true" />
              ) : (
                <Bars3Icon className="h-5 w-5" aria-hidden="true" />
              )}
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.2 }}
            className="md:hidden overflow-hidden border-b border-[var(--border)] bg-[var(--bg-base)]/95 backdrop-blur-xl"
          >
            <div className="px-5 py-5 space-y-1">
              {navigation.map((item, idx) => {
                const active = isActive(item.href);
                return (
                  <Link
                    key={item.name}
                    href={item.href}
                    onClick={(e) => handleNavClick(e, item.href)}
                    className={`flex items-center justify-between py-3 border-b border-[var(--border)] text-base font-medium transition-colors ${
                      active ? 'text-[var(--accent-primary)]' : 'text-[var(--text-primary)]'
                    }`}
                  >
                    <span>{item.name}</span>
                    <span className="font-mono text-xs text-[var(--text-muted)]">
                      0{idx + 1}
                    </span>
                  </Link>
                );
              })}
              <div className="pt-4">
                <Link
                  href="/#contact"
                  onClick={(e) => handleNavClick(e, '/#contact')}
                  className="btn-primary w-full"
                >
                  <span>Start a Conversation</span>
                  <FiArrowUpRight className="w-4 h-4" aria-hidden="true" />
                </Link>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
