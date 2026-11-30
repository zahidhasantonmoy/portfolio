import Link from "next/link";
import { FiArrowLeft, FiArrowRight } from "react-icons/fi";

interface PostNavProps {
  prev: { title_en: string; title_bn?: string | null; slug: string } | null;
  next: { title_en: string; title_bn?: string | null; slug: string } | null;
  lang?: "en" | "bn";
}

export default function PostNavigation({ prev, next, lang = "en" }: PostNavProps) {
  if (!prev && !next) return null;

  const prevTitle = lang === "bn" && prev?.title_bn ? prev.title_bn : prev?.title_en;
  const nextTitle = lang === "bn" && next?.title_bn ? next.title_bn : next?.title_en;

  const prevHref = lang === "bn" ? `/bn/blog/${prev?.slug}` : `/blog/${prev?.slug}`;
  const nextHref = lang === "bn" ? `/bn/blog/${next?.slug}` : `/blog/${next?.slug}`;

  return (
    <nav
      aria-label="Post navigation"
      className="mt-12 pt-8 border-t border-[var(--border)] grid grid-cols-1 sm:grid-cols-2 gap-4"
    >
      {prev ? (
        <Link
          href={prevHref}
          className="group p-5 rounded-2xl border border-[var(--border)] hover:border-[var(--accent-primary)]/50 transition-all shadow-card flex flex-col justify-between gap-2"
          style={{ background: "var(--bg-surface)" }}
        >
          <div className="flex items-center gap-2 font-mono text-xs font-semibold text-[var(--accent-primary)]">
            <FiArrowLeft className="w-3.5 h-3.5 group-hover:-translate-x-1 transition-transform" />
            <span>{lang === "bn" ? "পূর্ববর্তী পোস্ট" : "Previous Article"}</span>
          </div>
          <p className="font-display text-sm sm:text-base font-bold text-[var(--text-primary)] line-clamp-2 group-hover:text-[var(--accent-primary)] transition-colors">
            {prevTitle}
          </p>
        </Link>
      ) : (
        <div className="hidden sm:block" />
      )}

      {next ? (
        <Link
          href={nextHref}
          className="group p-5 rounded-2xl border border-[var(--border)] hover:border-[var(--accent-primary)]/50 transition-all shadow-card flex flex-col justify-between gap-2 text-left sm:text-right"
          style={{ background: "var(--bg-surface)" }}
        >
          <div className="flex items-center sm:justify-end gap-2 font-mono text-xs font-semibold text-[var(--accent-primary)]">
            <span>{lang === "bn" ? "পরবর্তী পোস্ট" : "Next Article"}</span>
            <FiArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
          </div>
          <p className="font-display text-sm sm:text-base font-bold text-[var(--text-primary)] line-clamp-2 group-hover:text-[var(--accent-primary)] transition-colors">
            {nextTitle}
          </p>
        </Link>
      ) : (
        <div className="hidden sm:block" />
      )}
    </nav>
  );
}
