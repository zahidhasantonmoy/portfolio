"use client";

import React, { useState } from "react";
import Link from "next/link";
import toast from "react-hot-toast";
import {
  FiArrowRight,
  FiArrowUpRight,
  FiCheck,
  FiMail,
  FiBookOpen,
} from "react-icons/fi";
import { useAudio } from "@/hooks/useAudio";

const DISPATCH_PILLARS = [
  "Architecture breakdowns",
  "AI agent patterns",
  "English & বাংলা editions",
];

const NewsletterSection = () => {
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);
  const [subscribed, setSubscribed] = useState(false);
  const { playClick, playSuccess } = useAudio();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = email.trim();
    if (!trimmed) {
      toast.error("Please enter your email address.");
      return;
    }

    setLoading(true);
    playClick();
    try {
      const res = await fetch("/api/subscribe", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: trimmed }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        toast.error(data.error || "Could not subscribe right now.");
      } else {
        setSubscribed(true);
        setEmail("");
        playSuccess();
        toast.success(data.message || "Subscribed! Welcome aboard.");
      }
    } catch {
      toast.error("Network error. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <section
      aria-label="Newsletter signup"
      className="py-20 sm:py-24 border-t border-[var(--border)] relative overflow-x-clip"
      style={{ background: "var(--bg-surface)" }}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div
          className="relative rounded-3xl border border-[var(--border-strong)] p-7 sm:p-10 lg:p-12 overflow-hidden shadow-card"
          style={{ background: "var(--bg-base)" }}
        >
          {/* Ambient Dual Glow */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-24 -left-16 w-72 h-72 rounded-full blur-[120px] opacity-[0.14]"
            style={{
              background: "radial-gradient(circle, var(--accent-primary), transparent 70%)",
            }}
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-24 -right-16 w-72 h-72 rounded-full blur-[120px] opacity-[0.12]"
            style={{
              background: "radial-gradient(circle, var(--accent-secondary), transparent 70%)",
            }}
          />

          <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            {/* Left 7 Columns — Editorial Pitch */}
            <div className="lg:col-span-7 space-y-5">
              <div className="flex flex-wrap items-center gap-3">
                <span className="section-eyebrow">08 / Dispatches</span>
                <span className="h-px w-10 bg-[var(--border-strong)]" />
                <span className="font-mono text-[11px] text-[var(--text-muted)]">
                  EN &amp; বাংলা
                </span>
              </div>

              <h2 className="font-display text-2xl sm:text-3xl lg:text-4xl font-bold tracking-[-0.03em] text-[var(--text-primary)] leading-[1.12]">
                Engineering notes on{" "}
                <span className="gradient-text">full-stack systems &amp; AI agents.</span>
              </h2>

              <p className="text-sm sm:text-base text-[var(--text-secondary)] leading-relaxed max-w-xl">
                Occasional dispatches covering architecture decisions, production postmortems, and
                practical tutorials — written for builders. Zero spam, unsubscribe anytime.
              </p>

              {/* Pillar Chips + Blog Links */}
              <div className="flex flex-wrap items-center gap-2 pt-1">
                {DISPATCH_PILLARS.map((pillar) => (
                  <span
                    key={pillar}
                    className="inline-flex items-center gap-1.5 px-3 py-1 rounded-lg font-mono text-[11px] border border-[var(--border)] text-[var(--text-secondary)]"
                    style={{ background: "var(--bg-surface)" }}
                  >
                    <span className="w-1.5 h-1.5 rounded-full bg-[var(--accent-primary)]" />
                    <span>{pillar}</span>
                  </span>
                ))}
              </div>
            </div>

            {/* Right 5 Columns — Subscription Box */}
            <div className="lg:col-span-5">
              <div
                className="rounded-2xl border border-[var(--border)] p-5 sm:p-6 space-y-4"
                style={{ background: "var(--bg-surface)" }}
              >
                {subscribed ? (
                  <div className="py-4 text-center space-y-3">
                    <div className="w-11 h-11 rounded-xl bg-[var(--accent-soft)] text-[var(--accent-primary)] inline-flex items-center justify-center border border-[var(--accent-primary)]/30">
                      <FiCheck className="w-5 h-5" aria-hidden="true" />
                    </div>
                    <p className="font-display text-lg font-bold text-[var(--text-primary)]">
                      You&apos;re on the list
                    </p>
                    <p className="text-xs sm:text-sm text-[var(--text-secondary)]">
                      Thank you for subscribing — next dispatch will arrive straight in your inbox.
                    </p>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-3.5">
                    <label
                      htmlFor="footer-newsletter-email"
                      className="block font-mono text-[11px] uppercase tracking-wider text-[var(--text-muted)]"
                    >
                      Join the mailing list
                    </label>

                    <div className="relative">
                      <FiMail
                        className="w-4 h-4 text-[var(--text-muted)] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
                        aria-hidden="true"
                      />
                      <input
                        id="footer-newsletter-email"
                        type="email"
                        required
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="you@domain.com"
                        className="input-field pl-10"
                      />
                    </div>

                    <button
                      type="submit"
                      disabled={loading}
                      className="btn-primary w-full py-3 text-xs sm:text-sm"
                    >
                      <span>{loading ? "Subscribing..." : "Subscribe to Dispatches"}</span>
                      <FiArrowRight className="w-4 h-4" aria-hidden="true" />
                    </button>
                  </form>
                )}

                <div className="pt-3 border-t border-[var(--border)] flex flex-wrap items-center justify-between gap-2 text-[11px] font-mono">
                  <Link
                    href="/blog"
                    className="inline-flex items-center gap-1.5 text-[var(--text-secondary)] hover:text-[var(--accent-primary)] transition-colors"
                  >
                    <FiBookOpen className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Read English Blog</span>
                    <FiArrowUpRight className="w-3 h-3" aria-hidden="true" />
                  </Link>
                  <Link
                    href="/bn/blog"
                    className="inline-flex items-center gap-1 text-[var(--text-secondary)] hover:text-[var(--accent-primary)] transition-colors"
                  >
                    <span>বাংলা ব্লগ</span>
                    <FiArrowUpRight className="w-3 h-3" aria-hidden="true" />
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default NewsletterSection;
