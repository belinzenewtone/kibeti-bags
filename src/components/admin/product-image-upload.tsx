"use client";

import { useState } from "react";
import { Loader2 } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { emitBanner } from "@/lib/feedback/banner-events";

type ProductImageUploadProps = {
  productId: string;
};

export function ProductImageUpload({ productId }: ProductImageUploadProps) {
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState<string | null>(null);

  async function submit(formData: FormData) {
    setLoading(true);
    setMessage(null);

    formData.set("productId", productId);

    const response = await fetch("/api/admin/images/upload", {
      method: "POST",
      body: formData,
    });

    const result = await response.json();
    if (!response.ok) {
      setMessage(result.error ?? "Upload failed");
      emitBanner({ tone: "danger", message: result.error ?? "Image upload failed." });
      setLoading(false);
      return;
    }

    setMessage("Image uploaded successfully. Refresh to view latest image ordering.");
    emitBanner({ tone: "success", message: "Product image uploaded." });
    setLoading(false);
  }

  return (
    <form
      action={async (formData) => {
        await submit(formData);
      }}
      className="space-y-4 rounded-lg border border-[var(--border)] bg-[var(--surface)] p-6"
    >
      <h2 className="font-medium text-[var(--text-primary)]">Upload product image</h2>
      <div className="space-y-2">
        <Label htmlFor="file">Image file</Label>
        <Input id="file" name="file" type="file" accept="image/png,image/jpeg,image/webp" required />
      </div>
      <div className="space-y-2">
        <Label htmlFor="altText">Alt text</Label>
        <Input id="altText" name="altText" required />
      </div>
      <div className="space-y-2">
        <Label htmlFor="sortOrder">Sort order</Label>
        <Input id="sortOrder" name="sortOrder" type="number" min={0} defaultValue={0} required />
      </div>

      {message ? <p className="text-sm text-[var(--text-secondary)]">{message}</p> : null}

      <Button type="submit" disabled={loading}>
        {loading ? (
          <>
            <Loader2 className="h-4 w-4 animate-spin" />
            Uploading...
          </>
        ) : (
          "Upload image"
        )}
      </Button>
    </form>
  );
}
