"use client";

import React from 'react';
import Link from 'next/link';
import { FaGithub, FaLinkedin, FaFacebook, FaTwitter, FaMedium, FaDev, FaCoffee } from 'react-icons/fa';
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
        className="border-t border-[var(--border)] pt-14 pb-10"
        style={{ background: 'var(--bg-surface)', color: 'var(--text-primary)' }}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-10 border-b border-[var(--border)]">
            {/* Brand Column */}
            <div className="md:col-span-5 space-y-4">
              <Link href="/" className="inline-flex items-center gap-2.5 focus-ring rounded-lg">
                <span
                  className="w-8 h-8 rounded-lg flex items-center justify-center text-xs font-bold text-white"
                  style={{ background: 'linear-gradient(135deg, var(--accent-primary), var(--accent-secondary))' }}
                >
                  ZT
                </span>
                <span className="text-lg font-bold tracking-tight text-[var(--text-primary)]">
                  Zahid Hasan Tonmoy
                </span>
              </Link>
              <p className="text-sm text-[var(--text-secondary)] leading-relaxed max-w-sm">
                MERN Full Stack Developer, Data Analyst &amp; AI Agent Developer based in Dhaka, Bangladesh — building scalable web applications and intelligent software.
              </p>
              <div className="flex flex-wrap items-center gap-2 pt-1">
                {socialLinks.map(({ href, label, icon: Icon }) => (
                  <a
                    key={href}
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={label}
                    title={label}
                    className="w-9 h-9 rounded-xl border border-[var(--border)] bg-[var(--bg-base)] inline-flex items-center justify-center text-[var(--text-secondary)] hover:text-[var(--accent-primary)] hover:border-[var(--accent-primary)] transition-colors focus-ring"
                  >
                    <Icon size={16} aria-hidden="true" />
                  </a>
                ))}
              </div>
            </div>

            {/* Explore Column */}
            <div className="md:col-span-3">
              <h3 className="text-xs font-semibold uppercase tracking-wider text-[var(--text-muted)] mb-4">
                Navigation
              </h3>
              <ul className="space-y-2.5 text-sm text-[var(--text-secondary)]">
                <li><Link href="/#about" className="hover:text-[var(--accent-primary)] transition-colors">About Me</Link></li>
                <li><Link href="/#skills" className="hover:text-[var(--accent-primary)] transition-colors">Skills &amp; Stack</Link></li>
                <li><Link href="/#projects" className="hover:text-[var(--accent-primary)] transition-colors">Featured Projects</Link></li>
                <li><Link href="/work" className="hover:text-[var(--accent-primary)] transition-colors">Case Studies</Link></li>
                <li><Link href="/services" className="hover:text-[var(--accent-primary)] transition-colors">Services</Link></li>
                <li><Link href="/#contact" className="hover:text-[var(--accent-primary)] transition-colors">Contact</Link></li>
              </ul>
            </div>

            {/* Content & Resources Column */}
            <div className="md:col-span-4">
              <h3 className="text-xs font-semibold uppercase tracking-wider text-[var(--text-muted)] mb-4">
                Writing &amp; Resources
              </h3>
              <ul className="space-y-2.5 text-sm text-[var(--text-secondary)]">
                <li><Link href="/blog" className="hover:text-[var(--accent-primary)] transition-colors">Technical Blog (EN)</Link></li>
                <li><Link href="/bn/blog" className="hover:text-[var(--accent-primary)] transition-colors">বাংলা ব্লগ (BN)</Link></li>
                <li><Link href="/journal" className="hover:text-[var(--accent-primary)] transition-colors">Development Journal</Link></li>
                <li><Link href="/links" className="hover:text-[var(--accent-primary)] transition-colors">Social Hub &amp; Links</Link></li>
                <li><Link href="/newsletter" className="hover:text-[var(--accent-primary)] transition-colors">Newsletter Archive</Link></li>
                <li><a href="/rss.xml" className="hover:text-[var(--accent-primary)] transition-colors">RSS Feed</a></li>
              </ul>
            </div>
          </div>

          <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-[var(--text-muted)]">
            <p>&copy; {new Date().getFullYear()} Zahid Hasan Tonmoy. All rights reserved.</p>
            <p>Dhaka, Bangladesh &middot; Built with Next.js &amp; TypeScript</p>
          </div>
        </div>
      </footer>
    </>
  );
};

export default Footer;
