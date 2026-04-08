import { NextRequest, NextResponse } from "next/server";
import {
  addProductToCart,
  getCartByToken,
  getOrCreateCartToken,
  removeProductFromCart,
} from "@/server/services/cart.service";
import { fail, ok } from "@/lib/utils/http";

export async function GET() {
  const token = await getOrCreateCartToken();
  const cart = await getCartByToken(token);
  return ok({ token, cart });
}

export async function POST(request: NextRequest) {
  try {
    const contentType = request.headers.get("content-type") || "";

    if (contentType.includes("application/x-www-form-urlencoded")) {
      const formData = await request.formData();
      const productId = String(formData.get("productId") || "");
      if (!productId) {
        return fail("Missing productId", 400);
      }
      await addProductToCart(productId);
      const referer = request.headers.get("referer") || "/shop";
      return NextResponse.redirect(referer, { status: 303 });
    }

    const body = (await request.json()) as { productId?: string };
    if (!body.productId) {
      return fail("Missing productId", 400);
    }

    await addProductToCart(body.productId);
    return ok({ success: true });
  } catch (error) {
    return fail(error instanceof Error ? error.message : "Unable to add item", 400);
  }
}

export async function DELETE(request: NextRequest) {
  try {
    const productId = request.nextUrl.searchParams.get("productId");
    if (!productId) {
      return fail("Missing productId", 400);
    }

    await removeProductFromCart(productId);
    return ok({ success: true });
  } catch (error) {
    return fail(error instanceof Error ? error.message : "Unable to remove item", 400);
  }
}
