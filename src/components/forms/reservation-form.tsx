"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Loader2 } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { emitBanner } from "@/lib/feedback/banner-events";

type Zone = {
  id: string;
  name: string;
  flatFee: number;
};

type ReservationFormProps = {
  productSlug: string;
  zones: Zone[];
};

export function ReservationForm({ productSlug, zones }: ReservationFormProps) {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const router = useRouter();

  async function handleSubmit(formData: FormData) {
    setLoading(true);
    setError(null);

    const payload = {
      productSlug,
      customerName: String(formData.get("customerName") || ""),
      phoneNumber: String(formData.get("phoneNumber") || ""),
      deliveryLocation: String(formData.get("deliveryLocation") || ""),
      deliveryAddress: String(formData.get("deliveryAddress") || ""),
      note: String(formData.get("note") || ""),
    };

    const response = await fetch("/api/checkout/reserve", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });

    const result = await response.json();

    if (!response.ok) {
      setError(result.error ?? "Unable to start reservation payment.");
      emitBanner({ tone: "danger", message: result.error ?? "Unable to start reservation payment." });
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
      className="space-y-4 rounded-lg border border-[var(--border)] bg-[var(--surface)] p-5 md:p-6"
    >
      <div className="grid gap-4 md:grid-cols-2">
        <div className="space-y-2">
          <Label htmlFor="customerName">Full name</Label>
          <Input id="customerName" name="customerName" required />
        </div>
        <div className="space-y-2">
          <Label htmlFor="phoneNumber">Phone (2547XXXXXXXX)</Label>
          <Input id="phoneNumber" name="phoneNumber" required placeholder="2547XXXXXXXX" />
        </div>
      </div>

      <div className="space-y-2">
        <Label htmlFor="deliveryLocation">Delivery location</Label>
        <select
          id="deliveryLocation"
          name="deliveryLocation"
          required
          className="h-10 w-full rounded-md border border-[var(--border)] bg-[var(--surface)] px-3 text-sm text-[var(--text-primary)]"
        >
          <option value="">Select location</option>
          {zones.map((zone) => (
            <option key={zone.id} value={zone.name}>
              {zone.name}
            </option>
          ))}
        </select>
      </div>

      <div className="space-y-2">
        <Label htmlFor="deliveryAddress">Delivery address</Label>
        <Input id="deliveryAddress" name="deliveryAddress" required />
      </div>

      <div className="space-y-2">
        <Label htmlFor="note">Optional note</Label>
        <Textarea id="note" name="note" />
      </div>

      {error ? <p className="text-sm text-[#f8c8c3]">{error}</p> : null}

      <Button type="submit" className="w-full" disabled={loading}>
        {loading ? (
          <>
            <Loader2 className="h-4 w-4 animate-spin" />
            Starting deposit payment...
          </>
        ) : (
          "Pay 50% deposit with M-Pesa"
        )}
      </Button>
    </form>
  );
}
