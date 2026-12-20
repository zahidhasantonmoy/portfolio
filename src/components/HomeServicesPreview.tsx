import React from "react";
import Link from "next/link";
import {
  ArrowRightIcon,
  CheckCircleIcon,
  CodeBracketSquareIcon,
  CpuChipIcon,
  ChartBarIcon,
  ArrowTrendingUpIcon,
} from "@heroicons/react/24/outline";

const SERVICES = [
  {
    title: "Full-Stack Web & Mobile",
    subtitle: "Next.js · React · Node.js · Flutter",
    description:
      "End-to-end web platforms and mobile apps engineered for speed, security, and smooth scaling.",
    bullets: [
      "Responsive Next.js / React apps",
      "REST APIs & PostgreSQL / Supabase",
      "Auth, dashboards & deployment",
    ],
    icon: CodeBracketSquareIcon,
  },
  {
    title: "AI Agents & Automation",
    subtitle: "LLMs · RAG · Tool Calling · APIs",
    description:
      "Custom AI assistants and automated workflows that eliminate repetitive manual tasks.",
    bullets: [
      "Gemini / OpenAI agent integration",
      "RAG pipelines & streaming UI",
      "Webhooks & scheduled workflows",
    ],
    icon: CpuChipIcon,
  },
  {
    title: "Data Analytics & ML",
    subtitle: "Python · Pandas · Scikit-learn · SQL",
    description:
      "Transforming raw datasets into predictive models, clean reports, and practical business insights.",
    bullets: [
      "Exploratory analysis & dashboards",
      "Regression & classification models",
      "Automated data pipelines",
    ],
    icon: ChartBarIcon,
  },
  {
    title: "Digital Growth & SEO",
    subtitle: "Technical SEO · Analytics · SEM",
    description:
      "Helping shipped products rank, convert, and reach the right audience with data-backed strategy.",
    bullets: [
      "Technical SEO & schema markup",
      "Google Analytics & conversion tracking",
      "Content & search strategy",
    ],
    icon: ArrowTrendingUpIcon,
  },
] as const;

export default function HomeServicesPreview() {
  return (
    <section
      id="services"
      className="py-16 sm:py-24 bg-[var(--bg-base)] border-b border-[var(--border)]"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10 sm:mb-12">
          <div className="space-y-2 max-w-2xl">
            <p className="font-mono text-xs uppercase tracking-[0.16em] text-[var(--accent-primary)] font-semibold">
              Services
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[var(--text-primary)]">
              Engineering &amp; growth{" "}
              <span className="font-serif italic font-normal text-[var(--accent-primary)]">
                under one roof.
              </span>
            </h2>
          </div>

          <Link
            href="/services"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-[var(--text-primary)] hover:text-[var(--accent-primary)] transition-colors w-fit group"
          >
            <span>All services &amp; FAQ</span>
            <ArrowRightIcon
              className="w-4 h-4 transition-transform group-hover:translate-x-1"
              aria-hidden="true"
            />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {SERVICES.map(({ title, subtitle, description, bullets, icon: Icon }) => (
            <div
              key={title}
              className="group flex flex-col p-6 sm:p-7 rounded-2xl bg-[var(--bg-surface)] border border-[var(--border)] hover:border-[var(--accent-primary)] hover:-translate-y-1 transition-all duration-200"
            >
              <div className="w-11 h-11 rounded-xl bg-[var(--bg-tint)] border border-[var(--border)] text-[var(--accent-primary)] flex items-center justify-center mb-4">
                <Icon className="w-5 h-5" aria-hidden="true" />
              </div>

              <h3 className="font-display text-xl font-bold text-[var(--text-primary)]">
                {title}
              </h3>
              <p className="font-mono text-[11px] text-[var(--accent-primary)] mt-1 mb-3">
                {subtitle}
              </p>
              <p className="text-sm text-[var(--text-secondary)] leading-relaxed mb-4">
                {description}
              </p>

              <ul className="space-y-1.5 mb-5">
                {bullets.map((b) => (
                  <li key={b} className="flex items-start gap-2 text-xs sm:text-sm text-[var(--text-primary)]">
                    <CheckCircleIcon
                      className="w-4 h-4 text-[var(--accent-primary)] flex-shrink-0 mt-0.5"
                      aria-hidden="true"
                    />
                    <span>{b}</span>
                  </li>
                ))}
              </ul>

              <Link
                href="/services"
                className="mt-auto inline-flex items-center gap-1.5 text-sm font-semibold text-[var(--accent-primary)] hover:underline group/link w-fit"
              >
                <span>Learn More</span>
                <ArrowRightIcon
                  className="w-3.5 h-3.5 transition-transform group-hover/link:translate-x-1"
                  aria-hidden="true"
                />
              </Link>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
