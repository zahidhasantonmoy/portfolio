"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { signOut } from "next-auth/react";
import ThemeSwitcher from "@/components/ThemeSwitcher";
import {
  HomeIcon,
  DocumentTextIcon,
  CalendarDaysIcon,
  MagnifyingGlassCircleIcon,
  ShareIcon,
  PhotoIcon,
  BookOpenIcon,
  RocketLaunchIcon,
  BoltIcon,
  ChatBubbleLeftRightIcon,
  UsersIcon,
  MegaphoneIcon,
  GlobeAltIcon,
  PlusIcon,
  ArrowRightOnRectangleIcon,
  Bars3Icon,
  XMarkIcon,
} from "@heroicons/react/24/outline";

const navItems = [
  { href: "/admin", label: "Dashboard", icon: HomeIcon },
  { href: "/admin/posts", label: "Blog Posts", icon: DocumentTextIcon },
  { href: "/admin/calendar", label: "Content Calendar", icon: CalendarDaysIcon },
  { href: "/admin/audit", label: "SEO & Link Audit", icon: MagnifyingGlassCircleIcon },
  { href: "/admin/social", label: "Social Posts", icon: ShareIcon },
  { href: "/admin/media", label: "Media Library", icon: PhotoIcon },
  { href: "/admin/journal/new", label: "Dev Journal", icon: BookOpenIcon },
  { href: "/admin/projects", label: "Projects", icon: RocketLaunchIcon },
  { href: "/admin/skills", label: "Skills", icon: BoltIcon },
  { href: "/admin/messages", label: "Messages", icon: ChatBubbleLeftRightIcon },
  { href: "/admin/subscribers", label: "Subscribers", icon: UsersIcon },
  { href: "/admin/campaigns", label: "Campaigns", icon: MegaphoneIcon },
  { href: "/", label: "View Live Site", icon: GlobeAltIcon, external: true },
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
        // silent polling catch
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
      <header className="lg:hidden fixed top-0 left-0 right-0 h-16 bg-[var(--bg-surface)]/95 backdrop-blur-md border-b border-[var(--border)] flex items-center justify-between px-4 z-40">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-[#03045E] via-[#0077B6] to-[#00B4D8] flex items-center justify-center text-xs font-display font-extrabold text-white shadow-ocean-sm">
            ZT
          </div>
          <div>
            <p className="font-display font-bold text-sm text-[var(--text-primary)] leading-tight">
              Ocean Studio
            </p>
            <p className="text-[11px] text-[var(--text-muted)] truncate max-w-[130px] sm:max-w-[200px]">
              {userEmail}
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2">
          {unreadCount > 0 && (
            <Link
              href="/admin/messages"
              className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-bold bg-[#CAF0F8] text-[#03045E] dark:bg-[#00B4D8] dark:text-[#020520]"
            >
              <span>{unreadCount}</span>
            </Link>
          )}

          <ThemeSwitcher />

          <button
            onClick={() => setIsMobileOpen(!isMobileOpen)}
            type="button"
            aria-label="Toggle admin navigation menu"
            className="w-10 h-10 inline-flex items-center justify-center rounded-xl border border-[var(--border-strong)] bg-[var(--bg-surface-soft)] text-[var(--text-primary)]"
          >
            {isMobileOpen ? (
              <XMarkIcon className="w-5 h-5" />
            ) : (
              <Bars3Icon className="w-5 h-5" />
            )}
          </button>
        </div>
      </header>

      {isMobileOpen && (
        <div
          onClick={() => setIsMobileOpen(false)}
          className="lg:hidden fixed inset-0 bg-[#03045E]/60 backdrop-blur-sm z-40"
        />
      )}

      {/* Sidebar */}
      <aside
        className={`fixed left-0 top-0 h-full w-64 bg-[var(--bg-surface)] border-r border-[var(--border)] flex flex-col z-50 transition-transform duration-300 ease-in-out ${
          isMobileOpen ? "translate-x-0 shadow-ocean-lg" : "-translate-x-full lg:translate-x-0"
        }`}
      >
        <div className="px-5 py-5 border-b border-[var(--border)] flex items-center justify-between gap-2">
          <div className="flex items-center gap-3 min-w-0">
            <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-[#03045E] via-[#0077B6] to-[#00B4D8] flex items-center justify-center text-xs font-display font-extrabold text-white shadow-ocean-sm flex-shrink-0">
              ZT
            </div>
            <div className="min-w-0">
              <p className="font-display font-bold text-sm text-[var(--text-primary)] truncate">
                Ocean Studio
              </p>
              <p className="text-[11px] text-[var(--text-muted)] truncate">{userEmail}</p>
            </div>
          </div>
          <div className="hidden lg:block flex-shrink-0">
            <ThemeSwitcher />
          </div>
          <button
            onClick={() => setIsMobileOpen(false)}
            className="lg:hidden p-1.5 rounded-lg text-[var(--text-muted)] hover:text-[var(--text-primary)]"
            aria-label="Close menu"
          >
            <XMarkIcon className="w-5 h-5" />
          </button>
        </div>

        <nav className="flex-1 px-3 py-4 space-y-1 overflow-y-auto">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive =
              item.href === "/admin"
                ? pathname === "/admin"
                : pathname.startsWith(item.href) && item.href !== "/";
            const isMessages = item.href === "/admin/messages";

            return item.external ? (
              <Link
                key={item.href}
                href={item.href}
                target="_blank"
                onClick={() => setIsMobileOpen(false)}
                className="flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-sm font-medium text-[var(--text-secondary)] hover:text-[var(--accent-primary)] hover:bg-[var(--bg-surface-soft)] transition"
              >
                <Icon className="w-4 h-4 flex-shrink-0" />
                <span>{item.label}</span>
              </Link>
            ) : (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setIsMobileOpen(false)}
                className={`flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-sm transition relative ${
                  isActive
                    ? "bg-[#0077B6] text-white dark:bg-[#00B4D8] dark:text-[#020520] font-semibold shadow-ocean-sm"
                    : "text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:bg-[var(--bg-surface-soft)] font-medium"
                }`}
              >
                <Icon className="w-4 h-4 flex-shrink-0" />
                <span className="truncate">{item.label}</span>
                {isMessages && unreadCount > 0 && (
                  <span
                    className={`ml-auto inline-flex items-center px-2 py-0.5 rounded-full text-[11px] font-bold ${
                      isActive
                        ? "bg-white/25 text-white dark:bg-[#03045E]/25 dark:text-[#020520]"
                        : "bg-[#00B4D8] text-[#03045E]"
                    }`}
                  >
                    {unreadCount}
                  </span>
                )}
              </Link>
            );
          })}
        </nav>

        <div className="px-3 py-4 border-t border-[var(--border)] space-y-2">
          <Link
            href="/admin/posts/new"
            onClick={() => setIsMobileOpen(false)}
            className="btn-primary w-full py-2.5 text-sm"
          >
            <PlusIcon className="w-4 h-4" />
            <span>New Post</span>
          </Link>
          <button
            type="button"
            onClick={handleLogout}
            className="flex items-center justify-center gap-2 px-3 py-2.5 rounded-xl text-sm font-semibold text-rose-600 dark:text-rose-400 hover:bg-rose-50 dark:hover:bg-rose-950/30 transition w-full"
          >
            <ArrowRightOnRectangleIcon className="w-4 h-4" />
            <span>Sign Out</span>
          </button>
        </div>
      </aside>
    </>
  );
}
