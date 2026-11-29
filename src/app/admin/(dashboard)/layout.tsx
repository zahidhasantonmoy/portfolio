import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { redirect } from "next/navigation";
import AdminNav from "./AdminNav";
import { sql } from "@/lib/db";

export default async function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const session = await getServerSession(authOptions);
  if (!session) redirect("/admin/login");

  const unreadRes = await sql`
    SELECT count(*) as count FROM contact_messages WHERE status = 'unread'
  `.catch(() => [{ count: 0 }]);
  const unreadMessagesCount = Number(unreadRes[0]?.count ?? 0);

  return (
    <div
      className="min-h-screen flex flex-col lg:flex-row"
      style={{ background: "var(--bg-base)", color: "var(--text-primary)" }}
    >
      <AdminNav userEmail={session.user?.email ?? ""} initialUnreadCount={unreadMessagesCount} />
      <main className="admin-theme-scope flex-1 min-w-0 lg:ml-64 pt-20 lg:pt-8 px-4 pb-10 sm:px-6 lg:px-8 overflow-x-hidden">
        {children}
      </main>
    </div>
  );
}
