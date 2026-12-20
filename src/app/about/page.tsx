import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowRightIcon,
  CodeBracketSquareIcon,
  CpuChipIcon,
  ChartBarIcon,
  ArrowTrendingUpIcon,
  SparklesIcon,
  BoltIcon,
  ShieldCheckIcon,
  AcademicCapIcon,
} from "@heroicons/react/24/outline";
import { education } from "@/data/education";
import { getGitHubStats } from "@/lib/github-stats";
import GitHubSection from "@/components/GitHubSection";
import Reveal from "@/components/Reveal";
import ResumeTriggerButton from "@/components/ResumeTriggerButton";

export const revalidate = 3600;

export const metadata: Metadata = {
  title: "About Me | Zahid Hasan Tonmoy — Full-Stack, AI, Data & Growth",
  description:
    "Learn about Zahid Hasan Tonmoy — B.Sc CSE student at BUBT, Full-Stack Developer, AI Agent Builder, Data Analyst, and Digital Marketer based in Dhaka, Bangladesh.",
  openGraph: {
    title: "About Zahid Hasan Tonmoy",
    description:
      "Story, GitHub activity, tech toolbox, milestones, and workflow of Zahid Hasan Tonmoy.",
    url: "https://zahidhasantonmoy.vercel.app/about",
    type: "profile",
    images: [
      {
        url: "https://zahidhasantonmoy.vercel.app/images/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "About Zahid Hasan Tonmoy",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "About Zahid Hasan Tonmoy",
    description:
      "Story, GitHub activity, tech toolbox, milestones, and workflow.",
    images: ["https://zahidhasantonmoy.vercel.app/images/og-image.jpg"],
  },
  alternates: {
    canonical: "https://zahidhasantonmoy.vercel.app/about",
  },
};

const TOOLBOX = [
  {
    title: "Full-Stack Web & Mobile",
    icon: CodeBracketSquareIcon,
    tools: ["Next.js", "React", "TypeScript", "Node.js", "Express.js", "PostgreSQL", "MongoDB", "Flutter", "Tailwind CSS"],
  },
  {
    title: "AI Agents & Automation",
    icon: CpuChipIcon,
    tools: ["OpenAI / Gemini", "Python", "RAG", "Tool Calling", "REST APIs", "Supabase", "Webhooks"],
  },
  {
    title: "Data Analytics & ML",
    icon: ChartBarIcon,
    tools: ["Pandas", "NumPy", "Scikit-learn", "TensorFlow", "PyTorch", "SQL", "Matplotlib"],
  },
  {
    title: "Digital Growth & SEO",
    icon: ArrowTrendingUpIcon,
    tools: ["Technical SEO", "Google Analytics", "SEM", "Content Marketing", "Schema / JSON-LD"],
  },
] as const;

const MILESTONES = [
  {
    year: "2025",
    title: "Digital Marketing — Top Performer",
    org: "BUBT - TAFE Certification",
    desc: "Recognized as Top Performer for practical SEO, analytics tracking, and growth strategy execution.",
  },
  {
    year: "2025",
    title: "Cyber Hygiene Training (Certified)",
    org: "Google.org & The Asia Foundation",
    desc: "Completed applied cybersecurity hygiene and threat-awareness certification.",
  },
  {
    year: "2024",
    title: "2nd Place — Software Project Showcase",
    org: "BUBT Brainstorming Week · CSE Dept",
    desc: "Awarded 2nd place for software architecture quality, execution, and live demonstration.",
  },
  {
    year: "2019",
    title: "Best Talent of the Year",
    org: "Creative Talent Search · Govt. of Bangladesh",
    desc: "National recognition for analytical thinking, creativity, and scientific curiosity.",
  },
] as const;

const WORKFLOW = [
  {
    step: "01",
    title: "Discovery",
    desc: "Clarify goals, users, constraints, and the simplest path to measurable outcomes.",
  },
  {
    step: "02",
    title: "Architecture",
    desc: "Design clean data models, API contracts, UI flows, and AI/analytics pipelines upfront.",
  },
  {
    step: "03",
    title: "Build & Automate",
    desc: "Ship fast, accessible, responsive code with thorough verification across viewports.",
  },
  {
    step: "04",
    title: "Launch & Grow",
    desc: "Deploy with SEO, structured data, analytics, and clear documentation ready for users.",
  },
] as const;

const VALUES = [
  {
    title: "Clarity Over Complexity",
    desc: "Interfaces and codebases should be effortless to understand and maintain.",
    icon: SparklesIcon,
  },
  {
    title: "Speed With Quality",
    desc: "Fast page loads, crisp interactions, and pragmatic engineering that ships on time.",
    icon: BoltIcon,
  },
  {
    title: "Measurable Impact",
    desc: "Every build connects technology directly to real user and business outcomes.",
    icon: ShieldCheckIcon,
  },
] as const;

export default async function AboutPage() {
  const githubStats = await getGitHubStats("zahidhasantonmoy").catch(() => null);

  return (
    <main className="min-h-screen bg-[var(--bg-base)] text-[var(--text-primary)]">
      {/* Unified Editorial Header */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pt-28 sm:pt-32 pb-12 border-b border-[var(--border)]">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6">
          <div className="space-y-3 max-w-2xl">
            <p className="font-mono text-xs uppercase tracking-[0.16em] text-[var(--accent-primary)] font-semibold">
              About Myself
            </p>
            <h1 className="font-display text-4xl sm:text-5xl font-extrabold tracking-tight leading-[1.08] text-[var(--text-primary)]">
              Engineer, analyst &amp;{" "}
              <span className="font-serif italic font-normal text-[var(--accent-primary)]">
                product builder.
              </span>
            </h1>
            <p className="text-base text-[var(--text-secondary)] leading-relaxed">
              Based in Dhaka, Bangladesh — combining Full-Stack development, AI agents, Data Analytics, and Digital Growth to turn ideas into products that perform.
            </p>
          </div>
          <div className="flex flex-wrap gap-3 flex-shrink-0">
            <ResumeTriggerButton
              label="Download CV"
              className="btn-primary rounded-full text-sm px-5 py-2.5 cursor-pointer"
            />
            <Link href="/work" className="btn-ghost rounded-full text-sm px-5 py-2.5">
              View Work
            </Link>
          </div>
        </div>
      </section>

      {/* Who I Am & My Toolbox */}
      <Reveal>
        <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-20">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
            <div className="lg:col-span-5 space-y-5">
              <div className="aspect-[4/4.2] max-w-[360px] rounded-3xl overflow-hidden bg-[var(--bg-surface-soft)] border border-[var(--border-strong)] shadow-md">
                <img
                  src="/images/optimized/portrait-street.webp"
                  alt="Zahid Hasan Tonmoy in Dhaka"
                  width={640}
                  height={672}
                  loading="eager"
                  className="w-full h-full object-cover object-top"
                />
              </div>
              <div className="space-y-3 text-sm sm:text-base text-[var(--text-secondary)] leading-relaxed max-w-md">
                <p>
                  I&apos;m pursuing a B.Sc in Computer Science &amp; Engineering at BUBT while building production web platforms, mobile apps, ML predictors, and AI automation systems.
                </p>
                <p>
                  Collaborating across both English and বাংলা with founders, teams, and clients worldwide.
                </p>
              </div>
            </div>

            <div className="lg:col-span-7 space-y-5">
              <div className="space-y-1.5">
                <p className="font-mono text-xs uppercase tracking-[0.16em] text-[var(--accent-primary)] font-semibold">
                  My Toolbox
                </p>
                <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-[var(--text-primary)]">
                  Technologies I work with daily
                </h2>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {TOOLBOX.map(({ title, icon: Icon, tools }) => (
                  <div
                    key={title}
                    className="p-5 rounded-2xl bg-[var(--bg-surface)] border border-[var(--border)] space-y-3"
                  >
                    <div className="flex items-center gap-2.5">
                      <div className="w-9 h-9 rounded-lg bg-[var(--bg-tint)] text-[var(--accent-primary)] flex items-center justify-center flex-shrink-0">
                        <Icon className="w-4 h-4" aria-hidden="true" />
                      </div>
                      <h3 className="font-display text-sm font-bold text-[var(--text-primary)]">
                        {title}
                      </h3>
                    </div>
                    <div className="flex flex-wrap gap-1.5">
                      {tools.map((tool) => (
                        <span
                          key={tool}
                          className="px-2.5 py-0.5 rounded-full text-[11px] font-mono bg-[var(--bg-surface-soft)] border border-[var(--border)] text-[var(--text-secondary)]"
                        >
                          {tool}
                        </span>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>
      </Reveal>

      {/* Live GitHub Contribution Heatmap */}
      <Reveal>
        <div className="border-y border-[var(--border)] bg-[var(--bg-surface-soft)]">
          <GitHubSection initialStats={githubStats} />
        </div>
      </Reveal>

      {/* Education Timeline */}
      <Reveal>
        <section id="education" className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-20">
          <div className="space-y-1.5 mb-10">
            <p className="font-mono text-xs uppercase tracking-[0.16em] text-[var(--accent-primary)] font-semibold">
              Education
            </p>
            <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-[var(--text-primary)]">
              Academic background
            </h2>
          </div>

          <div className="relative pl-6 sm:pl-8 border-l-2 border-[var(--border-strong)] space-y-6">
            {education.map((item) => (
              <div key={item.degree} className="relative">
                <span
                  aria-hidden="true"
                  className="absolute -left-[31px] sm:-left-[39px] top-5 w-3.5 h-3.5 rounded-full bg-[var(--accent-primary)] ring-4 ring-[var(--bg-base)]"
                />
                <div className="p-5 sm:p-6 rounded-2xl bg-[var(--bg-surface)] border border-[var(--border)] space-y-2">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="font-mono text-xs font-semibold text-[var(--accent-primary)]">
                      {item.period}
                    </span>
                    <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[11px] font-mono bg-[var(--bg-tint)] border border-[var(--border)] text-[var(--accent-primary)]">
                      <AcademicCapIcon className="w-3.5 h-3.5" aria-hidden="true" />
                      {item.grade}
                    </span>
                  </div>
                  <h3 className="font-display text-lg font-bold text-[var(--text-primary)]">
                    {item.degree}
                  </h3>
                  <p className="text-sm font-medium text-[var(--text-secondary)]">
                    {item.institution}
                  </p>
                  <p className="text-sm text-[var(--text-secondary)] leading-relaxed">
                    {item.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </section>
      </Reveal>

      {/* Milestones Vertical Timeline */}
      <Reveal>
        <section className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 pb-14 sm:pb-20">
          <div className="space-y-1.5 mb-10">
            <p className="font-mono text-xs uppercase tracking-[0.16em] text-[var(--accent-primary)] font-semibold">
              Milestones
            </p>
            <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-[var(--text-primary)]">
              Certifications &amp; honors
            </h2>
          </div>

          <div className="relative pl-6 sm:pl-8 border-l-2 border-[var(--border-strong)] space-y-6">
            {MILESTONES.map((item) => (
              <div key={item.title} className="relative">
                <span
                  aria-hidden="true"
                  className="absolute -left-[31px] sm:-left-[39px] top-5 w-3.5 h-3.5 rounded-full bg-[var(--accent-primary)] ring-4 ring-[var(--bg-base)]"
                />
                <div className="p-5 sm:p-6 rounded-2xl bg-[var(--bg-surface)] border border-[var(--border)] space-y-1.5">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="font-mono text-xs font-semibold text-[var(--accent-primary)]">
                      {item.year}
                    </span>
                    <span className="text-xs text-[var(--text-muted)]">{item.org}</span>
                  </div>
                  <h3 className="font-display text-lg font-bold text-[var(--text-primary)]">
                    {item.title}
                  </h3>
                  <p className="text-sm text-[var(--text-secondary)] leading-relaxed">
                    {item.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </section>
      </Reveal>

      {/* How I Work (4-Step Workflow) */}
      <Reveal>
        <section className="bg-[var(--bg-surface-soft)] border-y border-[var(--border)] py-14 sm:py-20">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="space-y-1.5 mb-10">
              <p className="font-mono text-xs uppercase tracking-[0.16em] text-[var(--accent-primary)] font-semibold">
                Process
              </p>
              <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-[var(--text-primary)]">
                How I work
              </h2>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {WORKFLOW.map((item) => (
                <div
                  key={item.step}
                  className="p-5 rounded-2xl bg-[var(--bg-surface)] border border-[var(--border)] space-y-2"
                >
                  <span className="font-mono text-xs font-semibold text-[var(--accent-primary)]">
                    {item.step}
                  </span>
                  <h3 className="font-display text-base font-bold text-[var(--text-primary)]">
                    {item.title}
                  </h3>
                  <p className="text-sm text-[var(--text-secondary)] leading-relaxed">
                    {item.desc}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>
      </Reveal>

      {/* Values & Bottom CTA */}
      <Reveal>
        <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-20 space-y-12">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {VALUES.map(({ title, desc, icon: Icon }) => (
              <div
                key={title}
                className="p-6 rounded-2xl bg-[var(--bg-surface)] border border-[var(--border)] space-y-2.5"
              >
                <div className="w-10 h-10 rounded-xl bg-[var(--bg-tint)] text-[var(--accent-primary)] flex items-center justify-center">
                  <Icon className="w-5 h-5" aria-hidden="true" />
                </div>
                <h3 className="font-display text-lg font-bold text-[var(--text-primary)]">
                  {title}
                </h3>
                <p className="text-sm text-[var(--text-secondary)] leading-relaxed">{desc}</p>
              </div>
            ))}
          </div>

          <div className="rounded-2xl bg-[var(--bg-surface-soft)] border border-[var(--border)] p-8 sm:p-10 flex flex-col sm:flex-row sm:items-center justify-between gap-6">
            <div className="space-y-1.5 max-w-xl">
              <h2 className="font-display text-2xl font-bold text-[var(--text-primary)]">
                Ready to build something together?
              </h2>
              <p className="text-sm sm:text-base text-[var(--text-secondary)]">
                Available for full-stack apps, AI automation, data analytics, and growth consulting.
              </p>
            </div>
            <Link
              href="/services#contact-form"
              className="btn-primary rounded-full text-sm px-6 py-3 w-fit flex-shrink-0 group"
            >
              <span>Start a Project</span>
              <ArrowRightIcon
                className="w-4 h-4 transition-transform group-hover:translate-x-1"
                aria-hidden="true"
              />
            </Link>
          </div>
        </section>
      </Reveal>
    </main>
  );
}
