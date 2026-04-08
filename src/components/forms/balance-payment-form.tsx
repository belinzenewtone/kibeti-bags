"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Loader2 } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { emitBanner } from "@/lib/feedback/banner-events";

type BalancePaymentFormProps = {
  token: string;
};

export function BalancePaymentForm({ token }: BalancePaymentFormProps) {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const router = useRouter();

  async function handleSubmit(formData: FormData) {
    setLoading(true);
    setError(null);

    const response = await fetch("/api/checkout/reserve-balance", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        token,
        phoneNumber: String(formData.get("phoneNumber") || ""),
      }),
    });

    const result = await response.json();

    if (!response.ok) {
      setError(result.error ?? "Unable to initiate balance payment.");
      emitBanner({ tone: "danger", message: result.error ?? "Unable to initiate balance payment." });
      setLoading(false);
      return;
    }

    router.push(`/reserve/success?order=${result.orderNumber}`);
  }

  return (
    <form
      action={async (formData) => {
        await handleSubmit(formData);
      }}
      className="space-y-4 rounded-lg border border-[var(--border)] bg-[var(--surface)] p-5"
    >
      <div className="space-y-2">
        <Label htmlFor="phoneNumber">M-Pesa phone number</Label>
        <Input id="phoneNumber" name="phoneNumber" required placeholder="2547XXXXXXXX" />
      </div>
      {error ? <p className="text-sm text-[#f8c8c3]">{error}</p> : null}
      <Button type="submit" className="w-full" disabled={loading}>
        {loading ? (
          <>
            <Loader2 className="h-4 w-4 animate-spin" />
            Starting payment...
          </>
        ) : (
          "Pay remaining balance"
        )}
      </Button>
    </form>
  );
}
