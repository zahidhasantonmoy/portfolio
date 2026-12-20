import React from "react";
import Link from "next/link";
import {
  FaGithub,
  FaLinkedin,
  FaTwitter,
  FaMedium,
  FaDev,
  FaEnvelope,
} from "react-icons/fa";
import BackToTopButton from "./BackToTopButton";

const NAV_LINKS = [
  { name: "About", href: "/about" },
  { name: "Services", href: "/services" },
  { name: "Work", href: "/work" },
  { name: "Blog", href: "/blog" },
  { name: "Journal", href: "/journal" },
  { name: "Links", href: "/links" },
  { name: "Contact", href: "/#contact" },
];

const SOCIAL_LINKS = [
  { name: "GitHub", href: "https://github.com/zahidhasantonmoy", icon: FaGithub },
  { name: "LinkedIn", href: "https://www.linkedin.com/in/zahidhasantonmoy/", icon: FaLinkedin },
  { name: "X / Twitter", href: "https://x.com/zahidhasan_bd", icon: FaTwitter },
  { name: "Medium", href: "https://medium.com/@zahidhasantonmoy", icon: FaMedium },
  { name: "Dev.to", href: "https://dev.to/zahidhasantonmoy", icon: FaDev },
  { name: "Email", href: "mailto:zahidhasantonmoy.dev@gmail.com", icon: FaEnvelope },
];

const Footer = () => {
  return (
    <footer className="bg-[var(--bg-surface-soft)] text-[var(--text-primary)] border-t border-[var(--border)]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-12">
        {/* Top Row: Brand · Nav Links · Social Icons */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 pb-8 border-b border-[var(--border)]">
          <Link href="/" className="inline-flex items-baseline gap-1.5 group w-fit">
            <span className="font-display font-bold text-base text-[var(--text-primary)] tracking-tight">
              Zahid Hasan
            </span>
            <span className="font-serif italic text-xl text-[var(--accent-primary)] leading-none">
              Tonmoy.
            </span>
          </Link>

          <nav aria-label="Footer navigation" className="flex flex-wrap items-center gap-x-6 gap-y-2 text-sm">
            {NAV_LINKS.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="text-[var(--text-secondary)] hover:text-[var(--accent-primary)] transition-colors"
              >
                {link.name}
              </Link>
            ))}
          </nav>

          <div className="flex items-center gap-2">
            {SOCIAL_LINKS.map((item) => {
              const Icon = item.icon;
              return (
                <a
                  key={item.name}
                  href={item.href}
                  target={item.href.startsWith("mailto:") ? undefined : "_blank"}
                  rel={item.href.startsWith("mailto:") ? undefined : "noopener noreferrer"}
                  aria-label={item.name}
                  title={item.name}
                  className="w-9 h-9 rounded-full bg-[var(--bg-surface)] border border-[var(--border)] text-[var(--text-secondary)] hover:border-[var(--accent-primary)] hover:text-[var(--accent-primary)] inline-flex items-center justify-center transition-colors focus-ring"
                >
                  <Icon size={14} aria-hidden="true" />
                </a>
              );
            })}
          </div>
        </div>

        {/* Bottom Row: Copyright · Back to Top */}
        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[var(--text-muted)]">
          <p>
            &copy; {new Date().getFullYear()} Zahid Hasan Tonmoy · Dhaka, Bangladesh
          </p>
          <BackToTopButton />
        </div>
      </div>
    </footer>
  );
};

export default Footer;
