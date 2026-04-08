import { AdminShell } from "@/components/layout/admin-shell";
import { PageHeader } from "@/components/ui/page-header";
import { requireAdminSession } from "@/lib/auth/session";
import { prisma } from "@/lib/prisma/client";

export default async function AdminSettingsPage() {
  const session = await requireAdminSession();
  const zones = await prisma.deliveryZone.findMany({ orderBy: [{ sortOrder: "asc" }, { name: "asc" }] });

  return (
    <AdminShell adminName={session.adminUser.fullName}>
      <section className="space-y-6">
        <PageHeader title="Settings" description="Delivery zones and operational settings." />
        <div className="rounded-lg border border-[var(--border)] bg-[var(--surface)] p-6">
          <h2 className="mb-4 font-medium text-[var(--text-primary)]">Delivery zones (flat fee)</h2>
          <ul className="space-y-2 text-sm text-[var(--text-secondary)]">
            {zones.length > 0 ? (
              zones.map((zone) => (
                <li key={zone.id}>
                  {zone.name}: KES {(zone.flatFee / 100).toLocaleString("en-KE")}
                </li>
              ))
            ) : (
              <li>No delivery zones configured yet.</li>
            )}
          </ul>
        </div>
      </section>
    </AdminShell>
  );
}
