import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { redirect } from "next/navigation";
import AdminNav from "./AdminNav";
import { Toaster } from "react-hot-toast";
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
    <div className="admin-ocean min-h-screen bg-[var(--bg-base)] text-[var(--text-primary)] flex flex-col lg:flex-row">
      <Toaster
        position="top-right"
        toastOptions={{
          style: {
            background: "var(--bg-surface)",
            color: "var(--text-primary)",
            border: "1px solid var(--border-strong)",
            borderRadius: "14px",
          },
        }}
      />
      <AdminNav
        userEmail={session.user?.email ?? ""}
        initialUnreadCount={unreadMessagesCount}
      />
      <main className="flex-1 min-w-0 lg:ml-64 pt-20 lg:pt-8 p-4 sm:p-6 lg:p-8 overflow-x-hidden">
        {children}
      </main>
    </div>
  );
}
