"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  FaGithub,
  FaLinkedin,
  FaTelegramPlane,
  FaDev,
  FaMedium,
  FaTwitter,
  FaFacebook,
  FaCoffee,
  FaEnvelope,
  FaGlobe,
  FaFileAlt,
  FaBookOpen,
} from "react-icons/fa";
import { FiArrowUpRight, FiShare2, FiCheck } from "react-icons/fi";

interface LinkItem {
  id: string;
  title: string;
  subtitle: string;
  url: string;
  icon: React.ComponentType<{ className?: string }>;
  isExternal?: boolean;
  badge?: string;
}

const GROUPS: { index: string; heading: string; items: LinkItem[] }[] = [
  {
    index: "01",
    heading: "Primary Channels",
    items: [
      {
        id: "telegram",
        title: "Chat on Telegram",
        subtitle: "Direct message for inquiries & fastest response",
        url: "https://t.me/zahidhasan_bd",
        icon: FaTelegramPlane,
        isExternal: true,
        badge: "Fastest",
      },
      {
        id: "linkedin",
        title: "LinkedIn Profile",
        subtitle: "Professional network, experience & recommendations",
        url: "https://www.linkedin.com/in/zahidhasantonmoy/",
        icon: FaLinkedin,
        isExternal: true,
      },
      {
        id: "github",
        title: "GitHub Repositories",
        subtitle: "Open-source codebases & active engineering builds",
        url: "https://github.com/zahidhasantonmoy",
        icon: FaGithub,
        isExternal: true,
        badge: "9+ Builds",
      },
      {
        id: "portfolio",
        title: "Portfolio Website",
        subtitle: "Selected projects, capabilities & engineering case studies",
        url: "/",
        icon: FaGlobe,
        isExternal: false,
      },
      {
        id: "resume-hire",
        title: "Hire Me / Request Resume",
        subtitle: "Available for freelance, contract & full-time roles",
        url: "/#contact",
        icon: FaFileAlt,
        isExternal: false,
        badge: "Available",
      },
    ],
  },
  {
    index: "02",
    heading: "Technical Writing",
    items: [
      {
        id: "blog-en",
        title: "Technical Blog (English)",
        subtitle: "MERN Stack, Next.js, AI Agents & web architecture",
        url: "/blog",
        icon: FaBookOpen,
        isExternal: false,
      },
      {
        id: "blog-bn",
        title: "বাংলা ব্লগ (Bengali Blog)",
        subtitle: "মাতৃভাষায় প্রোগ্রামিং, ডেটা সায়েন্স ও সফটওয়্যার ইঞ্জিনিয়ারিং",
        url: "/bn/blog",
        icon: FaBookOpen,
        isExternal: false,
        badge: "বাংলা",
      },
      {
        id: "devto",
        title: "DEV.to Community",
        subtitle: "Developer articles & open-source engineering notes",
        url: "https://dev.to/zahidhasantonmoy",
        icon: FaDev,
        isExternal: true,
      },
      {
        id: "medium",
        title: "Medium Publications",
        subtitle: "Long-form essays and practical technical guides",
        url: "https://medium.com/@zahidhasantonmoy",
        icon: FaMedium,
        isExternal: true,
      },
    ],
  },
  {
    index: "03",
    heading: "Social & Support",
    items: [
      {
        id: "twitter",
        title: "X (Twitter)",
        subtitle: "Engineering notes, AI agent updates & tech discourse",
        url: "https://x.com/zahidhasan_bd",
        icon: FaTwitter,
        isExternal: true,
      },
      {
        id: "buymeacoffee",
        title: "Buy Me a Coffee",
        subtitle: "Support open-source tools and technical writing",
        url: "https://buymeacoffee.com/zahidhasantonmoy",
        icon: FaCoffee,
        isExternal: true,
        badge: "Support",
      },
      {
        id: "facebook",
        title: "Facebook",
        subtitle: "Personal & developer community updates",
        url: "https://www.facebook.com/zahidhasantonmoybd",
        icon: FaFacebook,
        isExternal: true,
      },
      {
        id: "email",
        title: "Direct Email",
        subtitle: "zahidhasantonmoy.dev@gmail.com",
        url: "mailto:zahidhasantonmoy.dev@gmail.com",
        icon: FaEnvelope,
        isExternal: true,
      },
    ],
  },
];

export default function LinksClient() {
  const [copied, setCopied] = useState(false);

  async function handleShare() {
    const shareData = {
      title: "Zahid Hasan Tonmoy — Links & Social Hub",
      text: "Connect with Zahid Hasan Tonmoy (MERN Full Stack & AI Agent Developer)",
      url: "https://zahidhasantonmoy.vercel.app/links",
    };

    if (typeof navigator !== "undefined" && navigator.share) {
      try {
        await navigator.share(shareData);
        return;
      } catch {
        // fallback to clipboard
      }
    }

    try {
      await navigator.clipboard.writeText("https://zahidhasantonmoy.vercel.app/links");
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      // ignore
    }
  }

  return (
    <main
      className="min-h-screen pt-28 pb-24 px-4 sm:px-6"
      style={{ background: "var(--bg-base)", color: "var(--text-primary)" }}
    >
      <div className="max-w-2xl mx-auto">
        {/* Identity Header */}
        <header className="flex flex-col sm:flex-row sm:items-center justify-between gap-6 pb-8 border-b border-[var(--border)] mb-10">
          <div className="flex items-center gap-4">
            <div className="relative w-16 h-16 rounded-2xl overflow-hidden border border-[var(--border-strong)] flex-shrink-0">
              <Image
                src="/images/profile.jpg"
                alt="Zahid Hasan Tonmoy"
                fill
                sizes="64px"
                priority
                className="object-cover object-top"
              />
            </div>
            <div>
              <h1 className="font-display text-2xl font-bold tracking-tight text-[var(--text-primary)]">
                Zahid Hasan Tonmoy
              </h1>
              <p className="text-sm text-[var(--text-secondary)]">
                MERN Full Stack &amp; AI Agent Developer
              </p>
              <p className="font-mono text-[11px] text-[var(--accent-primary)] mt-1">
                ● Dhaka, Bangladesh · Available for work
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={handleShare}
            className="btn-ghost px-3.5 py-2 text-xs self-start sm:self-center"
          >
            {copied ? <FiCheck className="w-3.5 h-3.5" /> : <FiShare2 className="w-3.5 h-3.5" />}
            <span>{copied ? "Link Copied" : "Share Hub"}</span>
          </button>
        </header>

        {/* Directory Sections */}
        <div className="space-y-10">
          {GROUPS.map((group) => (
            <section key={group.index}>
              <div className="flex items-center gap-2.5 mb-3">
                <span className="font-mono text-xs text-[var(--accent-primary)] font-semibold">
                  {group.index}
                </span>
                <h2 className="font-mono text-xs uppercase tracking-widest text-[var(--text-muted)]">
                  {group.heading}
                </h2>
              </div>

              <div className="border-t border-b border-[var(--border)] divide-y divide-[var(--border)]">
                {group.items.map((item) => {
                  const Icon = item.icon;
                  const inner = (
                    <div className="py-4 px-2 -mx-2 rounded-lg flex items-center justify-between gap-4 hover:bg-[var(--bg-surface)] transition-colors group">
                      <div className="flex items-center gap-4 min-w-0">
                        <span className="w-9 h-9 rounded-lg border border-[var(--border)] bg-[var(--bg-surface)] inline-flex items-center justify-center text-[var(--text-secondary)] group-hover:text-[var(--accent-primary)] group-hover:border-[var(--accent-primary)] transition-colors flex-shrink-0">
                          <Icon className="w-4 h-4" />
                        </span>
                        <div className="min-w-0">
                          <div className="flex items-center gap-2">
                            <p className="font-display text-sm sm:text-base font-semibold text-[var(--text-primary)] group-hover:text-[var(--accent-primary)] transition-colors truncate">
                              {item.title}
                            </p>
                            {item.badge && (
                              <span className="font-mono text-[10px] uppercase tracking-wider px-2 py-0.5 rounded bg-[var(--accent-soft)] text-[var(--accent-primary)] flex-shrink-0">
                                {item.badge}
                              </span>
                            )}
                          </div>
                          <p className="text-xs text-[var(--text-secondary)] truncate mt-0.5">
                            {item.subtitle}
                          </p>
                        </div>
                      </div>
                      <FiArrowUpRight
                        className="w-4 h-4 text-[var(--text-muted)] group-hover:text-[var(--accent-primary)] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all flex-shrink-0"
                        aria-hidden="true"
                      />
                    </div>
                  );

                  return item.isExternal ? (
                    <a key={item.id} href={item.url} target="_blank" rel="noopener noreferrer" className="block">
                      {inner}
                    </a>
                  ) : (
                    <Link key={item.id} href={item.url} className="block">
                      {inner}
                    </Link>
                  );
                })}
              </div>
            </section>
          ))}
        </div>
      </div>
    </main>
  );
}
