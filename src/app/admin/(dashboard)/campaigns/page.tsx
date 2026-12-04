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
    <div className="max-w-4xl">
      <div className="mb-6">
        <h1 className="font-display text-2xl sm:text-3xl font-extrabold text-[var(--text-primary)]">
          Newsletter Campaigns
        </h1>
        <p className="text-[var(--text-muted)] text-sm mt-1">
          Send curated dispatches to your active subscribers
        </p>
      </div>

      <CampaignSender activeSubscribersCount={activeCount} />

      <h3 className="font-display text-lg font-bold text-[var(--text-primary)] mb-4">
        Recent Campaigns
      </h3>
      <div className="ocean-card rounded-3xl overflow-hidden">
        {(campaigns ?? []).length === 0 ? (
          <div className="py-12 text-center text-[var(--text-muted)] text-sm">
            No campaigns sent yet.
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full min-w-[520px]">
              <thead>
                <tr className="border-b border-[var(--border)] bg-[var(--bg-surface-soft)] text-left">
                  <th className="px-6 py-3.5 text-xs font-mono text-[var(--text-muted)] uppercase">
                    Subject
                  </th>
                  <th className="px-4 py-3.5 text-xs font-mono text-[var(--text-muted)] uppercase">
                    Sent Count
                  </th>
                  <th className="px-4 py-3.5 text-xs font-mono text-[var(--text-muted)] uppercase">
                    Date
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[var(--border)]">
                {campaigns.map((camp: any) => (
                  <tr key={camp.id} className="hover:bg-[var(--bg-surface-soft)] transition">
                    <td className="px-6 py-4 text-sm font-medium text-[var(--text-primary)]">
                      {camp.subject}
                    </td>
                    <td className="px-4 py-4 text-sm text-[var(--text-secondary)]">
                      {camp.sent_count}
                    </td>
                    <td className="px-4 py-4 text-xs font-mono text-[var(--text-muted)]">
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
  );
}
