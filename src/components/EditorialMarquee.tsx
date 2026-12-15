import React from "react";

const MARQUEE_ITEMS = [
  "Next.js",
  "TypeScript",
  "AI Agents",
  "PostgreSQL",
  "Flutter",
  "Python ML",
  "React",
  "Node.js",
  "Supabase",
  "Cybersecurity",
];

export default function EditorialMarquee() {
  const repeated = [...MARQUEE_ITEMS, ...MARQUEE_ITEMS];

  return (
    <div
      aria-label="Core engineering disciplines"
      className="editorial-marquee relative w-full overflow-hidden border-y border-[var(--border)] bg-[var(--bg-surface)] py-3.5 select-none"
    >
      {/* Subtle Edge Fade Masks */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 left-0 w-16 sm:w-24 bg-gradient-to-r from-[var(--bg-surface)] to-transparent z-10"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 right-0 w-16 sm:w-24 bg-gradient-to-l from-[var(--bg-surface)] to-transparent z-10"
      />

      <div className="editorial-marquee-track flex items-center gap-8 pr-8">
        {repeated.map((item, idx) => (
          <div key={`${item}-${idx}`} className="inline-flex items-center gap-8 whitespace-nowrap">
            <span className="font-mono text-[11px] sm:text-xs uppercase tracking-[0.22em] text-[var(--text-secondary)] font-medium">
              {item}
            </span>
            <span
              aria-hidden="true"
              className="font-serif italic text-base text-[var(--accent-primary)] leading-none"
            >
              ✦
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}
