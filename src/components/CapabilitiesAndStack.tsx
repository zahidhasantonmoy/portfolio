import React from "react";
import {
  CodeBracketSquareIcon,
  CpuChipIcon,
  ChartBarIcon,
  ArrowTrendingUpIcon,
} from "@heroicons/react/24/outline";

const PILLARS = [
  {
    num: "01",
    title: "Full-Stack Web & Mobile",
    description:
      "End-to-end web platforms and mobile apps engineered for speed, reliability, and clean UX.",
    tools: ["Next.js", "React", "Node.js", "TypeScript", "PostgreSQL", "Flutter"],
    icon: CodeBracketSquareIcon,
  },
  {
    num: "02",
    title: "AI Agents & Automation",
    description:
      "Custom LLM workflows, autonomous assistants, and smart API integrations that save time.",
    tools: ["OpenAI / Gemini", "Python", "RAG", "REST APIs", "Supabase"],
    icon: CpuChipIcon,
  },
  {
    num: "03",
    title: "Data Analytics & ML",
    description:
      "Turning messy datasets into predictive models, clear visual reports, and actionable insights.",
    tools: ["Pandas", "NumPy", "Scikit-learn", "SQL", "Matplotlib"],
    icon: ChartBarIcon,
  },
  {
    num: "04",
    title: "Digital Growth & SEO",
    description:
      "Technical SEO, analytics setup, and growth strategy so shipped products actually reach users.",
    tools: ["Technical SEO", "Google Analytics", "SEM", "Content Strategy"],
    icon: ArrowTrendingUpIcon,
  },
] as const;

export default function CapabilitiesAndStack() {
  return (
    <section
      id="skills"
      className="py-16 sm:py-24 bg-[var(--bg-base)] border-b border-[var(--border)]"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="space-y-2 max-w-2xl mb-10 sm:mb-12">
          <p className="font-mono text-xs uppercase tracking-[0.16em] text-[var(--accent-primary)] font-semibold">
            What I Do &amp; Stack
          </p>
          <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[var(--text-primary)]">
            Engineering &amp; growth{" "}
            <span className="font-serif italic font-normal text-[var(--accent-primary)]">
              under one roof.
            </span>
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {PILLARS.map(({ num, title, description, tools, icon: Icon }) => (
            <div
              key={num}
              className="flex flex-col gap-4 p-6 sm:p-7 rounded-2xl bg-[var(--bg-surface)] border border-[var(--border)] hover:border-[var(--border-strong)] transition-colors"
            >
              <div className="flex items-start justify-between gap-4">
                <div className="w-10 h-10 rounded-xl bg-[var(--bg-tint)] border border-[var(--border)] text-[var(--accent-primary)] flex items-center justify-center flex-shrink-0">
                  <Icon className="w-5 h-5" aria-hidden="true" />
                </div>
                <span className="font-mono text-xs text-[var(--text-muted)]">
                  {num}
                </span>
              </div>

              <div className="space-y-1.5">
                <h3 className="font-display text-xl font-bold text-[var(--text-primary)]">
                  {title}
                </h3>
                <p className="text-sm text-[var(--text-secondary)] leading-relaxed">
                  {description}
                </p>
              </div>

              <div className="mt-auto pt-3 flex flex-wrap gap-1.5">
                {tools.map((tool) => (
                  <span
                    key={tool}
                    className="px-2.5 py-1 rounded-full text-[11px] font-mono bg-[var(--bg-surface-soft)] border border-[var(--border)] text-[var(--text-secondary)]"
                  >
                    {tool}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
