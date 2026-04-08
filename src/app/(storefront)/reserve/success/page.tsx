import type { Metadata } from "next";
import Link from "next/link";
import { Button } from "@/components/ui/button";

export const metadata: Metadata = {
  title: "Reservation Success",
};

export default async function ReserveSuccessPage({
  searchParams,
}: {
  searchParams: Promise<{ order?: string }>;
}) {
  const params = await searchParams;

  return (
    <section className="mx-auto flex w-full max-w-3xl flex-col gap-4 px-4 py-16 md:px-6">
      <h1 className="font-serif text-4xl text-[var(--text-primary)]">Reservation payment started</h1>
      <p className="text-[var(--text-secondary)]">
        Reservation order {params.order ? `(${params.order})` : ""} is awaiting M-Pesa confirmation. Your reservation window begins after successful callback confirmation.
      </p>
      <div className="flex gap-3">
        <Button asChild>
          <Link href="/shop">Continue browsing</Link>
        </Button>
        <Button asChild variant="secondary">
          <Link href="/reserve-info">Reservation details</Link>
        </Button>
      </div>
    </section>
  );
}
