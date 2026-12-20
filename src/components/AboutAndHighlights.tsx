import React from "react";
import Link from "next/link";
import { ArrowRightIcon } from "@heroicons/react/24/outline";
import ResumeTriggerButton from "./ResumeTriggerButton";

const HIGHLIGHTS = [
  {
    year: "Ongoing",
    title: "B.Sc in Computer Science & Engineering",
    org: "Bangladesh University of Business and Technology (BUBT)",
  },
  {
    year: "2025",
    title: "Digital Marketing — Top Performer",
    org: "BUBT - TAFE Certification",
  },
  {
    year: "2025",
    title: "Cyber Hygiene Training (Certified)",
    org: "Google.org & The Asia Foundation",
  },
  {
    year: "2024",
    title: "2nd Place — Software Project Showcase",
    org: "BUBT Brainstorming Week · CSE Dept",
  },
] as const;

export default function AboutAndHighlights() {
  return (
    <section
      id="about"
      className="py-16 sm:py-24 bg-[var(--bg-surface-soft)] border-b border-[var(--border)]"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Left: Concise Human Bio */}
          <div className="lg:col-span-7 space-y-5">
            <div className="space-y-2">
              <p className="font-mono text-xs uppercase tracking-[0.16em] text-[var(--accent-primary)] font-semibold">
                About &amp; Background
              </p>
              <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[var(--text-primary)]">
                Builder by craft,{" "}
                <span className="font-serif italic font-normal text-[var(--accent-primary)]">
                  analyst by instinct.
                </span>
              </h2>
            </div>

            <div className="space-y-3.5 text-sm sm:text-base text-[var(--text-secondary)] leading-relaxed max-w-xl">
              <p>
                I&apos;m Zahid Hasan Tonmoy, based in Dhaka, Bangladesh, working with founders and teams worldwide in both English and বাংলা. I bridge software engineering, practical AI, and digital growth so products don&apos;t just ship — they perform.
              </p>
              <p>
                My focus is simple: clean architecture, clear interfaces, measurable outcomes, and shipping reliable software without unnecessary complexity.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-4 pt-2">
              <ResumeTriggerButton
                label="Get Resume"
                className="btn-primary rounded-full text-sm px-5 py-2.5 cursor-pointer"
              />
              <Link
                href="/services"
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-[var(--text-primary)] hover:text-[var(--accent-primary)] transition-colors group"
              >
                <span>Explore services</span>
                <ArrowRightIcon
                  className="w-4 h-4 transition-transform group-hover:translate-x-1"
                  aria-hidden="true"
                />
              </Link>
            </div>
          </div>

          {/* Right: Minimal Top 4 Milestones */}
          <div className="lg:col-span-5">
            <div className="rounded-2xl bg-[var(--bg-surface)] border border-[var(--border)] divide-y divide-[var(--border)]">
              {HIGHLIGHTS.map((item) => (
                <div key={item.title} className="p-5 flex items-start gap-4">
                  <span className="font-mono text-xs font-semibold text-[var(--accent-primary)] min-w-[54px] pt-0.5">
                    {item.year}
                  </span>
                  <div className="space-y-0.5">
                    <h3 className="font-display text-sm sm:text-[15px] font-bold text-[var(--text-primary)] leading-snug">
                      {item.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-[var(--text-muted)]">
                      {item.org}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
