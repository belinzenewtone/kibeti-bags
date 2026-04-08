import { AdminShell } from "@/components/layout/admin-shell";
import { NotificationsPanel } from "@/components/admin/notifications-panel";
import { PageHeader } from "@/components/ui/page-header";
import { requireAdminSession } from "@/lib/auth/session";
import { listNotifications } from "@/server/queries/notifications.queries";

export default async function AdminNotificationsPage() {
  const [session, notifications] = await Promise.all([requireAdminSession(), listNotifications(100)]);

  return (
    <AdminShell adminName={session.adminUser.fullName}>
      <section className="space-y-6">
        <PageHeader title="Notifications" description="Operational alerts and payment events." />
        <NotificationsPanel items={notifications} />
      </section>
    </AdminShell>
  );
}
