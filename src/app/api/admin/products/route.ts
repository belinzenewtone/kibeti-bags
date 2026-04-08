import { requireAdminSession } from "@/lib/auth/session";
import { fail, ok } from "@/lib/utils/http";
import { productCreateSchema } from "@/lib/validations/product";
import { createProduct } from "@/server/services/product.service";

export async function POST(request: Request) {
  try {
    const session = await requireAdminSession();
    const payload = productCreateSchema.parse(await request.json());
    const product = await createProduct(payload, session.adminUser.id);
    return ok({ product }, 201);
  } catch (error) {
    return fail(error instanceof Error ? error.message : "Unable to create product", 400);
  }
}
