"use client";

import { useState } from "react";
import { Loader2, Trash2 } from "lucide-react";
import { ProductStatus } from "@prisma/client";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { queueBannerForNextPage } from "@/lib/feedback/banner-events";

type ProductFormProps = {
  mode: "create" | "edit";
  product?: {
    id: string;
    name: string;
    slug: string;
    shortDescription: string;
    conditionNote: string;
    price: number;
    status: ProductStatus;
    featured: boolean;
    imageUrl?: string;
    imageAltText?: string;
  };
};

export function ProductForm({ mode, product }: ProductFormProps) {
  const [submitting, setSubmitting] = useState(false);
  const [deleting, setDeleting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function onSubmit(formData: FormData) {
    setSubmitting(true);
    setError(null);

    const imageUrl = String(formData.get("imageUrl") || "").trim();
    const imageAltText = String(formData.get("imageAltText") || "").trim();

    if (mode === "create" && (!imageUrl || !imageAltText)) {
      setError("Main image URL and alt text are required for new products.");
      setSubmitting(false);
      return;
    }

    const payload = {
      id: product?.id,
      name: String(formData.get("name") || ""),
      slug: String(formData.get("slug") || ""),
      shortDescription: String(formData.get("shortDescription") || ""),
      conditionNote: String(formData.get("conditionNote") || ""),
      price: Math.round(Number(formData.get("price") || 0) * 100),
      status: String(formData.get("status") || ProductStatus.AVAILABLE),
      featured: formData.get("featured") === "on",
      ...(imageUrl && imageAltText
        ? {
            images: [
              {
                url: imageUrl,
                altText: imageAltText,
                sortOrder: 0,
              },
            ],
          }
        : {}),
    };

    const endpoint = mode === "create" ? "/api/admin/products" : `/api/admin/products/${product?.id}`;
    const method = mode === "create" ? "POST" : "PATCH";

    const response = await fetch(endpoint, {
      method,
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });

    if (!response.ok) {
      const result = await response.json();
      setError(result.error ?? "Unable to save product");
      setSubmitting(false);
      return;
    }

    queueBannerForNextPage({
      tone: "success",
      message: mode === "create" ? "Product added successfully." : "Product updated successfully.",
    });
    window.location.href = "/admin/products";
  }

  async function onDelete() {
    if (!product?.id) {
      return;
    }

    const confirmed = window.confirm("Delete this product permanently?");
    if (!confirmed) {
      return;
    }

    setDeleting(true);
    setError(null);

    const response = await fetch(`/api/admin/products/${product.id}`, {
      method: "DELETE",
    });

    const result = (await response.json().catch(() => ({}))) as { error?: string };
    if (!response.ok) {
      setError(result.error ?? "Unable to delete product");
      setDeleting(false);
      return;
    }

    queueBannerForNextPage({ tone: "warning", message: "Product deleted." });
    window.location.href = "/admin/products";
  }

  return (
    <form
      action={async (formData) => {
        await onSubmit(formData);
      }}
      className="space-y-4 rounded-lg border border-[var(--border)] bg-[var(--surface)] p-6"
    >
      <div className="space-y-2">
        <Label htmlFor="name">Product name</Label>
        <Input id="name" name="name" defaultValue={product?.name} required />
      </div>
      <div className="space-y-2">
        <Label htmlFor="slug">Slug</Label>
        <Input id="slug" name="slug" defaultValue={product?.slug} required />
      </div>
      <div className="space-y-2">
        <Label htmlFor="shortDescription">Short description</Label>
        <Textarea id="shortDescription" name="shortDescription" defaultValue={product?.shortDescription} required />
      </div>
      <div className="space-y-2">
        <Label htmlFor="conditionNote">Condition note</Label>
        <Input id="conditionNote" name="conditionNote" defaultValue={product?.conditionNote} required />
      </div>
      <div className="grid gap-4 md:grid-cols-2">
        <div className="space-y-2">
          <Label htmlFor="price">Price (KES)</Label>
          <Input id="price" name="price" type="number" defaultValue={product ? product.price / 100 : undefined} required />
        </div>
        <div className="space-y-2">
          <Label htmlFor="status">Status</Label>
          <select
            id="status"
            name="status"
            defaultValue={product?.status ?? ProductStatus.AVAILABLE}
            className="h-10 w-full rounded-md border border-[var(--border)] bg-[var(--surface)] px-3 text-sm text-[var(--text-primary)]"
          >
            {Object.values(ProductStatus).map((status) => (
              <option key={status} value={status}>
                {status}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        <div className="space-y-2">
          <Label htmlFor="imageUrl">Main image URL {mode === "create" ? "(required)" : "(optional)"}</Label>
          <Input id="imageUrl" name="imageUrl" defaultValue={product?.imageUrl} required={mode === "create"} />
        </div>
        <div className="space-y-2">
          <Label htmlFor="imageAltText">Image alt text {mode === "create" ? "(required)" : "(optional)"}</Label>
          <Input id="imageAltText" name="imageAltText" defaultValue={product?.imageAltText} required={mode === "create"} />
        </div>
      </div>

      <label className="flex items-center gap-2 text-sm text-[var(--text-secondary)]">
        <input type="checkbox" name="featured" defaultChecked={product?.featured} />
        Featured product
      </label>

      {error ? <p className="text-sm text-[#f8c8c3]">{error}</p> : null}

      <div className="flex flex-col gap-2 sm:flex-row sm:items-center">
        <Button type="submit" disabled={submitting || deleting}>
          {submitting ? (
            <>
              <Loader2 className="h-4 w-4 animate-spin" />
              Saving...
            </>
          ) : mode === "create" ? (
            "Create product"
          ) : (
            "Save changes"
          )}
        </Button>
        {mode === "edit" ? (
          <Button
            type="button"
            variant="danger"
            onClick={onDelete}
            disabled={submitting || deleting}
            className="sm:ml-auto"
          >
            {deleting ? (
              <>
                <Loader2 className="h-4 w-4 animate-spin" />
                Deleting...
              </>
            ) : (
              <>
                <Trash2 className="h-4 w-4" />
                Delete product
              </>
            )}
          </Button>
        ) : null}
      </div>
    </form>
  );
}
