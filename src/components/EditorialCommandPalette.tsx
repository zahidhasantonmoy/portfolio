"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import { usePathname, useRouter } from "next/navigation";
import { useTheme } from "next-themes";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import toast from "react-hot-toast";
import {
  MagnifyingGlassIcon,
  HomeIcon,
  BriefcaseIcon,
  WrenchScrewdriverIcon,
  BookOpenIcon,
  LanguageIcon,
  CalendarDaysIcon,
  LinkIcon,
  EnvelopeIcon,
  DocumentTextIcon,
  SunIcon,
  MoonIcon,
  ClipboardDocumentIcon,
  ArrowUpRightIcon,
  HashtagIcon,
  XMarkIcon,
  UserIcon,
} from "@heroicons/react/24/outline";

interface CommandItem {
  id: string;
  group: "Pages" | "Sections" | "Actions";
  label: string;
  hint: string;
  keywords: string;
  icon: React.ComponentType<{ className?: string }>;
  onSelect: () => void;
  external?: boolean;
}

interface EditorialCommandPaletteProps {
  open: boolean;
  onClose: () => void;
}

const SILK_EASE = [0.22, 1, 0.36, 1] as const;

export default function EditorialCommandPalette({
  open,
  onClose,
}: EditorialCommandPaletteProps) {
  const router = useRouter();
  const pathname = usePathname();
  const { resolvedTheme, setTheme } = useTheme();
  const prefersReduced = useReducedMotion();

  const [query, setQuery] = useState("");
  const [activeIndex, setActiveIndex] = useState(0);
  const inputRef = useRef<HTMLInputElement | null>(null);

  const isDark = resolvedTheme === "dark";

  const navigate = (href: string) => {
    onClose();
    router.push(href);
  };

  const jumpToSection = (sectionId: string) => {
    onClose();
    if (pathname === "/") {
      if (sectionId === "home") {
        window.scrollTo({ top: 0, behavior: "smooth" });
      } else {
        document.getElementById(sectionId)?.scrollIntoView({ behavior: "smooth" });
        window.history.pushState(null, "", `#${sectionId}`);
      }
      return;
    }
    router.push(sectionId === "home" ? "/" : `/#${sectionId}`);
  };

  const items: CommandItem[] = useMemo(
    () => [
      // Pages
      {
        id: "page-home",
        group: "Pages",
        label: "Home",
        hint: "Overview & featured builds",
        keywords: "home index portfolio overview",
        icon: HomeIcon,
        onSelect: () => navigate("/"),
      },
      {
        id: "page-about",
        group: "Pages",
        label: "About",
        hint: "Story, GitHub activity & toolbox",
        keywords: "about bio github timeline skills education",
        icon: UserIcon,
        onSelect: () => navigate("/about"),
      },
      {
        id: "page-work",
        group: "Pages",
        label: "Work & Case Studies",
        hint: "Architecture & shipped builds",
        keywords: "work projects case studies portfolio",
        icon: BriefcaseIcon,
        onSelect: () => navigate("/work"),
      },
      {
        id: "page-services",
        group: "Pages",
        label: "Services",
        hint: "Full-Stack MVPs, AI Agents & consulting",
        keywords: "services freelance hire consulting",
        icon: WrenchScrewdriverIcon,
        onSelect: () => navigate("/services"),
      },
      {
        id: "page-blog",
        group: "Pages",
        label: "Tech Blog",
        hint: "Next.js, MERN, PostgreSQL & AI guides",
        keywords: "blog articles writing engineering",
        icon: BookOpenIcon,
        onSelect: () => navigate("/blog"),
      },
      {
        id: "page-bn-blog",
        group: "Pages",
        label: "বাংলা ব্লগ",
        hint: "বাংলায় প্রোগ্রামিং ও এআই নোটস",
        keywords: "bangla bengali blog বাংলা",
        icon: LanguageIcon,
        onSelect: () => navigate("/bn/blog"),
      },
      {
        id: "page-journal",
        group: "Pages",
        label: "Dev Journal",
        hint: "Daily engineering logs & breakthroughs",
        keywords: "journal diary logs notes",
        icon: CalendarDaysIcon,
        onSelect: () => navigate("/journal"),
      },
      {
        id: "page-links",
        group: "Pages",
        label: "Social Hub",
        hint: "All verified profiles & direct links",
        keywords: "links socials profiles github linkedin",
        icon: LinkIcon,
        onSelect: () => navigate("/links"),
      },
      {
        id: "page-newsletter",
        group: "Pages",
        label: "Newsletter",
        hint: "Curated engineering dispatches",
        keywords: "newsletter subscribe email updates",
        icon: EnvelopeIcon,
        onSelect: () => navigate("/newsletter"),
      },

      // Homepage Sections
      {
        id: "sec-about",
        group: "Sections",
        label: "About Zahid",
        hint: "Story, intro reel & background",
        keywords: "about bio intro story",
        icon: HashtagIcon,
        onSelect: () => jumpToSection("about"),
      },
      {
        id: "sec-projects",
        group: "Sections",
        label: "Selected Projects",
        hint: "9+ shipped web, mobile & AI builds",
        keywords: "projects showcase builds",
        icon: HashtagIcon,
        onSelect: () => jumpToSection("projects"),
      },
      {
        id: "sec-skills",
        group: "Sections",
        label: "Technical Stack",
        hint: "Frameworks, AI/ML & databases",
        keywords: "skills tech stack tools",
        icon: HashtagIcon,
        onSelect: () => jumpToSection("skills"),
      },
      {
        id: "sec-contact",
        group: "Sections",
        label: "Contact",
        hint: "Start a project or say hello",
        keywords: "contact email message hire",
        icon: HashtagIcon,
        onSelect: () => jumpToSection("contact"),
      },

      // Quick Actions
      {
        id: "act-resume",
        group: "Actions",
        label: "Request Resume & CV",
        hint: "Open direct resume drawer",
        keywords: "resume cv download pdf",
        icon: DocumentTextIcon,
        onSelect: () => {
          onClose();
          window.dispatchEvent(new CustomEvent("open-resume-drawer"));
        },
      },
      {
        id: "act-theme",
        group: "Actions",
        label: isDark ? "Switch to Ivory Light Mode" : "Switch to Obsidian Dark Mode",
        hint: "Toggle editorial color theme",
        keywords: "theme dark light mode color",
        icon: isDark ? SunIcon : MoonIcon,
        onSelect: () => {
          setTheme(isDark ? "light" : "dark");
          onClose();
        },
      },
      {
        id: "act-email",
        group: "Actions",
        label: "Copy Email Address",
        hint: "zahidhasantonmoy.dev@gmail.com",
        keywords: "copy email mail contact",
        icon: ClipboardDocumentIcon,
        onSelect: () => {
          navigator.clipboard
            ?.writeText("zahidhasantonmoy.dev@gmail.com")
            .then(() => toast.success("Email copied to clipboard"))
            .catch(() => toast.error("Could not copy email"));
          onClose();
        },
      },
      {
        id: "act-github",
        group: "Actions",
        label: "Open GitHub",
        hint: "github.com/zahidhasantonmoy",
        keywords: "github code repos",
        icon: ArrowUpRightIcon,
        external: true,
        onSelect: () => {
          window.open("https://github.com/zahidhasantonmoy", "_blank", "noopener,noreferrer");
          onClose();
        },
      },
      {
        id: "act-linkedin",
        group: "Actions",
        label: "Open LinkedIn",
        hint: "linkedin.com/in/zahidhasantonmoy",
        keywords: "linkedin profile connect",
        icon: ArrowUpRightIcon,
        external: true,
        onSelect: () => {
          window.open(
            "https://www.linkedin.com/in/zahidhasantonmoy/",
            "_blank",
            "noopener,noreferrer"
          );
          onClose();
        },
      },
    ],
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [isDark, pathname]
  );

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return items;
    return items.filter(
      (item) =>
        item.label.toLowerCase().includes(q) ||
        item.hint.toLowerCase().includes(q) ||
        item.keywords.toLowerCase().includes(q) ||
        item.group.toLowerCase().includes(q)
    );
  }, [items, query]);

  useEffect(() => {
    setActiveIndex(0);
  }, [query, open]);

  useEffect(() => {
    if (!open) return;
    setQuery("");
    document.body.style.overflow = "hidden";
    const timer = window.setTimeout(() => {
      inputRef.current?.focus({ preventScroll: true });
    }, 60);

    return () => {
      window.clearTimeout(timer);
      document.body.style.overflow = "";
    };
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.preventDefault();
        onClose();
      } else if (e.key === "ArrowDown") {
        e.preventDefault();
        setActiveIndex((prev) => (filtered.length > 0 ? (prev + 1) % filtered.length : 0));
      } else if (e.key === "ArrowUp") {
        e.preventDefault();
        setActiveIndex((prev) =>
          filtered.length > 0 ? (prev - 1 + filtered.length) % filtered.length : 0
        );
      } else if (e.key === "Enter" && filtered[activeIndex]) {
        e.preventDefault();
        filtered[activeIndex].onSelect();
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open, filtered, activeIndex, onClose]);

  const groups: Array<"Pages" | "Sections" | "Actions"> = ["Pages", "Sections", "Actions"];

  return (
    <AnimatePresence>
      {open && (
        <div
          className="fixed inset-0 z-[70] flex items-start justify-center pt-[10vh] sm:pt-[14vh] px-4"
          role="dialog"
          aria-modal="true"
          aria-label="Quick navigation command palette"
        >
          {/* Warm Editorial Scrim */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.18 }}
            onClick={onClose}
            className="fixed inset-0 bg-[#111827]/35 dark:bg-black/70 backdrop-blur-sm"
            aria-hidden="true"
          />

          {/* Command Sheet */}
          <motion.div
            initial={prefersReduced ? { opacity: 0 } : { opacity: 0, y: -10, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={prefersReduced ? { opacity: 0 } : { opacity: 0, y: -8, scale: 0.98 }}
            transition={{ duration: 0.22, ease: SILK_EASE }}
            className="relative z-10 w-full max-w-xl rounded-2xl bg-[var(--bg-surface)] border border-[var(--border-strong)] shadow-editorial-lg overflow-hidden"
          >
            {/* Search Input Header */}
            <div className="flex items-center gap-3 px-4 h-14 border-b border-[var(--border)]">
              <MagnifyingGlassIcon
                className="w-4 h-4 text-[var(--text-muted)] flex-shrink-0"
                aria-hidden="true"
              />
              <input
                ref={inputRef}
                id="editorial-command-search"
                name="commandSearch"
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Jump to a page, section, or action..."
                aria-label="Search pages, sections, and actions"
                className="flex-1 min-w-0 bg-transparent text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:outline-none"
              />
              <button
                type="button"
                onClick={onClose}
                aria-label="Close command palette"
                className="inline-flex items-center justify-center w-8 h-8 rounded-lg text-[var(--text-muted)] hover:text-[var(--text-primary)] hover:bg-[var(--bg-surface-soft)] transition-colors cursor-pointer"
              >
                <XMarkIcon className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>

            {/* Filtered Results */}
            <div className="max-h-[58vh] overflow-y-auto overflow-x-hidden p-2">
              {filtered.length === 0 ? (
                <p className="py-10 text-center text-sm text-[var(--text-muted)]">
                  No match for &ldquo;{query}&rdquo;. Try &ldquo;Work&rdquo;, &ldquo;Blog&rdquo;, or &ldquo;Resume&rdquo;.
                </p>
              ) : (
                groups.map((group) => {
                  const groupItems = filtered.filter((item) => item.group === group);
                  if (groupItems.length === 0) return null;

                  return (
                    <div key={group} className="mb-2 last:mb-0">
                      <p className="px-3 pt-2 pb-1.5 font-mono text-[11px] uppercase tracking-[0.14em] text-[var(--text-muted)]">
                        {group}
                      </p>
                      <ul className="space-y-0.5">
                        {groupItems.map((item) => {
                          const flatIdx = filtered.findIndex((f) => f.id === item.id);
                          const isSelected = flatIdx === activeIndex;
                          const Icon = item.icon;
                          return (
                            <li key={item.id}>
                              <button
                                type="button"
                                onMouseEnter={() => setActiveIndex(flatIdx)}
                                onClick={item.onSelect}
                                className={`w-full flex items-center justify-between gap-3 px-3 py-2.5 rounded-xl text-left transition-colors cursor-pointer ${
                                  isSelected
                                    ? "bg-[var(--bg-surface-soft)] text-[var(--text-primary)]"
                                    : "text-[var(--text-secondary)] hover:bg-[var(--bg-surface-soft)]"
                                }`}
                              >
                                <span className="flex items-center gap-3 min-w-0">
                                  <span
                                    className={`w-8 h-8 rounded-lg border flex items-center justify-center flex-shrink-0 transition-colors ${
                                      isSelected
                                        ? "bg-[var(--bg-surface)] border-[var(--accent-primary)] text-[var(--accent-primary)]"
                                        : "bg-[var(--bg-base)] border-[var(--border)] text-[var(--text-muted)]"
                                    }`}
                                  >
                                    <Icon className="w-4 h-4" aria-hidden="true" />
                                  </span>
                                  <span className="min-w-0">
                                    <span className="block text-sm font-medium text-[var(--text-primary)] truncate">
                                      {item.label}
                                    </span>
                                    <span className="block text-xs text-[var(--text-muted)] truncate">
                                      {item.hint}
                                    </span>
                                  </span>
                                </span>
                                {isSelected && (
                                  <span className="font-mono text-[10px] px-1.5 py-0.5 rounded bg-[var(--bg-surface)] border border-[var(--border)] text-[var(--text-muted)] flex-shrink-0">
                                    ↵
                                  </span>
                                )}
                              </button>
                            </li>
                          );
                        })}
                      </ul>
                    </div>
                  );
                })
              )}
            </div>

            {/* Footer Key Hints */}
            <div className="px-4 py-2.5 border-t border-[var(--border)] bg-[var(--bg-surface-soft)]/70 flex items-center justify-between text-[11px] font-mono text-[var(--text-muted)]">
              <div className="flex items-center gap-3">
                <span>↑↓ Navigate</span>
                <span>↵ Open</span>
              </div>
              <span>ESC Close</span>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
