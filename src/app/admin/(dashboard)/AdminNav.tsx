"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { signOut } from "next-auth/react";
import {
  FiHome,
  FiFileText,
  FiCalendar,
  FiSearch,
  FiShare2,
  FiImage,
  FiBook,
  FiFolder,
  FiCpu,
  FiMessageSquare,
  FiUsers,
  FiSend,
  FiExternalLink,
  FiPlus,
  FiLogOut,
  FiMenu,
  FiX,
} from "react-icons/fi";
import ThemeSwitcher from "@/components/ThemeSwitcher";

const navGroups = [
  {
    title: "Overview",
    items: [
      { href: "/admin", label: "Dashboard", icon: FiHome },
      { href: "/admin/audit", label: "SEO & Link Audit", icon: FiSearch },
    ],
  },
  {
    title: "Publishing",
    items: [
      { href: "/admin/posts", label: "Blog Posts", icon: FiFileText },
      { href: "/admin/calendar", label: "Calendar", icon: FiCalendar },
      { href: "/admin/journal/new", label: "Dev Journal", icon: FiBook },
      { href: "/admin/media", label: "Media Library", icon: FiImage },
      { href: "/admin/social", label: "Social Posts", icon: FiShare2 },
    ],
  },
  {
    title: "Portfolio",
    items: [
      { href: "/admin/projects", label: "Projects", icon: FiFolder },
      { href: "/admin/skills", label: "Skills", icon: FiCpu },
    ],
  },
  {
    title: "Audience",
    items: [
      { href: "/admin/messages", label: "Messages", icon: FiMessageSquare },
      { href: "/admin/subscribers", label: "Subscribers", icon: FiUsers },
      { href: "/admin/campaigns", label: "Campaigns", icon: FiSend },
    ],
  },
];

export default function AdminNav({
  userEmail,
  initialUnreadCount = 0,
}: {
  userEmail: string;
  initialUnreadCount?: number;
}) {
  const pathname = usePathname();
  const [unreadCount, setUnreadCount] = useState<number>(initialUnreadCount);
  const [isMobileOpen, setIsMobileOpen] = useState(false);

  useEffect(() => {
    setIsMobileOpen(false);
  }, [pathname]);

  useEffect(() => {
    setUnreadCount(initialUnreadCount);
  }, [initialUnreadCount]);

  useEffect(() => {
    let isMounted = true;
    async function checkNotifications() {
      try {
        const res = await fetch("/api/admin/notifications");
        if (res.ok) {
          const data = await res.json();
          if (isMounted && typeof data.unreadMessages === "number") {
            setUnreadCount(data.unreadMessages);
          }
        }
      } catch {
        // silent polling
      }
    }

    const interval = setInterval(checkNotifications, 30000);
    return () => {
      isMounted = false;
      clearInterval(interval);
    };
  }, []);

  async function handleLogout() {
    await signOut({ callbackUrl: "/admin/login" });
  }

  return (
    <>
      {/* Mobile Top Bar */}
      <header className="lg:hidden fixed top-0 left-0 right-0 h-16 bg-[var(--glass-bg)] backdrop-blur-xl border-b border-[var(--border)] flex items-center justify-between px-4 z-40">
        <div className="flex items-center gap-2.5 min-w-0">
          <div className="relative w-8 h-8 rounded-xl overflow-hidden border border-[var(--border-strong)] flex-shrink-0">
            <img
              src="/images/portrait-cafe.jpg"
              alt="Zahid Studio CMS"
              className="w-full h-full object-cover"
            />
          </div>
          <div className="min-w-0">
            <p className="font-display font-bold text-sm text-[var(--text-primary)] leading-tight">
              Studio CMS
            </p>
            <p className="font-mono text-[10px] text-[var(--text-muted)] truncate max-w-[140px]">
              {userEmail}
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2">
          {unreadCount > 0 && (
            <Link
              href="/admin/messages"
              className="inline-flex items-center gap-1 px-2 py-1 rounded-md text-xs font-mono font-semibold bg-rose-500/15 text-rose-500"
            >
              <FiMessageSquare className="w-3.5 h-3.5" />
              <span>{unreadCount}</span>
            </Link>
          )}
          <ThemeSwitcher />
          <button
            onClick={() => setIsMobileOpen(!isMobileOpen)}
            type="button"
            aria-label="Toggle admin navigation"
            className="w-9 h-9 rounded-lg border border-[var(--border)] bg-[var(--bg-surface)] text-[var(--text-secondary)] hover:text-[var(--text-primary)] inline-flex items-center justify-center"
          >
            {isMobileOpen ? <FiX className="w-5 h-5" /> : <FiMenu className="w-5 h-5" />}
          </button>
        </div>
      </header>

      {isMobileOpen && (
        <div
          onClick={() => setIsMobileOpen(false)}
          className="lg:hidden fixed inset-0 bg-black/60 backdrop-blur-sm z-40"
        />
      )}

      {/* Architectural Hairline Sidebar */}
      <aside
        className={`fixed left-0 top-0 h-full w-64 border-r border-[var(--border)] flex flex-col z-50 transition-transform duration-200 ease-out ${
          isMobileOpen ? "translate-x-0 shadow-2xl" : "-translate-x-full lg:translate-x-0"
        }`}
        style={{ background: "var(--bg-surface)" }}
      >
        <div className="px-5 py-4 border-b border-[var(--border)] flex items-center justify-between gap-2">
          <Link href="/admin" className="flex items-center gap-2.5 min-w-0">
            <div className="relative w-8 h-8 rounded-xl overflow-hidden border border-[var(--border-strong)] flex-shrink-0">
              <img
                src="/images/portrait-cafe.jpg"
                alt="Zahid Studio CMS"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="min-w-0">
              <p className="font-display font-bold text-sm text-[var(--text-primary)] leading-tight">
                Studio CMS
              </p>
              <p className="font-mono text-[10px] text-[var(--text-muted)] truncate">{userEmail}</p>
            </div>
          </Link>
          <div className="hidden lg:block">
            <ThemeSwitcher />
          </div>
          <button
            onClick={() => setIsMobileOpen(false)}
            className="lg:hidden p-1.5 text-[var(--text-muted)] hover:text-[var(--text-primary)]"
            aria-label="Close menu"
          >
            <FiX className="w-5 h-5" />
          </button>
        </div>

        <div className="px-4 pt-4 pb-2">
          <Link
            href="/admin/posts/new"
            onClick={() => setIsMobileOpen(false)}
            className="btn-primary w-full py-2.5 text-xs"
          >
            <FiPlus className="w-4 h-4" aria-hidden="true" />
            <span>New Article</span>
          </Link>
        </div>

        <nav className="flex-1 px-3 py-3 space-y-5 overflow-y-auto">
          {navGroups.map((group) => (
            <div key={group.title}>
              <p className="px-3 mb-1.5 font-mono text-[10px] font-semibold uppercase tracking-widest text-[var(--text-muted)]">
                {group.title}
              </p>
              <div className="space-y-0.5">
                {group.items.map((item) => {
                  const Icon = item.icon;
                  const isActive =
                    item.href === "/admin"
                      ? pathname === "/admin"
                      : pathname === item.href || pathname.startsWith(`${item.href}/`);
                  const isMessages = item.href === "/admin/messages";

                  return (
                    <Link
                      key={item.href}
                      href={item.href}
                      onClick={() => setIsMobileOpen(false)}
                      className={`relative flex items-center gap-3 px-3 py-2 rounded-lg text-[13.5px] font-medium transition-colors ${
                        isActive
                          ? "text-[var(--accent-primary)] bg-[var(--accent-soft)] font-semibold"
                          : "text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:bg-[var(--bg-surface-elevated)]"
                      }`}
                    >
                      {isActive && (
                        <span className="absolute left-0 top-1.5 bottom-1.5 w-[2.5px] rounded-full bg-[var(--accent-primary)]" />
                      )}
                      <Icon className="w-4 h-4 flex-shrink-0" aria-hidden="true" />
                      <span className="truncate">{item.label}</span>
                      {isMessages && unreadCount > 0 && (
                        <span className="ml-auto font-mono text-[10px] font-bold px-1.5 py-0.5 rounded bg-rose-500 text-white">
                          {unreadCount}
                        </span>
                      )}
                    </Link>
                  );
                })}
              </div>
            </div>
          ))}
        </nav>

        <div className="px-3 py-3 border-t border-[var(--border)] space-y-0.5">
          <Link
            href="/"
            target="_blank"
            onClick={() => setIsMobileOpen(false)}
            className="flex items-center gap-3 px-3 py-2 rounded-lg text-xs font-mono text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:bg-[var(--bg-surface-elevated)] transition-colors"
          >
            <FiExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Open Live Site</span>
          </Link>
          <button
            type="button"
            onClick={handleLogout}
            className="flex items-center gap-3 px-3 py-2 rounded-lg text-xs font-mono text-[var(--text-muted)] hover:text-[var(--danger)] hover:bg-[var(--danger)]/10 transition-colors w-full"
          >
            <FiLogOut className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Sign Out</span>
          </button>
        </div>
      </aside>
    </>
  );
}
