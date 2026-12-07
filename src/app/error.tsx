"use client";

import { useEffect } from "react";
import Link from "next/link";

export default function GlobalError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error("[App Error Boundary]", error);
  }, [error]);

  return (
    <main className="min-h-screen bg-[var(--bg-base)] text-[var(--text-primary)] flex items-center justify-center px-4 py-28">
      <div className="ocean-card rounded-3xl p-8 sm:p-10 max-w-lg w-full text-center space-y-5">
        <span className="ocean-pill">Recovery Boundary</span>
        <h1 className="font-display text-2xl sm:text-3xl font-extrabold text-[var(--text-primary)]">
          Something hit a temporary snag.
        </h1>
        <p className="text-sm text-[var(--text-secondary)] leading-relaxed">
          We couldn&apos;t load this view right now. You can retry instantly or head back to the homepage.
        </p>
        <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
          <button type="button" onClick={() => reset()} className="btn-primary text-sm">
            Try Again
          </button>
          <Link href="/" className="btn-ghost text-sm">
            Back to Home
          </Link>
        </div>
      </div>
    </main>
  );
}
