import { requireAdminSession } from "@/lib/auth/session";
import { fail, ok } from "@/lib/utils/http";
import { productUpdateSchema } from "@/lib/validations/product";
import { deleteProduct, updateProduct } from "@/server/services/product.service";

export async function PATCH(
  request: Request,
  context: { params: Promise<{ id: string }> },
) {
  try {
    const session = await requireAdminSession();
    const { id } = await context.params;
    const payload = productUpdateSchema.parse({ ...(await request.json()), id });
    const product = await updateProduct(payload, session.adminUser.id);
    return ok({ product });
  } catch (error) {
    return fail(error instanceof Error ? error.message : "Unable to update product", 400);
  }
}

export async function DELETE(
  _request: Request,
  context: { params: Promise<{ id: string }> },
) {
  try {
    const session = await requireAdminSession();
    const { id } = await context.params;
    await deleteProduct(id, session.adminUser.id);
    return ok({ success: true });
  } catch (error) {
    return fail(error instanceof Error ? error.message : "Unable to delete product", 400);
  }
}
