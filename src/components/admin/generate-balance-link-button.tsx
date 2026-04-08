"use client";

import { useState } from "react";
import { Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { emitBanner } from "@/lib/feedback/banner-events";

type GenerateBalanceLinkButtonProps = {
  reservationId: string;
};

export function GenerateBalanceLinkButton({ reservationId }: GenerateBalanceLinkButtonProps) {
  const [loading, setLoading] = useState(false);
  const [link, setLink] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  async function generateLink() {
    setLoading(true);
    setError(null);

    const response = await fetch(`/api/admin/reservations/${reservationId}/balance-link`, {
      method: "POST",
    });

    const result = await response.json();

    if (!response.ok) {
      setError(result.error ?? "Failed to generate link");
      emitBanner({ tone: "danger", message: result.error ?? "Failed to generate balance link." });
      setLoading(false);
      return;
    }

    setLink(result.paymentUrl);
    emitBanner({ tone: "success", message: "Balance payment link created." });
    setLoading(false);
  }

  return (
    <div className="space-y-2">
      <Button type="button" variant="secondary" onClick={generateLink} disabled={loading}>
        {loading ? (
          <>
            <Loader2 className="h-4 w-4 animate-spin" />
            Generating...
          </>
        ) : (
          "Generate balance link"
        )}
      </Button>
      {link ? <p className="text-xs text-[var(--text-secondary)]">{link}</p> : null}
      {error ? <p className="text-xs text-[#f8c8c3]">{error}</p> : null}
    </div>
  );
}
