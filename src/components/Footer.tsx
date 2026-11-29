"use client";

import React from 'react';
import Link from 'next/link';
import { FaGithub, FaLinkedin, FaFacebook, FaTwitter, FaMedium, FaDev, FaCoffee } from 'react-icons/fa';
import { FiArrowUpRight } from 'react-icons/fi';
import NewsletterSection from './NewsletterSection';

const socialLinks = [
  { href: 'https://github.com/zahidhasantonmoy', label: 'GitHub', icon: FaGithub },
  { href: 'https://www.linkedin.com/in/zahidhasantonmoy/', label: 'LinkedIn', icon: FaLinkedin },
  { href: 'https://x.com/zahidhasan_bd', label: 'X / Twitter', icon: FaTwitter },
  { href: 'https://medium.com/@zahidhasantonmoy', label: 'Medium', icon: FaMedium },
  { href: 'https://dev.to/zahidhasantonmoy', label: 'DEV.to', icon: FaDev },
  { href: 'https://www.facebook.com/zahidhasantonmoybd', label: 'Facebook', icon: FaFacebook },
  { href: 'https://buymeacoffee.com/zahidhasantonmoy', label: 'Buy Me a Coffee', icon: FaCoffee },
];

const Footer = () => {
  return (
    <>
      <NewsletterSection />

      <footer
        className="border-t border-[var(--border)] pt-16 pb-10"
        style={{ background: 'var(--bg-base)', color: 'var(--text-primary)' }}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-12 pb-14 border-b border-[var(--border)]">
            {/* Editorial Identity */}
            <div className="md:col-span-5 space-y-5">
              <div className="flex items-center gap-2.5">
                <span className="w-2.5 h-2.5 rounded-full bg-[var(--accent-primary)]" />
                <span className="font-display text-xl font-bold tracking-tight">
                  Zahid Hasan Tonmoy
                </span>
              </div>
              <p className="text-sm text-[var(--text-secondary)] leading-relaxed max-w-sm">
                MERN Full Stack Developer, Data Analyst &amp; AI Agent Developer based in Dhaka, Bangladesh — crafting resilient web applications and intelligent software.
              </p>
              <a
                href="mailto:zahidhasantonmoy.dev@gmail.com"
                className="inline-flex items-center gap-1.5 text-sm font-mono text-[var(--accent-primary)] hover:underline"
              >
                <span>zahidhasantonmoy.dev@gmail.com</span>
                <FiArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
              </a>
            </div>

            {/* Sitemap */}
            <div className="md:col-span-2">
              <h3 className="font-mono text-[11px] uppercase tracking-widest text-[var(--text-muted)] mb-4">
                Index
              </h3>
              <ul className="space-y-2.5 text-sm text-[var(--text-secondary)]">
                <li><Link href="/#projects" className="hover:text-[var(--text-primary)] transition-colors">Projects</Link></li>
                <li><Link href="/#skills" className="hover:text-[var(--text-primary)] transition-colors">Capabilities</Link></li>
                <li><Link href="/#about" className="hover:text-[var(--text-primary)] transition-colors">About</Link></li>
                <li><Link href="/work" className="hover:text-[var(--text-primary)] transition-colors">Case Studies</Link></li>
                <li><Link href="/services" className="hover:text-[var(--text-primary)] transition-colors">Services</Link></li>
                <li><Link href="/#contact" className="hover:text-[var(--text-primary)] transition-colors">Contact</Link></li>
              </ul>
            </div>

            {/* Publications */}
            <div className="md:col-span-2">
              <h3 className="font-mono text-[11px] uppercase tracking-widest text-[var(--text-muted)] mb-4">
                Writing
              </h3>
              <ul className="space-y-2.5 text-sm text-[var(--text-secondary)]">
                <li><Link href="/blog" className="hover:text-[var(--text-primary)] transition-colors">Blog (EN)</Link></li>
                <li><Link href="/bn/blog" className="hover:text-[var(--text-primary)] transition-colors">বাংলা ব্লগ</Link></li>
                <li><Link href="/journal" className="hover:text-[var(--text-primary)] transition-colors">Dev Journal</Link></li>
                <li><Link href="/newsletter" className="hover:text-[var(--text-primary)] transition-colors">Newsletter</Link></li>
                <li><Link href="/links" className="hover:text-[var(--text-primary)] transition-colors">Social Hub</Link></li>
                <li><a href="/rss.xml" className="hover:text-[var(--text-primary)] transition-colors">RSS Feed</a></li>
              </ul>
            </div>

            {/* Socials */}
            <div className="md:col-span-3">
              <h3 className="font-mono text-[11px] uppercase tracking-widest text-[var(--text-muted)] mb-4">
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
                    className="w-9 h-9 rounded-lg border border-[var(--border)] bg-[var(--bg-surface)] inline-flex items-center justify-center text-[var(--text-secondary)] hover:text-[var(--accent-primary)] hover:border-[var(--accent-primary)] transition-colors focus-ring"
                  >
                    <Icon size={15} aria-hidden="true" />
                  </a>
                ))}
              </div>
            </div>
          </div>

          <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs font-mono text-[var(--text-muted)]">
            <p>&copy; {new Date().getFullYear()} Zahid Hasan Tonmoy</p>
            <p>Dhaka, Bangladesh &middot; Remote Worldwide</p>
          </div>
        </div>
      </footer>
    </>
  );
};

export default Footer;
