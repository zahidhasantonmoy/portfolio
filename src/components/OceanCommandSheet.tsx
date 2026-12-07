"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import { usePathname, useRouter } from "next/navigation";
import { useTheme } from "next-themes";
import toast from "react-hot-toast";
import {
  MagnifyingGlassIcon,
  XMarkIcon,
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
  SparklesIcon,
  HashtagIcon,
} from "@heroicons/react/24/outline";

interface CommandItem {
  id: string;
  label: string;
  hint: string;
  group: "Sections" | "Pages" | "Quick Actions";
  keywords: string;
  icon: React.ComponentType<{ className?: string }>;
  action: () => void;
  external?: boolean;
}

interface OceanCommandSheetProps {
  isOpen: boolean;
  onClose: () => void;
  activeChapterLabel: string;
}

export default function OceanCommandSheet({
  isOpen,
  onClose,
  activeChapterLabel,
}: OceanCommandSheetProps) {
  const [query, setQuery] = useState("");
  const [selectedIndex, setSelectedIndex] = useState(0);
  const inputRef = useRef<HTMLInputElement | null>(null);
  const router = useRouter();
  const pathname = usePathname();
  const { resolvedTheme, setTheme } = useTheme();

  const navigateTo = (href: string) => {
    onClose();
    if (href.startsWith("/#")) {
      const id = href.replace("/#", "");
      if (pathname === "/") {
        const el = document.getElementById(id);
        if (el) {
          el.scrollIntoView({ behavior: "smooth" });
          window.history.pushState(null, "", `#${id}`);
          return;
        }
      }
      router.push(href);
      return;
    }
    if (href === "/" && pathname === "/") {
      window.scrollTo({ top: 0, behavior: "smooth" });
      return;
    }
    router.push(href);
  };

  const items: CommandItem[] = useMemo(() => {
    const isDark = resolvedTheme === "dark";
    return [
      // Sections
      {
        id: "sec-about",
        label: "01 · About Me",
        hint: "Engineer story, portraits & 8s intro",
        group: "Sections",
        keywords: "about bio intro story dhaka bubt",
        icon: HashtagIcon,
        action: () => navigateTo("/#about"),
      },
      {
        id: "sec-projects",
        label: "02 · Selected Projects",
        hint: "9+ shipped web, mobile, IoT & AI builds",
        group: "Sections",
        keywords: "projects portfolio flexpath jerseyvault vortex localdrop",
        icon: HashtagIcon,
        action: () => navigateTo("/#projects"),
      },
      {
        id: "sec-skills",
        label: "03 · Technical Stack",
        hint: "Filter builds by Next.js, MERN, Python & AI",
        group: "Sections",
        keywords: "skills stack tech react node python ml",
        icon: HashtagIcon,
        action: () => navigateTo("/#skills"),
      },
      {
        id: "sec-github",
        label: "04 · GitHub Telemetry",
        hint: "Live commits, streaks & open-source graph",
        group: "Sections",
        keywords: "github commits open source streak",
        icon: HashtagIcon,
        action: () => navigateTo("/#github"),
      },
      {
        id: "sec-contact",
        label: "08 · Contact & Inquiry",
        hint: "Direct channels & project brief form",
        group: "Sections",
        keywords: "contact hire email phone whatsapp message",
        icon: HashtagIcon,
        action: () => navigateTo("/#contact"),
      },

      // Pages
      {
        id: "page-home",
        label: "Home",
        hint: "Main portfolio canvas",
        group: "Pages",
        keywords: "home start top index",
        icon: HomeIcon,
        action: () => navigateTo("/"),
      },
      {
        id: "page-work",
        label: "Work & Case Studies",
        hint: "Deep architectural post-mortems",
        group: "Pages",
        keywords: "work case studies architecture jerseyvault",
        icon: BriefcaseIcon,
        action: () => navigateTo("/work"),
      },
      {
        id: "page-services",
        label: "Services & Hire Me",
        hint: "Full-Stack MVP, AI Agents & consulting",
        group: "Pages",
        keywords: "services freelance hire consulting mvp",
        icon: WrenchScrewdriverIcon,
        action: () => navigateTo("/services"),
      },
      {
        id: "page-blog",
        label: "Tech Blog (English)",
        hint: "MERN, Next.js, PostgreSQL & AI guides",
        group: "Pages",
        keywords: "blog articles tutorials writing english",
        icon: BookOpenIcon,
        action: () => navigateTo("/blog"),
      },
      {
        id: "page-blog-bn",
        label: "বাংলা টেক ব্লগ",
        hint: "বাংলায় প্রোগ্রামিং ও ইঞ্জিনিয়ারিং নোটস",
        group: "Pages",
        keywords: "bangla bengali blog bn বাংলা ব্লগ",
        icon: LanguageIcon,
        action: () => navigateTo("/bn/blog"),
      },
      {
        id: "page-journal",
        label: "Dev Journal",
        hint: "Daily engineering logs & breakthroughs",
        group: "Pages",
        keywords: "journal daily logs notes",
        icon: CalendarDaysIcon,
        action: () => navigateTo("/journal"),
      },
      {
        id: "page-links",
        label: "Social Hub & Links",
        hint: "All verified social & developer profiles",
        group: "Pages",
        keywords: "links social hub telegram linkedin github",
        icon: LinkIcon,
        action: () => navigateTo("/links"),
      },
      {
        id: "page-newsletter",
        label: "Engineering Dispatches",
        hint: "Subscribe to curated technical notes",
        group: "Pages",
        keywords: "newsletter subscribe email updates",
        icon: EnvelopeIcon,
        action: () => navigateTo("/newsletter"),
      },

      // Quick Actions
      {
        id: "act-resume",
        label: "Request Resume & CV",
        hint: "Open direct recruiter & client request drawer",
        group: "Quick Actions",
        keywords: "resume cv download hire recruiter",
        icon: DocumentTextIcon,
        action: () => {
          onClose();
          window.dispatchEvent(new CustomEvent("open-resume-drawer"));
        },
      },
      {
        id: "act-theme",
        label: isDark ? "Switch to Arctic Light Mode" : "Switch to Abyssal Dark Mode",
        hint: "Toggle Coolors Ocean light / dark theme",
        group: "Quick Actions",
        keywords: "theme dark light mode ocean arctic abyssal",
        icon: isDark ? SunIcon : MoonIcon,
        action: () => {
          setTheme(isDark ? "light" : "dark");
          onClose();
        },
      },
      {
        id: "act-email",
        label: "Copy Direct Email",
        hint: "zahidhasantonmoy.dev@gmail.com",
        group: "Quick Actions",
        keywords: "copy email mail contact address",
        icon: ClipboardDocumentIcon,
        action: () => {
          navigator.clipboard
            ?.writeText("zahidhasantonmoy.dev@gmail.com")
            .then(() => toast.success("Email copied to clipboard"))
            .catch(() => toast.error("Could not copy email"));
          onClose();
        },
      },
      {
        id: "act-github",
        label: "Open GitHub Profile",
        hint: "github.com/zahidhasantonmoy",
        group: "Quick Actions",
        keywords: "github repos source code external",
        icon: ArrowUpRightIcon,
        external: true,
        action: () => {
          onClose();
          window.open("https://github.com/zahidhasantonmoy", "_blank", "noopener,noreferrer");
        },
      },
    ];
  }, [pathname, resolvedTheme, setTheme]);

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
    if (isOpen) {
      setQuery("");
      setSelectedIndex(0);
      window.setTimeout(() => inputRef.current?.focus(), 30);
    }
  }, [isOpen]);

  useEffect(() => {
    setSelectedIndex(0);
  }, [query]);

  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.preventDefault();
        onClose();
      } else if (e.key === "ArrowDown") {
        e.preventDefault();
        setSelectedIndex((prev) => (filtered.length ? (prev + 1) % filtered.length : 0));
      } else if (e.key === "ArrowUp") {
        e.preventDefault();
        setSelectedIndex((prev) =>
          filtered.length ? (prev - 1 + filtered.length) % filtered.length : 0
        );
      } else if (e.key === "Enter" && filtered[selectedIndex]) {
        e.preventDefault();
        filtered[selectedIndex].action();
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [isOpen, filtered, selectedIndex, onClose]);

  if (!isOpen) return null;

  const groups: Array<CommandItem["group"]> = ["Sections", "Pages", "Quick Actions"];

  return (
    <div
      className="fixed inset-0 z-[120] flex items-end sm:items-start justify-center p-3 sm:pt-20 sm:px-6 bg-[#03045E]/55 dark:bg-[#020520]/75 backdrop-blur-md"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label="Ocean Compass Command Navigator"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-xl rounded-3xl bg-[var(--bg-surface)] border border-[var(--border-strong)] shadow-ocean-lg overflow-hidden max-h-[82vh] flex flex-col"
      >
        {/* Top Ocean Spectrum Accent Hairline */}
        <div
          className="h-1 w-full bg-gradient-to-r from-[#03045E] via-[#0077B6] to-[#00B4D8]"
          aria-hidden="true"
        />

        {/* Search Input Header */}
        <div className="px-4 sm:px-5 py-3.5 border-b border-[var(--border)] flex items-center gap-3">
          <MagnifyingGlassIcon
            className="w-5 h-5 text-[var(--accent-primary)] flex-shrink-0"
            aria-hidden="true"
          />
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Jump to a section, page, or action..."
            aria-label="Search navigation commands"
            className="flex-1 bg-transparent text-sm sm:text-base text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:outline-none"
          />
          <span className="hidden sm:inline-flex items-center px-2 py-0.5 rounded-md font-mono text-[10px] bg-[var(--bg-surface-soft)] text-[var(--text-muted)] border border-[var(--border)]">
            ESC
          </span>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close command navigator"
            className="w-9 h-9 rounded-xl inline-flex items-center justify-center text-[var(--text-muted)] hover:text-[var(--text-primary)] hover:bg-[var(--bg-surface-hover)] transition-colors cursor-pointer"
          >
            <XMarkIcon className="w-5 h-5" aria-hidden="true" />
          </button>
        </div>

        {/* Command Results */}
        <div className="overflow-y-auto p-3 space-y-4">
          {filtered.length === 0 ? (
            <div className="py-10 text-center space-y-1.5">
              <p className="font-display font-bold text-base text-[var(--text-primary)]">
                No matching destination
              </p>
              <p className="text-xs text-[var(--text-muted)]">
                Try searching &ldquo;projects&rdquo;, &ldquo;blog&rdquo;, &ldquo;resume&rdquo;, or &ldquo;theme&rdquo;.
              </p>
            </div>
          ) : (
            groups.map((groupName) => {
              const groupItems = filtered.filter((item) => item.group === groupName);
              if (groupItems.length === 0) return null;

              return (
                <div key={groupName}>
                  <p className="px-3 pb-1.5 font-mono text-[10px] uppercase tracking-[0.18em] text-[var(--accent-primary)] font-semibold">
                    {groupName}
                  </p>
                  <div className="space-y-1">
                    {groupItems.map((item) => {
                      const flatIdx = filtered.findIndex((f) => f.id === item.id);
                      const isSelected = flatIdx === selectedIndex;
                      const Icon = item.icon;
                      return (
                        <button
                          key={item.id}
                          type="button"
                          onMouseEnter={() => setSelectedIndex(flatIdx)}
                          onClick={item.action}
                          className={`w-full flex items-center justify-between gap-3 px-3.5 py-2.5 rounded-2xl text-left transition-colors cursor-pointer ${
                            isSelected
                              ? "bg-[#CAF0F8]/80 dark:bg-[#0077B6]/35 text-[#03045E] dark:text-white"
                              : "text-[var(--text-primary)] hover:bg-[var(--bg-surface-soft)]"
                          }`}
                        >
                          <div className="flex items-center gap-3 min-w-0">
                            <span
                              className={`w-8 h-8 rounded-xl flex items-center justify-center flex-shrink-0 ${
                                isSelected
                                  ? "bg-[#0077B6] text-white dark:bg-[#00B4D8] dark:text-[#020520]"
                                  : "bg-[var(--bg-surface-soft)] text-[var(--accent-primary)] border border-[var(--border)]"
                              }`}
                            >
                              <Icon className="w-4 h-4" />
                            </span>
                            <div className="min-w-0">
                              <p className="text-sm font-semibold truncate">{item.label}</p>
                              <p className="text-xs text-[var(--text-muted)] truncate">
                                {item.hint}
                              </p>
                            </div>
                          </div>
                          <span className="font-mono text-[10px] text-[var(--text-muted)] flex-shrink-0">
                            {item.external ? "↗" : "↵"}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </div>
              );
            })
          )}
        </div>

        {/* Footer Telemetry */}
        <div className="px-4 py-2.5 border-t border-[var(--border)] bg-[var(--bg-surface-soft)] flex items-center justify-between gap-2 text-[11px] font-mono text-[var(--text-muted)]">
          <span className="inline-flex items-center gap-1.5 truncate">
            <SparklesIcon className="w-3.5 h-3.5 text-[var(--accent-primary)] flex-shrink-0" />
            <span className="truncate">Now viewing: {activeChapterLabel}</span>
          </span>
          <span className="hidden sm:inline whitespace-nowrap">↑↓ navigate · ↵ open</span>
        </div>
      </div>
    </div>
  );
}
