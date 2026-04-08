import type { Metadata } from "next";
import Link from "next/link";
import { Button } from "@/components/ui/button";

export const metadata: Metadata = {
  title: "Checkout Success",
};

export default async function CheckoutSuccessPage({
  searchParams,
}: {
  searchParams: Promise<{ order?: string }>;
}) {
  const params = await searchParams;

  return (
    <section className="mx-auto flex w-full max-w-3xl flex-col gap-4 px-4 py-16 md:px-6">
      <h1 className="font-serif text-4xl text-[var(--text-primary)]">Payment initiated successfully</h1>
      <p className="text-[var(--text-secondary)]">
        Your order {params.order ? `(${params.order})` : ""} is awaiting M-Pesa confirmation. You will receive an STK prompt shortly.
      </p>
      <div className="flex gap-3">
        <Button asChild>
          <Link href="/shop">Continue shopping</Link>
        </Button>
        <Button asChild variant="secondary">
          <Link href="/">Back home</Link>
        </Button>
      </div>
    </section>
  );
}
