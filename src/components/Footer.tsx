"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  FaGithub,
  FaLinkedin,
  FaFacebook,
  FaTwitter,
  FaMedium,
  FaDev,
  FaCoffee,
} from "react-icons/fa";
import {
  FiArrowUp,
  FiArrowUpRight,
  FiCheck,
  FiCopy,
  FiRss,
} from "react-icons/fi";
import toast from "react-hot-toast";
import NewsletterSection from "./NewsletterSection";
import { useAudio } from "@/hooks/useAudio";

const EMAIL = "zahidhasantonmoy.dev@gmail.com";

const socialLinks = [
  { href: "https://github.com/zahidhasantonmoy", label: "GitHub", icon: FaGithub },
  { href: "https://www.linkedin.com/in/zahidhasantonmoy/", label: "LinkedIn", icon: FaLinkedin },
  { href: "https://x.com/zahidhasan_bd", label: "X / Twitter", icon: FaTwitter },
  { href: "https://medium.com/@zahidhasantonmoy", label: "Medium", icon: FaMedium },
  { href: "https://dev.to/zahidhasantonmoy", label: "DEV.to", icon: FaDev },
  { href: "https://www.facebook.com/zahidhasantonmoybd", label: "Facebook", icon: FaFacebook },
  { href: "https://buymeacoffee.com/zahidhasantonmoy", label: "Buy Me a Coffee", icon: FaCoffee },
];

const Footer = () => {
  const [copied, setCopied] = useState(false);
  const { playClick } = useAudio();

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(EMAIL);
      setCopied(true);
      playClick();
      toast.success("Email copied");
      setTimeout(() => setCopied(false), 2000);
    } catch {
      toast.error("Unable to copy email");
    }
  };

  const scrollToTop = () => {
    playClick();
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <>
      <NewsletterSection />

      <footer
        className="border-t border-[var(--border)] pt-16 pb-10 relative overflow-x-clip"
        style={{ background: "var(--bg-base)", color: "var(--text-primary)" }}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Top Signature Row */}
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 pb-12 border-b border-[var(--border)]">
            <div className="flex items-center gap-4">
              <div className="relative w-12 h-12 rounded-2xl overflow-hidden border border-[var(--border-strong)] flex-shrink-0">
                <img
                  src="/images/portrait-cafe.jpg"
                  alt="Zahid Hasan Tonmoy"
                  className="w-full h-full object-cover"
                />
              </div>
              <div>
                <div className="flex flex-wrap items-center gap-2.5">
                  <span className="font-display text-xl font-bold tracking-tight text-[var(--text-primary)]">
                    Zahid Hasan Tonmoy
                  </span>
                  <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full font-mono text-[10px] uppercase tracking-wider bg-[var(--accent-soft)] text-[var(--accent-primary)] font-semibold">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                    <span>Available</span>
                  </span>
                </div>
                <p className="text-xs sm:text-sm text-[var(--text-secondary)] mt-0.5">
                  MERN Full Stack Developer · Data Analyst · AI Agent Developer
                </p>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-2.5">
              <button
                type="button"
                onClick={handleCopyEmail}
                className="btn-ghost px-3.5 py-2 text-xs font-mono"
              >
                {copied ? (
                  <FiCheck className="w-3.5 h-3.5 text-[var(--accent-primary)]" aria-hidden="true" />
                ) : (
                  <FiCopy className="w-3.5 h-3.5" aria-hidden="true" />
                )}
                <span>{copied ? "Copied Email" : EMAIL}</span>
              </button>

              <button
                type="button"
                onClick={scrollToTop}
                aria-label="Scroll back to top"
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl border border-[var(--border-strong)] bg-[var(--bg-surface)] text-xs font-mono text-[var(--text-secondary)] hover:text-[var(--accent-primary)] hover:border-[var(--accent-primary)] transition-colors focus-ring cursor-pointer"
              >
                <span>Top</span>
                <FiArrowUp className="w-3.5 h-3.5" aria-hidden="true" />
              </button>
            </div>
          </div>

          {/* 4-Column Architectural Sitemap */}
          <div className="grid grid-cols-2 md:grid-cols-12 gap-10 py-12 border-b border-[var(--border)]">
            {/* Homepage Index */}
            <div className="col-span-1 md:col-span-3">
              <h3 className="font-mono text-[11px] uppercase tracking-widest text-[var(--text-muted)] mb-4">
                Sections
              </h3>
              <ul className="space-y-2.5 text-sm text-[var(--text-secondary)]">
                <li>
                  <Link href="/#about" className="hover:text-[var(--text-primary)] transition-colors">
                    01 · About &amp; Craft
                  </Link>
                </li>
                <li>
                  <Link href="/#projects" className="hover:text-[var(--text-primary)] transition-colors">
                    02 · Selected Work
                  </Link>
                </li>
                <li>
                  <Link href="/#skills" className="hover:text-[var(--text-primary)] transition-colors">
                    03 · Technical Stack
                  </Link>
                </li>
                <li>
                  <Link href="/#github" className="hover:text-[var(--text-primary)] transition-colors">
                    04 · GitHub Activity
                  </Link>
                </li>
                <li>
                  <Link href="/#achievements" className="hover:text-[var(--text-primary)] transition-colors">
                    05 · Recognition
                  </Link>
                </li>
                <li>
                  <Link href="/#timeline" className="hover:text-[var(--text-primary)] transition-colors">
                    06 · Timeline
                  </Link>
                </li>
              </ul>
            </div>

            {/* Work & Services */}
            <div className="col-span-1 md:col-span-3">
              <h3 className="font-mono text-[11px] uppercase tracking-widest text-[var(--text-muted)] mb-4">
                Work &amp; Services
              </h3>
              <ul className="space-y-2.5 text-sm text-[var(--text-secondary)]">
                <li>
                  <Link href="/work" className="hover:text-[var(--text-primary)] transition-colors">
                    Case Studies
                  </Link>
                </li>
                <li>
                  <Link
                    href="/work/jerseyvault"
                    className="hover:text-[var(--text-primary)] transition-colors"
                  >
                    Jerseyvault Study
                  </Link>
                </li>
                <li>
                  <Link href="/services" className="hover:text-[var(--text-primary)] transition-colors">
                    Services &amp; Packages
                  </Link>
                </li>
                <li>
                  <Link href="/journal" className="hover:text-[var(--text-primary)] transition-colors">
                    Dev Journal
                  </Link>
                </li>
                <li>
                  <Link href="/#contact" className="hover:text-[var(--text-primary)] transition-colors">
                    Start an Inquiry
                  </Link>
                </li>
              </ul>
            </div>

            {/* Publications */}
            <div className="col-span-1 md:col-span-3">
              <h3 className="font-mono text-[11px] uppercase tracking-widest text-[var(--text-muted)] mb-4">
                Writing
              </h3>
              <ul className="space-y-2.5 text-sm text-[var(--text-secondary)]">
                <li>
                  <Link href="/blog" className="hover:text-[var(--text-primary)] transition-colors">
                    Blog (English)
                  </Link>
                </li>
                <li>
                  <Link href="/bn/blog" className="hover:text-[var(--text-primary)] transition-colors">
                    বাংলা ব্লগ
                  </Link>
                </li>
                <li>
                  <Link
                    href="/newsletter"
                    className="hover:text-[var(--text-primary)] transition-colors"
                  >
                    Newsletter Archive
                  </Link>
                </li>
                <li>
                  <Link href="/links" className="hover:text-[var(--text-primary)] transition-colors">
                    Social Links Hub
                  </Link>
                </li>
                <li>
                  <a
                    href="/rss.xml"
                    className="inline-flex items-center gap-1.5 hover:text-[var(--text-primary)] transition-colors"
                  >
                    <FiRss className="w-3.5 h-3.5 text-[var(--accent-primary)]" aria-hidden="true" />
                    <span>RSS Feed</span>
                  </a>
                </li>
              </ul>
            </div>

            {/* Elsewhere / Socials */}
            <div className="col-span-1 md:col-span-3 space-y-4">
              <h3 className="font-mono text-[11px] uppercase tracking-widest text-[var(--text-muted)]">
                Elsewhere
              </h3>
              <div className="flex flex-wrap gap-2">
                {socialLinks.map(({ href, label, icon: Icon }) => (
                  <a
                    key={href}
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={label}
                    title={label}
                    className="w-9 h-9 rounded-xl border border-[var(--border)] bg-[var(--bg-surface)] inline-flex items-center justify-center text-[var(--text-secondary)] hover:text-[var(--accent-primary)] hover:border-[var(--accent-primary)] transition-all hover:-translate-y-0.5 focus-ring"
                  >
                    <Icon size={15} aria-hidden="true" />
                  </a>
                ))}
              </div>
              <a
                href={`mailto:${EMAIL}`}
                className="inline-flex items-center gap-1 font-mono text-xs text-[var(--accent-primary)] hover:underline pt-1"
              >
                <span>Direct email</span>
                <FiArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
              </a>
            </div>
          </div>

          {/* Subtle Oversized Editorial Wordmark */}
          <div aria-hidden="true" className="py-8 select-none overflow-hidden">
            <p className="font-display font-bold uppercase tracking-[-0.04em] text-center leading-none text-[clamp(2.2rem,8.4vw,6.8rem)] text-[var(--text-primary)] opacity-[0.06]">
              ZAHID HASAN TONMOY
            </p>
          </div>

          {/* Bottom Colophon */}
          <div className="pt-6 border-t border-[var(--border)] flex flex-col sm:flex-row items-center justify-between gap-3 text-xs font-mono text-[var(--text-muted)]">
            <p>&copy; {new Date().getFullYear()} Zahid Hasan Tonmoy. All rights reserved.</p>
            <p>Dhaka, Bangladesh (GMT+6) &middot; Remote Worldwide</p>
          </div>
        </div>
      </footer>
    </>
  );
};

export default Footer;
