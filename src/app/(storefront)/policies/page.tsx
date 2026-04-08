import type { Metadata } from "next";
import { PageHeader } from "@/components/ui/page-header";

export const metadata: Metadata = {
  title: "Policies",
};

export default function PoliciesPage() {
  return (
    <section className="mx-auto w-full max-w-4xl space-y-6 px-4 py-10 md:px-6">
      <PageHeader title="Policies" description="Delivery, reservations, and refund handling notes." />
      <div className="space-y-5 rounded-lg border border-[var(--border)] bg-[var(--surface)] p-6 text-[var(--text-secondary)]">
        <div>
          <h2 className="font-medium text-[var(--text-primary)]">Delivery</h2>
          <p>Delivery fee is location-based and displayed at checkout.</p>
        </div>
        <div>
          <h2 className="font-medium text-[var(--text-primary)]">Reservations</h2>
          <p>Reservation requires 50% deposit and remains valid for 5 days after payment confirmation.</p>
        </div>
        <div>
          <h2 className="font-medium text-[var(--text-primary)]">Refunds</h2>
          <p>Expired reservations trigger an admin-managed refund workflow when applicable, with full status tracking.</p>
        </div>
      </div>
    </section>
  );
}
