import { notFound } from "next/navigation";
import { BalancePaymentForm } from "@/components/forms/balance-payment-form";
import { PageHeader } from "@/components/ui/page-header";
import { prisma } from "@/lib/prisma/client";
import { formatKes } from "@/lib/utils/currency";

export default async function ReserveBalancePage({
  params,
}: {
  params: Promise<{ token: string }>;
}) {
  const { token } = await params;

  const reservation = await prisma.reservation.findUnique({
    where: { balancePaymentToken: token },
    include: { product: true, order: true },
  });

  if (!reservation) {
    notFound();
  }

  return (
    <section className="mx-auto w-full max-w-3xl space-y-6 px-4 py-10 md:px-6">
      <PageHeader title="Complete reservation balance" description="Pay remaining amount via M-Pesa." />
      <div className="rounded-lg border border-[var(--border)] bg-[var(--surface)] p-5 text-[var(--text-secondary)]">
        <p>Order: {reservation.order.orderNumber}</p>
        <p>Bag: {reservation.product.name}</p>
        <p>Remaining balance: {formatKes(reservation.balanceAmount)}</p>
        <p>Expires: {reservation.reservedUntil.toLocaleString()}</p>
      </div>
      <BalancePaymentForm token={token} />
    </section>
  );
}
