import { sql } from "@/lib/db";

export const dynamic = "force-dynamic";

export default async function SubscribersPage() {
  const subscribers = await sql`SELECT * FROM subscribers ORDER BY subscribed_at DESC`.catch(
    () => []
  );

  const activeCount = (subscribers ?? []).filter((s: any) => s.status === "active").length;

  return (
    <div className="max-w-4xl">
      <div className="mb-6">
        <h1 className="font-display text-2xl sm:text-3xl font-extrabold text-[var(--text-primary)]">
          Subscribers
        </h1>
        <p className="text-[var(--text-muted)] text-sm mt-1">
          {activeCount} active subscribers
        </p>
      </div>

      <div className="ocean-card rounded-3xl overflow-hidden">
        {(subscribers ?? []).length === 0 ? (
          <div className="py-16 text-center">
            <p className="text-[var(--text-secondary)] font-medium">No subscribers yet</p>
            <p className="text-[var(--text-muted)] text-sm mt-1">
              Subscribers from the newsletter forms will appear here.
            </p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full min-w-[520px]">
              <thead>
                <tr className="border-b border-[var(--border)] bg-[var(--bg-surface-soft)]">
                  <th className="text-left px-6 py-3.5 text-xs font-mono text-[var(--text-muted)] uppercase">
                    Email
                  </th>
                  <th className="text-left px-4 py-3.5 text-xs font-mono text-[var(--text-muted)] uppercase">
                    Name
                  </th>
                  <th className="text-left px-4 py-3.5 text-xs font-mono text-[var(--text-muted)] uppercase">
                    Status
                  </th>
                  <th className="text-left px-4 py-3.5 text-xs font-mono text-[var(--text-muted)] uppercase">
                    Subscribed
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[var(--border)]">
                {(subscribers ?? []).map((sub: any) => (
                  <tr key={sub.id} className="hover:bg-[var(--bg-surface-soft)] transition">
                    <td className="px-6 py-3.5 text-sm font-medium text-[var(--text-primary)]">
                      {sub.email}
                    </td>
                    <td className="px-4 py-3.5 text-sm text-[var(--text-secondary)]">
                      {sub.name ?? "—"}
                    </td>
                    <td className="px-4 py-3.5">
                      <span
                        className={`text-xs font-mono px-2.5 py-0.5 rounded-full ${
                          sub.status === "active"
                            ? "bg-[#CAF0F8] text-[#03045E] dark:bg-[#0077B6]/35 dark:text-[#CAF0F8]"
                            : "bg-[var(--bg-surface-soft)] text-[var(--text-muted)]"
                        }`}
                      >
                        {sub.status}
                      </span>
                    </td>
                    <td className="px-4 py-3.5 text-xs font-mono text-[var(--text-muted)]">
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
