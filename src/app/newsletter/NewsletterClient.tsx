"use client";

import { useState } from "react";
import { EnvelopeIcon, CheckCircleIcon, SparklesIcon } from "@heroicons/react/24/outline";

export default function NewsletterClient() {
  const [email, setEmail] = useState("");
  const [name, setName] = useState("");
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<{ type: "success" | "error"; message: string } | null>(
    null
  );

  async function handleSubscribe(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    setResult(null);

    try {
      const res = await fetch("/api/subscribe", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, name }),
      });
      const data = await res.json();

      if (res.ok) {
        setResult({ type: "success", message: data.message });
        setEmail("");
        setName("");
      } else {
        setResult({ type: "error", message: data.error || "Something went wrong." });
      }
    } catch {
      setResult({ type: "error", message: "Failed to subscribe. Please try again." });
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="min-h-screen bg-[var(--bg-base)] text-[var(--text-primary)] flex items-center justify-center px-4 pt-28 pb-20 relative overflow-hidden">
      <div className="absolute inset-0 ocean-grid-bg opacity-50 pointer-events-none" aria-hidden="true" />
      <div className="max-w-lg w-full relative z-10">
        <div className="ocean-card rounded-3xl p-8 sm:p-10 text-center">
          <div className="inline-flex items-center justify-center w-14 h-14 rounded-2xl bg-[var(--bg-tint)] border border-[var(--border)] text-[var(--accent-primary)] mb-5">
            <EnvelopeIcon className="w-7 h-7" aria-hidden="true" />
          </div>

          <h1 className="font-display text-3xl sm:text-4xl font-extrabold text-[var(--text-primary)] mb-3">
            Engineering Dispatches
          </h1>
          <p className="text-[var(--text-secondary)] mb-7 text-sm sm:text-base leading-relaxed">
            Get notified when I publish new case studies, Next.js/MERN deep dives, PostgreSQL architecture notes, and applied AI guides.
          </p>

          <ul className="text-left space-y-2.5 mb-8 bg-[var(--bg-surface-soft)] rounded-2xl p-5 border border-[var(--border)]">
            {[
              "Technical blog posts in English & বাংলা",
              "Weekly engineering journal highlights",
              "Full-stack, PostgreSQL & AI architecture guides",
              "Zero spam — one-click unsubscribe anytime",
            ].map((item) => (
              <li
                key={item}
                className="flex items-start gap-2.5 text-sm text-[var(--text-secondary)]"
              >
                <SparklesIcon className="w-4 h-4 text-[var(--accent-primary)] mt-0.5 flex-shrink-0" />
                <span>{item}</span>
              </li>
            ))}
          </ul>

          {result?.type === "success" ? (
            <div className="bg-[var(--bg-tint)] border border-[var(--border-strong)] rounded-2xl p-6 space-y-2">
              <CheckCircleIcon className="w-10 h-10 text-[var(--accent-primary)] mx-auto" />
              <p className="font-display font-bold text-lg text-[var(--text-primary)]">
                {result.message}
              </p>
              <p className="text-xs text-[var(--text-secondary)]">
                You&apos;re on the list for the next engineering article.
              </p>
            </div>
          ) : (
            <form onSubmit={handleSubscribe} className="space-y-3.5 text-left">
              <input
                id="newsletter-page-name"
                name="name"
                autoComplete="name"
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Your name (optional)"
                aria-label="Your name"
                className="w-full px-4 py-3 rounded-xl border border-[var(--border-strong)] bg-[var(--bg-base)] text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:outline-none focus:border-[var(--accent-primary)] focus:ring-2 focus:ring-[var(--glow-primary)] text-sm"
              />
              <div className="flex flex-col sm:flex-row gap-2.5">
                <input
                  id="newsletter-page-email"
                  name="email"
                  autoComplete="email"
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="your@email.com"
                  aria-label="Email address"
                  className="flex-1 px-4 py-3 rounded-xl border border-[var(--border-strong)] bg-[var(--bg-base)] text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:outline-none focus:border-[var(--accent-primary)] focus:ring-2 focus:ring-[var(--glow-primary)] text-sm"
                />
                <button
                  type="submit"
                  disabled={loading}
                  className="btn-primary text-sm whitespace-nowrap disabled:opacity-60"
                >
                  {loading ? "Joining..." : "Subscribe"}
                </button>
              </div>

              {result?.type === "error" && (
                <p className="text-rose-600 dark:text-rose-400 text-xs font-medium">
                  {result.message}
                </p>
              )}
            </form>
          )}
        </div>
      </div>
    </main>
  );
}
