"use client";

import { useState } from "react";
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
  FaShareAlt,
  FaCheck,
  FaBookOpen,
  FaExternalLinkAlt,
  FaMapMarkerAlt,
  FaGraduationCap,
  FaArrowRight,
} from "react-icons/fa";

interface LinkItem {
  id: string;
  title: string;
  subtitle: string;
  url: string;
  icon: React.ComponentType<{ className?: string }>;
  isExternal?: boolean;
  badge?: string;
  highlight?: boolean;
}

const PRIMARY_LINKS: LinkItem[] = [
  {
    id: "telegram",
    title: "Chat on Telegram",
    subtitle: "Direct message for inquiries & fastest response",
    url: "https://t.me/zahidhasan_bd",
    icon: FaTelegramPlane,
    isExternal: true,
    badge: "Fastest Reply",
    highlight: true,
  },
  {
    id: "linkedin",
    title: "LinkedIn Profile",
    subtitle: "Professional network, experience & recommendations",
    url: "https://www.linkedin.com/in/zahidhasantonmoy/",
    icon: FaLinkedin,
    isExternal: true,
    badge: "Network",
  },
  {
    id: "github",
    title: "GitHub Repositories",
    subtitle: "Explore open-source code & active project builds",
    url: "https://github.com/zahidhasantonmoy",
    icon: FaGithub,
    isExternal: true,
    badge: "9+ Live Repos",
  },
  {
    id: "portfolio",
    title: "Main Portfolio Website",
    subtitle: "Selected projects, skills & engineering case studies",
    url: "/",
    icon: FaGlobe,
    isExternal: false,
    badge: "Official",
  },
  {
    id: "resume-hire",
    title: "Request Resume / Hire Me",
    subtitle: "Available for full-time, contract & freelance roles",
    url: "/#contact",
    icon: FaFileAlt,
    isExternal: false,
    badge: "Available",
    highlight: true,
  },
];

const WRITING_LINKS: LinkItem[] = [
  {
    id: "blog-en",
    title: "Technical Blog (English)",
    subtitle: "Deep-dives into React, Next.js, AI Agents & Architecture",
    url: "/blog",
    icon: FaBookOpen,
    isExternal: false,
    badge: "Tutorials",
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
    subtitle: "Developer community articles & open-source notes",
    url: "https://dev.to/zahidhasantonmoy",
    icon: FaDev,
    isExternal: true,
  },
  {
    id: "medium",
    title: "Medium Publications",
    subtitle: "In-depth technology articles and guides",
    url: "https://medium.com/@zahidhasantonmoy",
    icon: FaMedium,
    isExternal: true,
  },
];

const SOCIAL_LINKS: LinkItem[] = [
  {
    id: "twitter",
    title: "X (Twitter)",
    subtitle: "Tech insights, AI updates & software engineering",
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
    title: "Facebook Profile",
    subtitle: "Connect on developer & social network",
    url: "https://www.facebook.com/zahidhasantonmoybd",
    icon: FaFacebook,
    isExternal: true,
  },
  {
    id: "email",
    title: "Send Direct Email",
    subtitle: "zahidhasantonmoy.dev@gmail.com",
    url: "mailto:zahidhasantonmoy.dev@gmail.com",
    icon: FaEnvelope,
    isExternal: true,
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
        // Fallback to clipboard
      }
    }

    try {
      await navigator.clipboard.writeText("https://zahidhasantonmoy.vercel.app/links");
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      // Ignore clipboard failure
    }
  }

  return (
    <div className="min-h-screen bg-[var(--bg-base)] text-[var(--text-primary)] pt-28 pb-16 px-4 relative overflow-hidden">
      <div className="absolute inset-0 ocean-grid-bg opacity-55 pointer-events-none" aria-hidden="true" />

      <main className="w-full max-w-xl mx-auto relative z-10">
        {/* Top Action Bar */}
        <div className="flex items-center justify-between mb-8">
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-xs font-semibold text-[var(--text-secondary)] hover:text-[var(--accent-primary)] bg-[var(--bg-surface)] border border-[var(--border)] px-3.5 py-2 rounded-full transition"
          >
            <span>←</span>
            <span>Back to Portfolio</span>
          </Link>

          <button
            type="button"
            onClick={handleShare}
            aria-label="Share profile link"
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-[var(--text-primary)] bg-[var(--bg-surface)] hover:border-[var(--accent-primary)] border border-[var(--border-strong)] px-3.5 py-2 rounded-full transition"
          >
            {copied ? (
              <>
                <FaCheck className="text-emerald-600 dark:text-emerald-400" />
                <span>Copied Link!</span>
              </>
            ) : (
              <>
                <FaShareAlt className="text-[var(--accent-primary)]" />
                <span>Share Hub</span>
              </>
            )}
          </button>
        </div>

        {/* Profile Header */}
        <div className="ocean-card rounded-3xl p-7 text-center mb-8">
          <div className="relative inline-block mb-4">
            <div className="w-24 h-24 rounded-full overflow-hidden border-[3px] border-[var(--accent-primary)] shadow-editorial-md bg-[#111827]">
              <img
                src="/images/optimized/portrait-suit.webp"
                alt="Zahid Hasan Tonmoy"
                width={96}
                height={96}
                loading="eager"
                decoding="async"
                className="w-full h-full object-cover object-top"
              />
            </div>
            <span className="absolute bottom-1 right-1 w-4 h-4 rounded-full bg-[var(--accent-primary)] border-2 border-[var(--bg-surface)]" />
          </div>

          <h1 className="font-display text-2xl sm:text-3xl font-extrabold text-[var(--text-primary)] mb-1">
            Zahid Hasan Tonmoy
          </h1>
          <p className="text-sm font-semibold text-[var(--accent-primary)] mb-3">
            MERN Full Stack · AI Agent Developer · Data Analyst
          </p>

          <div className="flex flex-wrap items-center justify-center gap-3 text-xs text-[var(--text-muted)] mb-4">
            <span className="flex items-center gap-1">
              <FaMapMarkerAlt className="text-[var(--accent-secondary)]" /> Dhaka, Bangladesh
            </span>
            <span>•</span>
            <span className="flex items-center gap-1">
              <FaGraduationCap className="text-[var(--accent-primary)]" /> B.Sc in CSE @ BUBT
            </span>
          </div>

          <p className="text-xs sm:text-sm text-[var(--text-secondary)] leading-relaxed max-w-md mx-auto">
            Building resilient full-stack web platforms, autonomous AI workflows, and modern cloud apps. Open for global remote &amp; freelance work.
          </p>
        </div>

        {/* Sections */}
        <LinkGroup title="Direct Connect & Portfolio" links={PRIMARY_LINKS} />
        <LinkGroup title="Technical Articles & Blogs" links={WRITING_LINKS} />
        <LinkGroup title="Socials & Community" links={SOCIAL_LINKS} />
      </main>
    </div>
  );
}

function LinkGroup({ title, links }: { title: string; links: LinkItem[] }) {
  return (
    <section className="mb-7">
      <h2 className="font-mono text-xs font-bold uppercase tracking-[0.18em] text-[var(--accent-primary)] mb-3 px-1">
        {title}
      </h2>
      <div className="space-y-3">
        {links.map((link) => (
          <LinkCard key={link.id} link={link} />
        ))}
      </div>
    </section>
  );
}

function LinkCard({ link }: { link: LinkItem }) {
  const Icon = link.icon;
  const isExternal = link.isExternal !== false;

  const content = (
    <div
      className={`ocean-card group flex items-center justify-between p-4 rounded-2xl ${link.highlight ? "border-[var(--accent-primary)]" : ""
        }`}
    >
      <div className="flex items-center gap-3.5 min-w-0">
        <div
          className={`w-11 h-11 rounded-xl flex items-center justify-center flex-shrink-0 transition-transform group-hover:scale-105 ${link.highlight
              ? "bg-gradient-to-br from-[#111827] to-[#0077B6] text-[#FAF9F6] dark:from-[#0077B6] dark:to-[#38BDF8] dark:text-[#0C0E14]"
              : "bg-[var(--bg-tint)] border border-[var(--border)] text-[var(--accent-primary)]"
            }`}
        >
          <Icon className="text-lg" />
        </div>
        <div className="text-left min-w-0">
          <div className="flex items-center gap-2">
            <span className="font-display font-bold text-sm sm:text-base text-[var(--text-primary)] group-hover:text-[var(--accent-primary)] transition-colors truncate">
              {link.title}
            </span>
            {link.badge && (
              <span className="font-mono text-[10px] font-semibold px-2 py-0.5 rounded-full bg-[var(--bg-tint)] text-[var(--accent-primary)] border border-[var(--border)] flex-shrink-0">
                {link.badge}
              </span>
            )}
          </div>
          <p className="text-xs text-[var(--text-secondary)] truncate max-w-[260px] sm:max-w-md">
            {link.subtitle}
          </p>
        </div>
      </div>

      <span className="text-[var(--text-muted)] group-hover:text-[var(--accent-primary)] group-hover:translate-x-0.5 transition-all pl-2 flex-shrink-0">
        {isExternal ? <FaExternalLinkAlt className="text-xs" /> : <FaArrowRight className="text-xs" />}
      </span>
    </div>
  );

  if (isExternal) {
    return (
      <a href={link.url} target="_blank" rel="noopener noreferrer" className="block focus-ring rounded-2xl">
        {content}
      </a>
    );
  }

  return (
    <Link href={link.url} className="block focus-ring rounded-2xl">
      {content}
    </Link>
  );
}
