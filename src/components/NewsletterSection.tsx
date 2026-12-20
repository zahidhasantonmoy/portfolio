"use client";

import React, { useState } from "react";
import { EnvelopeIcon, CheckCircleIcon, ArrowRightIcon } from "@heroicons/react/24/outline";

const NewsletterSection = ({ lang = "en" }: { lang?: "en" | "bn" }) => {
  const isBn = lang === "bn";
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [feedback, setFeedback] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return;

    setStatus("loading");
    setFeedback("");

    try {
      const res = await fetch("/api/subscribe", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: email.trim() }),
      });
      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || "Could not subscribe right now.");
      }
      setStatus("success");
      setFeedback(data.message || "Subscribed! Welcome aboard.");
      setEmail("");
    } catch (err: unknown) {
      setStatus("error");
      setFeedback(
        err instanceof Error ? err.message : "Subscription unavailable right now."
      );
    }
  };

  return (
    <section className="py-14 sm:py-16 bg-[var(--bg-surface-soft)] border-t border-[var(--border)]">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="rounded-2xl bg-[var(--bg-surface)] border border-[var(--border)] p-6 sm:p-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-center">
            <div className="lg:col-span-7 text-left">
              <p className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.16em] text-[var(--accent-primary)] font-semibold mb-2.5">
                <EnvelopeIcon className="w-3.5 h-3.5" aria-hidden="true" />
                {isBn ? "ইঞ্জিনিয়ারিং নিউজলেটার" : "Engineering Dispatches"}
              </p>
              <h2 className="font-display text-xl sm:text-2xl font-bold tracking-tight text-[var(--text-primary)] mb-2">
                {isBn
                  ? "ফুল-স্ট্যাক ও এআই নিয়ে নিয়মিত নোটস।"
                  : "Notes on full-stack engineering & applied AI."}
              </h2>
              <p className="text-sm text-[var(--text-secondary)] leading-relaxed">
                {isBn
                  ? "বাস্তব প্রজেক্টের কেস স্টাডি, টিউটোরিয়াল ও সিস্টেম ডিজাইন — কোনো স্প্যাম নেই।"
                  : "Occasional deep dives, case studies, and practical lessons — zero fluff, zero spam."}
              </p>
            </div>

            <div className="lg:col-span-5">
              <form onSubmit={handleSubmit} className="space-y-3">
                <label htmlFor="newsletter-email" className="sr-only">
                  Email address
                </label>
                <div className="flex flex-col sm:flex-row gap-2.5">
                  <input
                    id="newsletter-email"
                    name="email"
                    autoComplete="email"
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@domain.com"
                    className="flex-1 px-4 py-3 rounded-xl text-sm bg-[var(--bg-base)] text-[var(--text-primary)] placeholder:text-[var(--text-muted)] border border-[var(--border-strong)] focus:outline-none focus:border-[var(--accent-primary)] focus:ring-2 focus:ring-[var(--glow-primary)] transition"
                  />
                  <button
                    type="submit"
                    disabled={status === "loading"}
                    className="btn-primary px-5 py-3 text-sm whitespace-nowrap disabled:opacity-60"
                  >
                    <span>
                      {status === "loading"
                        ? isBn
                          ? "যুক্ত হচ্ছে..."
                          : "Joining..."
                        : isBn
                          ? "সাবস্ক্রাইব"
                          : "Subscribe"}
                    </span>
                    <ArrowRightIcon className="w-4 h-4" aria-hidden="true" />
                  </button>
                </div>

                {status === "success" && (
                  <p className="flex items-center gap-2 text-xs font-medium text-emerald-700 dark:text-emerald-300">
                    <CheckCircleIcon className="w-4 h-4 flex-shrink-0" />
                    {feedback}
                  </p>
                )}
                {status === "error" && (
                  <p className="text-xs font-medium text-rose-600 dark:text-rose-400">
                    {feedback}
                  </p>
                )}
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default NewsletterSection;
