import { requireAdminSession } from "@/lib/auth/session";
import { supabaseAdmin } from "@/lib/supabase/admin";
import { fail, ok } from "@/lib/utils/http";
import { prisma } from "@/lib/prisma/client";
import { imageUploadSchema } from "@/lib/validations/system";
import { createOpaqueToken } from "@/lib/utils/ids";

const allowedMime = new Set(["image/jpeg", "image/png", "image/webp"]);
const maxBytes = 5 * 1024 * 1024;

export async function POST(request: Request) {
  try {
    await requireAdminSession();

    const formData = await request.formData();
    const file = formData.get("file");

    if (!(file instanceof File)) {
      return fail("Image file is required", 400);
    }

    if (!allowedMime.has(file.type)) {
      return fail("Unsupported image type. Use jpeg/png/webp", 400);
    }

    if (file.size > maxBytes) {
      return fail("Image exceeds 5MB limit", 400);
    }

    const parsed = imageUploadSchema.parse({
      productId: formData.get("productId"),
      altText: formData.get("altText"),
      sortOrder: formData.get("sortOrder"),
    });

    const ext = file.name.split(".").pop() || "jpg";
    const storagePath = `${parsed.productId}/${createOpaqueToken()}.${ext}`;
    const bytes = Buffer.from(await file.arrayBuffer());

    const upload = await supabaseAdmin.storage
      .from("product-images")
      .upload(storagePath, bytes, {
        contentType: file.type,
        upsert: false,
      });

    if (upload.error) {
      return fail(upload.error.message, 400);
    }

    const publicUrl = supabaseAdmin.storage
      .from("product-images")
      .getPublicUrl(storagePath).data.publicUrl;

    const image = await prisma.productImage.create({
      data: {
        productId: parsed.productId,
        url: publicUrl,
        altText: parsed.altText,
        sortOrder: parsed.sortOrder,
      },
    });

    return ok({ image }, 201);
  } catch (error) {
    return fail(error instanceof Error ? error.message : "Unable to upload image", 400);
  }
}
