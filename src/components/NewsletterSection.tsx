"use client";

import React, { useState } from "react";
import { EnvelopeIcon, CheckCircleIcon, ArrowRightIcon } from "@heroicons/react/24/outline";

const NewsletterSection = () => {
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
    <section className="py-16 sm:py-20 relative overflow-hidden bg-[var(--bg-surface-soft)] border-t border-[var(--border)]">
      <div
        className="absolute inset-0 ocean-grid-bg opacity-50 pointer-events-none"
        aria-hidden="true"
      />
      <div
        className="absolute -top-24 right-1/4 w-96 h-96 rounded-full blur-3xl opacity-15 pointer-events-none"
        style={{
          background: "radial-gradient(circle, #0077B6 0%, #38BDF8 55%, transparent 100%)",
        }}
        aria-hidden="true"
      />

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="ocean-card rounded-3xl p-8 sm:p-12 overflow-hidden relative">
          <div
            className="absolute top-0 inset-x-0 h-[2px] bg-gradient-to-r from-[#111827] via-[#0077B6] to-[#38BDF8]"
            aria-hidden="true"
          />
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-7 text-left">
              <span className="ocean-pill mb-4">
                <EnvelopeIcon className="w-3.5 h-3.5" aria-hidden="true" />
                Engineering Dispatches
              </span>
              <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-[var(--text-primary)] mb-3">
                Deep dives on full-stack architecture &amp; applied AI.
              </h2>
              <p className="text-sm sm:text-base text-[var(--text-secondary)] leading-relaxed">
                Occasional engineering notes, production case studies, and system design insights—zero fluff, zero spam.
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
                    <span>{status === "loading" ? "Joining..." : "Subscribe"}</span>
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
