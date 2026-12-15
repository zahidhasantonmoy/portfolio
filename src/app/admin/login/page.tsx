"use client";

import { signIn } from "next-auth/react";
import { useRouter } from "next/navigation";
import { useState } from "react";
import Link from "next/link";
import ThemeSwitcher from "@/components/ThemeSwitcher";
import { LockClosedIcon, ArrowLeftIcon } from "@heroicons/react/24/outline";

export default function AdminLoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  async function handleLogin(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    setError("");

    const result = await signIn("credentials", {
      email,
      password,
      redirect: false,
    });

    if (result?.error) {
      setError("Invalid email or password. Try again.");
    } else {
      router.push("/admin");
      router.refresh();
    }
    setLoading(false);
  }

  return (
    <div className="min-h-screen bg-[var(--bg-base)] text-[var(--text-primary)] flex items-center justify-center px-4 py-12 relative overflow-hidden">
      <div className="absolute inset-0 ocean-grid-bg opacity-60 pointer-events-none" aria-hidden="true" />
      <div
        className="absolute -top-32 right-1/4 w-[480px] h-[480px] rounded-full blur-3xl opacity-20 pointer-events-none"
        style={{ background: "radial-gradient(circle, #0077B6 0%, #38BDF8 60%, transparent 100%)" }}
        aria-hidden="true"
      />

      {/* Top Corner Controls */}
      <div className="fixed top-5 inset-x-5 flex items-center justify-between max-w-7xl mx-auto z-20">
        <Link
          href="/"
          className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs font-semibold bg-[var(--bg-surface)] border border-[var(--border-strong)] text-[var(--text-secondary)] hover:text-[var(--accent-primary)] transition"
        >
          <ArrowLeftIcon className="w-3.5 h-3.5" />
          <span>Back to Site</span>
        </Link>
        <ThemeSwitcher />
      </div>

      <div className="w-full max-w-md relative z-10">
        <div className="text-center mb-7">
          <div className="inline-flex items-center justify-center w-14 h-14 rounded-2xl bg-gradient-to-br from-[#111827] via-[#0077B6] to-[#38BDF8] text-[#FAF9F6] shadow-editorial-md mb-4">
            <LockClosedIcon className="w-7 h-7" aria-hidden="true" />
          </div>
          <h1 className="font-display text-3xl font-extrabold text-[var(--text-primary)]">
            Admin Studio
          </h1>
          <p className="text-[var(--text-secondary)] mt-1 text-sm">
            Sign in to manage Zahid&apos;s Portfolio CMS
          </p>
        </div>

        <div className="ocean-card rounded-3xl p-7 sm:p-8 relative overflow-hidden">
          <div
            className="absolute top-0 inset-x-0 h-[2px] bg-gradient-to-r from-[#111827] via-[#0077B6] to-[#38BDF8]"
            aria-hidden="true"
          />
          <form onSubmit={handleLogin} className="space-y-5">
            <div>
              <label
                htmlFor="email"
                className="block text-sm font-semibold text-[var(--text-primary)] mb-1.5"
              >
                Admin Email
              </label>
              <input
                id="email"
                name="email"
                autoComplete="email"
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="owner@domain.com"
                className="w-full px-4 py-3 rounded-xl bg-[var(--bg-base)] border border-[var(--border-strong)] text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:outline-none focus:border-[var(--accent-primary)] focus:ring-2 focus:ring-[var(--glow-primary)] text-sm transition"
              />
            </div>

            <div>
              <label
                htmlFor="password"
                className="block text-sm font-semibold text-[var(--text-primary)] mb-1.5"
              >
                Password
              </label>
              <input
                id="password"
                name="password"
                autoComplete="current-password"
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                className="w-full px-4 py-3 rounded-xl bg-[var(--bg-base)] border border-[var(--border-strong)] text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:outline-none focus:border-[var(--accent-primary)] focus:ring-2 focus:ring-[var(--glow-primary)] text-sm transition"
              />
            </div>

            {error && (
              <div className="bg-rose-50 dark:bg-rose-950/40 border border-rose-300 dark:border-rose-800 rounded-xl px-4 py-3 text-rose-700 dark:text-rose-300 text-xs font-medium">
                {error}
              </div>
            )}

            <button
              type="submit"
              disabled={loading}
              className="btn-primary w-full py-3.5 text-sm disabled:opacity-60"
            >
              {loading ? "Signing in..." : "Sign In to Studio"}
            </button>
          </form>
        </div>

        <p className="text-center font-mono text-[11px] uppercase tracking-wider text-[var(--text-muted)] mt-6">
          Private workspace · Portfolio owner only
        </p>
      </div>
    </div>
  );
}
