import Link from "next/link";
import { Button } from "@/components/ui/button";

export function ReserveInfoSection() {
  return (
    <section className="rounded-lg border border-[var(--border)] bg-[var(--surface)] p-8 md:p-10">
      <div className="grid gap-8 md:grid-cols-2 md:items-center">
        <div>
          <p className="text-xs font-medium uppercase tracking-[0.2em] text-[var(--accent)]">Reservation flow</p>
          <h3 className="mt-3 font-serif text-3xl text-[var(--text-primary)]">Secure your bag with a 50% deposit</h3>
          <p className="mt-3 text-[var(--text-secondary)]">
            Reserve any available piece for up to five days. Complete your balance before expiry and we finalize your order.
          </p>
        </div>
        <div className="space-y-3 text-sm text-[var(--text-secondary)]">
          <p>1. Start reservation from product page.</p>
          <p>2. Pay 50% via M-Pesa.</p>
          <p>3. Complete remaining balance within five days.</p>
          <Button asChild className="mt-4">
            <Link href="/reserve-info">Read reservation details</Link>
          </Button>
        </div>
      </div>
    </section>
  );
}
