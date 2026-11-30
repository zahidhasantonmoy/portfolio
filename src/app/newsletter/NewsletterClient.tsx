"use client";

import { useState } from "react";
import Link from "next/link";
import { FiMail, FiCheckCircle, FiArrowRight } from "react-icons/fi";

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
        setResult({ type: "success", message: data.message || "You're subscribed!" });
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
    <main
      className="min-h-screen pt-28 pb-20 px-4 flex items-center justify-center relative overflow-hidden"
      style={{ background: "var(--bg-base)", color: "var(--text-primary)" }}
    >
      <div className="max-w-xl w-full relative z-10">
        <div
          className="rounded-3xl border border-[var(--border-strong)] p-7 sm:p-10 text-center shadow-card"
          style={{ background: "var(--bg-surface)" }}
        >
          <div className="w-14 h-14 rounded-2xl bg-[var(--accent-soft)] text-[var(--accent-primary)] inline-flex items-center justify-center mb-6 border border-[var(--accent-primary)]/25">
            <FiMail className="w-6 h-6" aria-hidden="true" />
          </div>

          <h1 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[var(--text-primary)] mb-3">
            Engineering <span className="gradient-text">Dispatches</span>
          </h1>
          <p className="text-sm sm:text-base text-[var(--text-secondary)] mb-8 leading-relaxed">
            Get notified when I publish deep-dive engineering articles on MERN Stack, Next.js, AI
            Agents, PostgreSQL, and lessons from shipped systems.
          </p>

          <ul
            className="text-left space-y-2.5 mb-8 rounded-2xl p-5 border border-[var(--border)]"
            style={{ background: "var(--bg-base)" }}
          >
            {[
              "New technical blog posts (English & বাংলা)",
              "Weekly development journal highlights",
              "Full-stack, AI Agent & PostgreSQL walkthroughs",
              "Zero spam — unsubscribe with one click anytime",
            ].map((item) => (
              <li
                key={item}
                className="flex items-start gap-2.5 text-sm text-[var(--text-secondary)]"
              >
                <FiCheckCircle
                  className="w-4 h-4 text-[var(--accent-primary)] mt-0.5 flex-shrink-0"
                  aria-hidden="true"
                />
                <span>{item}</span>
              </li>
            ))}
          </ul>

          {result?.type === "success" ? (
            <div className="rounded-2xl p-7 border border-[var(--accent-primary)]/35 bg-[var(--accent-soft)] text-center">
              <FiCheckCircle
                className="w-10 h-10 text-[var(--accent-primary)] mx-auto mb-3"
                aria-hidden="true"
              />
              <p className="font-display text-[var(--accent-primary)] font-bold text-lg">
                {result.message}
              </p>
              <p className="text-sm text-[var(--text-secondary)] mt-2 mb-5">
                I&apos;ll notify you as soon as the next article drops.
              </p>
              <Link href="/blog" className="btn-ghost text-sm">
                Browse Articles
              </Link>
            </div>
          ) : (
            <form onSubmit={handleSubscribe} className="space-y-3.5 text-left">
              <div>
                <label htmlFor="newsletter-name" className="sr-only">
                  Your name (optional)
                </label>
                <input
                  id="newsletter-name"
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Your name (optional)"
                  className="input-field"
                />
              </div>
              <div className="flex flex-col sm:flex-row gap-2.5">
                <label htmlFor="newsletter-email" className="sr-only">
                  Email address
                </label>
                <input
                  id="newsletter-email"
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@domain.com"
                  className="input-field flex-1"
                />
                <button
                  type="submit"
                  disabled={loading}
                  className="btn-primary whitespace-nowrap"
                >
                  <span>{loading ? "Joining..." : "Subscribe"}</span>
                  <FiArrowRight className="w-4 h-4" aria-hidden="true" />
                </button>
              </div>

              {result?.type === "error" && (
                <p className="text-sm text-rose-500">{result.message}</p>
              )}
            </form>
          )}
        </div>
      </div>
    </main>
  );
}
