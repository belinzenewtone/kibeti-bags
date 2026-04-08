import { AdminShell } from "@/components/layout/admin-shell";
import { PageHeader } from "@/components/ui/page-header";
import { SalesChart } from "@/components/charts/sales-chart";
import { requireAdminSession } from "@/lib/auth/session";
import { getReservationTrend, getSalesTrend } from "@/server/queries/dashboard.queries";

export default async function AdminAnalyticsPage() {
  const [session, salesData, reservationData] = await Promise.all([
    requireAdminSession(),
    getSalesTrend(30),
    getReservationTrend(30),
  ]);

  return (
    <AdminShell adminName={session.adminUser.fullName}>
      <section className="space-y-6">
        <PageHeader title="Analytics" description="Sales and reservation performance." />
        <div className="grid gap-6 lg:grid-cols-2">
          <SalesChart data={salesData} />
          <SalesChart data={reservationData} />
        </div>
      </section>
    </AdminShell>
  );
}
