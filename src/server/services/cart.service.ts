import { ProductStatus } from "@prisma/client";
import { cookies } from "next/headers";
import { addDays } from "date-fns";
import { createOpaqueToken } from "@/lib/utils/ids";
import { prisma } from "@/lib/prisma/client";

const CART_COOKIE = "kb_cart_token";
const CART_TTL_DAYS = 14;

async function ensureCartByToken(token: string) {
  const expiry = addDays(new Date(), CART_TTL_DAYS);
  return prisma.guestCart.upsert({
    where: { token },
    create: { token, expiresAt: expiry },
    update: { expiresAt: expiry },
  });
}

export async function getOrCreateCartToken() {
  const cookieStore = await cookies();
  const existing = cookieStore.get(CART_COOKIE)?.value;
  if (existing) {
    await ensureCartByToken(existing);
    return existing;
  }

  const token = createOpaqueToken();
  await ensureCartByToken(token);
  cookieStore.set(CART_COOKIE, token, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    maxAge: 60 * 60 * 24 * CART_TTL_DAYS,
    path: "/",
  });

  return token;
}

export async function getExistingCartToken() {
  const cookieStore = await cookies();
  return cookieStore.get(CART_COOKIE)?.value;
}

export async function getCartByToken(token: string) {
  return prisma.guestCart.findUnique({
    where: { token },
    include: {
      items: {
        include: {
          product: {
            include: {
              images: {
                orderBy: { sortOrder: "asc" },
                take: 1,
              },
            },
          },
        },
      },
    },
  });
}

export async function getCurrentCart() {
  const token = await getExistingCartToken();
  if (!token) {
    return null;
  }

  return getCartByToken(token);
}

export async function getCurrentCartProductIds() {
  const cart = await getCurrentCart();
  return cart?.items.map((item) => item.productId) ?? [];
}

export async function addProductToCart(productId: string) {
  const token = await getOrCreateCartToken();
  const cart = await ensureCartByToken(token);

  const product = await prisma.product.findUnique({ where: { id: productId } });
  if (!product || product.status !== ProductStatus.AVAILABLE) {
    throw new Error("This item is currently unavailable");
  }

  await prisma.guestCartItem.upsert({
    where: {
      cartId_productId: {
        cartId: cart.id,
        productId,
      },
    },
    create: {
      cartId: cart.id,
      productId,
    },
    update: {},
  });

  return token;
}

export async function removeProductFromCart(productId: string) {
  const token = await getOrCreateCartToken();
  const cart = await ensureCartByToken(token);

  await prisma.guestCartItem.deleteMany({
    where: {
      cartId: cart.id,
      productId,
    },
  });

  return token;
}

export async function clearCart(token: string) {
  const cart = await prisma.guestCart.findUnique({ where: { token } });
  if (!cart) {
    return;
  }

  await prisma.guestCartItem.deleteMany({ where: { cartId: cart.id } });
}

export function calculateCartSubtotal(
  items: Array<{ product: { price: number; status: ProductStatus } }>,
) {
  return items
    .filter((entry) => entry.product.status === ProductStatus.AVAILABLE)
    .reduce((total, entry) => total + entry.product.price, 0);
}
