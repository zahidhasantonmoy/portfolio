"use client";

import React, { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { PiHandsClappingFill } from "react-icons/pi";
import { FaFacebookF, FaTwitter, FaLinkedinIn } from "react-icons/fa";
import { FiLink, FiCheck, FiArrowUp } from "react-icons/fi";
import { toast } from "react-hot-toast";
import { useBlogReader } from "./BlogReaderContext";

interface ArticleFloatingBarProps {
  slug: string;
  title: string;
  lang?: "en" | "bn";
}

interface Particle {
  id: number;
  x: number;
  y: number;
  icon: string;
}

export default function ArticleFloatingBar({
  slug,
  title,
  lang = "en",
}: ArticleFloatingBarProps) {
  const { fontSize, increaseFontSize, decreaseFontSize } = useBlogReader();
  const [likes, setLikes] = useState(0);
  const [userClaps, setUserClaps] = useState(0);
  const [particles, setParticles] = useState<Particle[]>([]);
  const [copied, setCopied] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [url, setUrl] = useState("");

  const pendingClapsRef = useRef(0);
  const debounceTimerRef = useRef<NodeJS.Timeout | null>(null);

  useEffect(() => {
    setUrl(typeof window !== "undefined" ? window.location.href : "");

    fetch(`/api/blog/${slug}/stats`)
      .then((res) => res.json())
      .then((data) => {
        if (data.likes !== undefined) setLikes(data.likes);
      })
      .catch(() => {});

    try {
      const stored = localStorage.getItem(`claps_${slug}`);
      if (stored) setUserClaps(parseInt(stored, 10));
    } catch {
      // ignore
    }

    const handleScroll = () => {
      const totalHeight = document.documentElement.scrollHeight - window.innerHeight;
      if (totalHeight > 0) {
        const progress = Math.min(
          100,
          Math.max(0, Math.round((window.scrollY / totalHeight) * 100))
        );
        setScrollProgress(progress);
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, [slug]);

  const handleClap = () => {
    if (userClaps >= 25) {
      toast(lang === "bn" ? "সর্বোচ্চ ২৫টি হাততালি দিতে পারবেন!" : "Maximum 25 claps reached!");
      return;
    }

    const newClapCount = userClaps + 1;
    setUserClaps(newClapCount);
    setLikes((prev) => prev + 1);

    try {
      localStorage.setItem(`claps_${slug}`, String(newClapCount));
    } catch {
      // ignore
    }

    const newParticle: Particle = {
      id: Date.now() + Math.random(),
      x: (Math.random() - 0.5) * 45,
      y: -40 - Math.random() * 25,
      icon: ["👏", "✨", "⚡"][Math.floor(Math.random() * 3)],
    };
    setParticles((prev) => [...prev.slice(-6), newParticle]);

    pendingClapsRef.current += 1;
    if (debounceTimerRef.current) clearTimeout(debounceTimerRef.current);
    debounceTimerRef.current = setTimeout(() => {
      const countToSend = pendingClapsRef.current;
      pendingClapsRef.current = 0;
      fetch(`/api/blog/${slug}/like`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ count: countToSend }),
      })
        .then((res) => res.json())
        .then((data) => {
          if (data.likes) setLikes(data.likes);
        })
        .catch(() => {});
    }, 600);
  };

  const handleCopyLink = async () => {
    try {
      await navigator.clipboard.writeText(url || window.location.href);
      setCopied(true);
      toast.success(lang === "bn" ? "লিঙ্ক কপি করা হয়েছে!" : "Link copied to clipboard!");
      setTimeout(() => setCopied(false), 2000);
    } catch {
      toast.error(lang === "bn" ? "কপি করা যায়নি" : "Failed to copy link");
    }
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const shareLinks = [
    {
      name: "Twitter / X",
      icon: <FaTwitter className="w-3.5 h-3.5" aria-hidden="true" />,
      href: `https://twitter.com/intent/tweet?text=${encodeURIComponent(title)}&url=${encodeURIComponent(url)}`,
    },
    {
      name: "LinkedIn",
      icon: <FaLinkedinIn className="w-3.5 h-3.5" aria-hidden="true" />,
      href: `https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(url)}`,
    },
    {
      name: "Facebook",
      icon: <FaFacebookF className="w-3.5 h-3.5" aria-hidden="true" />,
      href: `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(url)}`,
    },
  ];

  return (
    <>
      {/* Desktop Sticky Floating Bar */}
      <aside
        aria-label="Reading actions"
        className="hidden md:flex flex-col items-center gap-4 py-4 px-2.5 rounded-2xl border border-[var(--border-strong)] shadow-card sticky top-28 self-start w-16 select-none z-30 backdrop-blur-xl"
        style={{ background: "var(--glass-bg)" }}
      >
        {/* Claps */}
        <div className="relative flex flex-col items-center">
          <button
            type="button"
            onClick={handleClap}
            style={{
              background: userClaps > 0 ? "var(--accent-soft)" : "var(--bg-base)",
            }}
            className={`w-11 h-11 rounded-xl flex items-center justify-center transition-all border active:scale-95 cursor-pointer ${
              userClaps > 0
                ? "text-[var(--accent-primary)] border-[var(--accent-primary)]/40"
                : "text-[var(--text-secondary)] border-[var(--border)] hover:text-[var(--accent-primary)] hover:border-[var(--accent-primary)]"
            }`}
            title={lang === "bn" ? "হাততালি দিন" : "Applaud this post"}
          >
            <PiHandsClappingFill className={`text-xl ${userClaps > 0 ? "scale-110" : ""}`} />
          </button>

          <span className="font-mono text-[11px] font-bold text-[var(--text-primary)] mt-1">
            {likes.toLocaleString()}
          </span>

          <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
            <AnimatePresence>
              {particles.map((p) => (
                <motion.span
                  key={p.id}
                  initial={{ opacity: 1, scale: 0.8, x: 0, y: 0 }}
                  animate={{ opacity: 0, scale: 1.4, x: p.x, y: p.y }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.75, ease: "easeOut" }}
                  className="absolute text-base font-bold"
                >
                  {p.icon}
                </motion.span>
              ))}
            </AnimatePresence>
          </div>
        </div>

        <div className="w-8 h-px bg-[var(--border)]" />

        {/* Font Size Controls */}
        <div
          className="flex flex-col items-center gap-1"
          title={lang === "bn" ? "ফন্ট সাইজ পরিবর্তন" : "Adjust Text Size"}
        >
          <button
            type="button"
            onClick={increaseFontSize}
            className="w-8 h-8 rounded-lg flex items-center justify-center font-mono text-xs font-bold text-[var(--text-secondary)] hover:text-[var(--accent-primary)] hover:bg-[var(--accent-soft)] transition-colors"
            title="Increase font size (A+)"
          >
            A+
          </button>
          <span className="text-[10px] uppercase font-mono tracking-widest text-[var(--text-muted)]">
            {fontSize}
          </span>
          <button
            type="button"
            onClick={decreaseFontSize}
            className="w-8 h-8 rounded-lg flex items-center justify-center font-mono text-[10px] font-bold text-[var(--text-secondary)] hover:text-[var(--accent-primary)] hover:bg-[var(--accent-soft)] transition-colors"
            title="Decrease font size (A-)"
          >
            A-
          </button>
        </div>

        <div className="w-8 h-px bg-[var(--border)]" />

        {/* Share */}
        <div className="flex flex-col items-center gap-2">
          {shareLinks.map((share) => (
            <a
              key={share.name}
              href={share.href}
              target="_blank"
              rel="noopener noreferrer"
              className="w-9 h-9 rounded-lg flex items-center justify-center border border-[var(--border)] text-[var(--text-secondary)] hover:text-[var(--accent-primary)] hover:border-[var(--accent-primary)] transition-colors"
              style={{ background: "var(--bg-base)" }}
              title={`Share on ${share.name}`}
              aria-label={`Share on ${share.name}`}
            >
              {share.icon}
            </a>
          ))}

          <button
            type="button"
            onClick={handleCopyLink}
            className="w-9 h-9 rounded-lg flex items-center justify-center border border-[var(--border)] text-[var(--text-secondary)] hover:text-[var(--accent-primary)] hover:border-[var(--accent-primary)] transition-colors"
            style={{ background: "var(--bg-base)" }}
            title={lang === "bn" ? "লিঙ্ক কপি করুন" : "Copy link"}
            aria-label="Copy link"
          >
            {copied ? (
              <FiCheck className="w-3.5 h-3.5 text-[var(--accent-primary)]" />
            ) : (
              <FiLink className="w-3.5 h-3.5" />
            )}
          </button>
        </div>

        <div className="w-8 h-px bg-[var(--border)]" />

        {/* Circular Reading Progress & Scroll to Top */}
        <button
          type="button"
          onClick={scrollToTop}
          className="group relative w-10 h-10 rounded-full flex items-center justify-center text-[var(--text-secondary)] hover:text-[var(--accent-primary)] transition-colors"
          title={lang === "bn" ? "উপরে যান" : "Scroll to top"}
          aria-label="Scroll to top"
        >
          <svg className="w-9 h-9 transform -rotate-90" viewBox="0 0 36 36">
            <path
              style={{ color: "var(--border-strong)" }}
              strokeWidth="2.5"
              stroke="currentColor"
              fill="none"
              d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
            />
            <path
              style={{ color: "var(--accent-primary)" }}
              className="transition-all duration-150"
              strokeDasharray={`${scrollProgress}, 100`}
              strokeWidth="2.5"
              strokeLinecap="round"
              stroke="currentColor"
              fill="none"
              d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
            />
          </svg>
          <span className="absolute flex items-center justify-center">
            <FiArrowUp className="w-3.5 h-3.5 group-hover:-translate-y-0.5 transition-transform" />
          </span>
        </button>
      </aside>

      {/* Mobile Bottom Sticky Bar */}
      <div
        className="md:hidden fixed bottom-4 left-4 right-20 z-40 flex items-center justify-between px-3.5 py-2 rounded-full border border-[var(--border-strong)] shadow-xl backdrop-blur-xl"
        style={{ background: "var(--glass-bg)" }}
      >
        <button
          type="button"
          onClick={handleClap}
          style={{ background: userClaps > 0 ? "var(--accent-soft)" : "var(--bg-base)" }}
          className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full font-mono text-xs font-semibold border ${
            userClaps > 0
              ? "text-[var(--accent-primary)] border-[var(--accent-primary)]/35"
              : "text-[var(--text-primary)] border-[var(--border)]"
          }`}
        >
          <PiHandsClappingFill className="text-sm" />
          <span>{likes.toLocaleString()}</span>
        </button>

        <div
          className="flex items-center gap-1 rounded-full px-2 py-1 border border-[var(--border)]"
          style={{ background: "var(--bg-base)" }}
        >
          <button
            type="button"
            onClick={decreaseFontSize}
            className="font-mono text-[11px] font-bold px-1.5 py-0.5 text-[var(--text-secondary)]"
          >
            A-
          </button>
          <span className="text-[10px] text-[var(--text-muted)] font-mono">|</span>
          <button
            type="button"
            onClick={increaseFontSize}
            className="font-mono text-[11px] font-bold px-1.5 py-0.5 text-[var(--text-secondary)]"
          >
            A+
          </button>
        </div>

        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={handleCopyLink}
            className="w-8 h-8 rounded-full flex items-center justify-center border border-[var(--border)] text-[var(--text-secondary)]"
            style={{ background: "var(--bg-base)" }}
            title="Copy link"
          >
            {copied ? (
              <FiCheck className="w-3.5 h-3.5 text-[var(--accent-primary)]" />
            ) : (
              <FiLink className="w-3.5 h-3.5" />
            )}
          </button>
          <button
            type="button"
            onClick={scrollToTop}
            className="w-8 h-8 rounded-full flex items-center justify-center bg-[var(--accent-primary)] text-[var(--accent-on-primary)] shadow-sm"
            title="Back to top"
          >
            <FiArrowUp className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </>
  );
}
