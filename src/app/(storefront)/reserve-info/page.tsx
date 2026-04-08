import type { Metadata } from "next";
import { PageHeader } from "@/components/ui/page-header";

export const metadata: Metadata = {
  title: "Reservation Info",
};

export default function ReserveInfoPage() {
  return (
    <section className="mx-auto w-full max-w-4xl space-y-6 px-4 py-10 md:px-6">
      <PageHeader title="How reservation works" description="Simple and transparent." />
      <div className="space-y-4 rounded-lg border border-[var(--border)] bg-[var(--surface)] p-6 text-[var(--text-secondary)]">
        <p>1. Choose an available handbag.</p>
        <p>2. Pay 50% deposit through M-Pesa.</p>
        <p>3. Reservation is valid for up to five days.</p>
        <p>4. Complete balance before expiry to mark item sold.</p>
        <p>5. If balance is not completed in time, reservation expires and refund review workflow is tracked by admin.</p>
      </div>
    </section>
  );
}
