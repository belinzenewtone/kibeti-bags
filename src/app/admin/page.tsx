import { AdminShell } from "@/components/layout/admin-shell";
import { SalesChart } from "@/components/charts/sales-chart";
import { InventoryChart } from "@/components/charts/inventory-chart";
import { StatsCard } from "@/components/admin/stats-card";
import { NotificationsPanel } from "@/components/admin/notifications-panel";
import { requireAdminSession } from "@/lib/auth/session";
import { formatKes } from "@/lib/utils/currency";
import {
  getDashboardStats,
  getInventoryBreakdown,
  getReservationTrend,
  getSalesTrend,
} from "@/server/queries/dashboard.queries";
import { listNotifications } from "@/server/queries/notifications.queries";

export default async function AdminDashboardPage() {
  const [session, stats, salesTrend, reservationTrend, inventoryData, notifications] = await Promise.all([
    requireAdminSession(),
    getDashboardStats(),
    getSalesTrend(14),
    getReservationTrend(14),
    getInventoryBreakdown(),
    listNotifications(8),
  ]);

  return (
    <AdminShell adminName={session.adminUser.fullName}>
      <section className="space-y-8">
        <h1 className="font-serif text-3xl text-[var(--text-primary)]">Dashboard</h1>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
          <StatsCard title="Total products" value={String(stats.totalProducts)} />
          <StatsCard title="Available" value={String(stats.availableProducts)} />
          <StatsCard title="Reserved" value={String(stats.reservedProducts)} />
          <StatsCard title="Sold" value={String(stats.soldProducts)} />
          <StatsCard title="Paid orders" value={String(stats.paidOrders)} />
          <StatsCard title="Total reservations" value={String(stats.totalReservations)} />
          <StatsCard title="Active reservations" value={String(stats.activeReservations)} />
          <StatsCard title="Expiring reservations" value={String(stats.expiringReservations)} />
          <StatsCard title="Revenue (week)" value={formatKes(stats.revenueWeek)} />
          <StatsCard title="Revenue (month)" value={formatKes(stats.revenueMonth)} />
        </div>

        <div className="grid gap-6 lg:grid-cols-2">
          <div>
            <h2 className="mb-3 text-sm uppercase tracking-[0.2em] text-[var(--text-muted)]">Sales trend</h2>
            <SalesChart data={salesTrend} />
          </div>
          <div>
            <h2 className="mb-3 text-sm uppercase tracking-[0.2em] text-[var(--text-muted)]">Reservation trend</h2>
            <SalesChart data={reservationTrend} />
          </div>
        </div>

        <div className="grid gap-6 lg:grid-cols-[1fr_1.2fr]">
          <div>
            <h2 className="mb-3 text-sm uppercase tracking-[0.2em] text-[var(--text-muted)]">Inventory breakdown</h2>
            <InventoryChart data={inventoryData} />
          </div>
          <div>
            <h2 className="mb-3 text-sm uppercase tracking-[0.2em] text-[var(--text-muted)]">Recent notifications</h2>
            <NotificationsPanel items={notifications} />
          </div>
        </div>
      </section>
    </AdminShell>
  );
}
