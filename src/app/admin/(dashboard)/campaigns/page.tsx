import { sql } from "@/lib/db";
import CampaignSender from "./CampaignSender";

export const dynamic = "force-dynamic";
export const revalidate = 0;

export default async function CampaignsPage() {
  const subscribers = await sql`SELECT count(*) as count FROM subscribers WHERE status = 'active'`.catch(
    () => [{ count: 0 }]
  );
  const activeCount = Number(subscribers[0]?.count ?? 0);

  const campaigns = await sql`SELECT * FROM newsletter_campaigns ORDER BY sent_at DESC LIMIT 20`.catch(
    () => []
  );

  return (
    <div className="max-w-5xl space-y-8">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-6 border-b border-[var(--border)]">
        <div>
          <span className="section-eyebrow mb-2">Audience / Broadcasts</span>
          <h1 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-[var(--text-primary)]">
            Newsletter Campaigns
          </h1>
          <p className="text-sm text-[var(--text-secondary)] mt-1">
            Compose and dispatch HTML updates directly to your active subscriber list.
          </p>
        </div>

        <div
          className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl border border-[var(--border)] font-mono text-xs self-start sm:self-auto"
          style={{ background: "var(--bg-surface)" }}
        >
          <span className="w-2 h-2 rounded-full bg-emerald-500" />
          <span className="text-[var(--text-secondary)]">Active Subscribers:</span>
          <strong className="text-[var(--text-primary)]">{activeCount}</strong>
        </div>
      </div>

      <CampaignSender activeSubscribersCount={activeCount} />

      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="font-display text-lg font-bold text-[var(--text-primary)]">
            Recent Dispatches
          </h2>
          <span className="font-mono text-xs text-[var(--text-muted)]">
            {(campaigns ?? []).length} sent
          </span>
        </div>

        <div
          className="rounded-2xl border border-[var(--border)] overflow-hidden shadow-card"
          style={{ background: "var(--bg-surface)" }}
        >
          {(campaigns ?? []).length === 0 ? (
            <div className="py-12 text-center text-sm text-[var(--text-muted)]">
              No campaigns sent yet.
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-left">
                <thead>
                  <tr
                    className="border-b border-[var(--border)] font-mono text-[10px] uppercase tracking-widest text-[var(--text-muted)]"
                    style={{ background: "var(--bg-surface-elevated)" }}
                  >
                    <th className="px-6 py-3.5 font-semibold">Subject</th>
                    <th className="px-4 py-3.5 font-semibold">Recipients</th>
                    <th className="px-6 py-3.5 font-semibold text-right">Sent At</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[var(--border)]">
                  {campaigns.map((camp: any) => (
                    <tr
                      key={camp.id}
                      className="hover:bg-[var(--bg-base)]/60 transition-colors"
                    >
                      <td className="px-6 py-4 text-sm font-medium text-[var(--text-primary)]">
                        {camp.subject}
                      </td>
                      <td className="px-4 py-4 font-mono text-xs text-[var(--accent-primary)] font-semibold">
                        {camp.sent_count}
                      </td>
                      <td className="px-6 py-4 font-mono text-xs text-[var(--text-muted)] text-right whitespace-nowrap">
                        {new Date(camp.sent_at).toLocaleString("en-BD")}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
