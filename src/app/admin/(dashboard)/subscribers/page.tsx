import { sql } from "@/lib/db";
import Link from "next/link";
import { FiUsers, FiSend } from "react-icons/fi";

export const dynamic = "force-dynamic";

export default async function SubscribersPage() {
  const subscribers = await sql`SELECT * FROM subscribers ORDER BY subscribed_at DESC`.catch(() => []);
  const activeCount = (subscribers ?? []).filter((s: any) => s.status === "active").length;

  return (
    <div className="max-w-5xl mx-auto">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
        <div>
          <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-[var(--text-primary)]">
            Subscribers
          </h1>
          <p className="text-[var(--text-secondary)] text-sm mt-1">
            {activeCount} active subscriber{activeCount === 1 ? "" : "s"} &middot; {(subscribers ?? []).length} total
          </p>
        </div>
        <Link href="/admin/campaigns" className="btn-primary self-start sm:self-auto text-sm">
          <FiSend className="w-4 h-4" aria-hidden="true" />
          <span>Send Campaign</span>
        </Link>
      </div>

      <div className="surface-card rounded-2xl overflow-hidden">
        {(subscribers ?? []).length === 0 ? (
          <div className="py-16 text-center px-4">
            <div className="w-12 h-12 rounded-2xl bg-[var(--accent-soft)] text-[var(--accent-primary)] inline-flex items-center justify-center mb-4">
              <FiUsers className="w-5 h-5" aria-hidden="true" />
            </div>
            <p className="text-base font-semibold text-[var(--text-primary)]">No subscribers yet</p>
            <p className="text-sm text-[var(--text-secondary)] mt-1">
              Subscribers from the homepage footer and /newsletter page will appear here.
            </p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full min-w-[540px]">
              <thead>
                <tr className="border-b border-[var(--border)] bg-[var(--bg-surface-elevated)]/60">
                  <th className="text-left px-6 py-3.5 text-[11px] text-[var(--text-muted)] font-semibold uppercase tracking-wider">Email</th>
                  <th className="text-left px-4 py-3.5 text-[11px] text-[var(--text-muted)] font-semibold uppercase tracking-wider">Name</th>
                  <th className="text-left px-4 py-3.5 text-[11px] text-[var(--text-muted)] font-semibold uppercase tracking-wider">Status</th>
                  <th className="text-left px-6 py-3.5 text-[11px] text-[var(--text-muted)] font-semibold uppercase tracking-wider">Subscribed</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[var(--border)]">
                {(subscribers ?? []).map((sub: any) => (
                  <tr key={sub.id} className="hover:bg-[var(--bg-surface-hover)]/40 transition-colors">
                    <td className="px-6 py-3.5 text-sm font-medium text-[var(--text-primary)]">{sub.email}</td>
                    <td className="px-4 py-3.5 text-sm text-[var(--text-secondary)]">{sub.name || "—"}</td>
                    <td className="px-4 py-3.5">
                      <span
                        className={`text-xs font-semibold px-2.5 py-0.5 rounded-full border ${
                          sub.status === "active"
                            ? "bg-emerald-500/10 text-emerald-500 border-emerald-500/30"
                            : "bg-[var(--bg-surface-elevated)] text-[var(--text-muted)] border-[var(--border)]"
                        }`}
                      >
                        {sub.status}
                      </span>
                    </td>
                    <td className="px-6 py-3.5 text-xs text-[var(--text-muted)]">
                      {new Date(sub.subscribed_at).toLocaleDateString("en-BD")}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}
