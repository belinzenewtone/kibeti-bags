import { OrderType, ProductStatus } from "@prisma/client";
import { prisma } from "@/lib/prisma/client";
import { createOrderNumber } from "@/lib/utils/ids";
import type {
  DirectCheckoutInput,
  ReservationCheckoutInput,
} from "@/lib/validations/checkout";
import { createAdminNotification } from "@/lib/notifications/service";
import { calculateCartSubtotal, clearCart, getCartByToken } from "@/server/services/cart.service";

async function getDeliveryFeeByLocation(location: string) {
  const zone = await prisma.deliveryZone.findFirst({
    where: {
      isActive: true,
      name: {
        equals: location,
        mode: "insensitive",
      },
    },
  });

  if (!zone) {
    throw new Error("Unsupported delivery location. Select a listed location.");
  }

  return zone.flatFee;
}

export async function createDirectPurchaseOrder(input: DirectCheckoutInput) {
  const cart = await getCartByToken(input.cartToken);
  if (!cart || cart.items.length === 0) {
    throw new Error("Your cart is empty.");
  }

  const unavailable = cart.items.find((item) => item.product.status !== ProductStatus.AVAILABLE);
  if (unavailable) {
    throw new Error(`${unavailable.product.name} is no longer available.`);
  }

  const subtotal = calculateCartSubtotal(cart.items);
  const deliveryFee = await getDeliveryFeeByLocation(input.deliveryLocation);
  const total = subtotal + deliveryFee;

  const order = await prisma.$transaction(async (tx) => {
    const created = await tx.order.create({
      data: {
        orderNumber: createOrderNumber(),
        type: OrderType.DIRECT_PURCHASE,
        customerName: input.customerName,
        phoneNumber: input.phoneNumber,
        deliveryLocation: input.deliveryLocation,
        deliveryAddress: input.deliveryAddress,
        note: input.note || null,
        subtotal,
        deliveryFee,
        totalAmount: total,
        items: {
          createMany: {
            data: cart.items.map((item) => ({
              productId: item.productId,
              unitPrice: item.product.price,
            })),
          },
        },
      },
      include: {
        items: true,
      },
    });

    await tx.paymentEvent.create({
      data: {
        orderId: created.id,
        eventType: "INITIATED",
        provider: "MPESA",
        idempotencyKey: `order-init-${created.id}`,
        rawPayload: { source: "direct_purchase_checkout" },
      },
    });

    return created;
  });

  await clearCart(input.cartToken);

  await createAdminNotification({
    type: "NEW_DIRECT_ORDER",
    message: `Order ${order.orderNumber} created and awaiting payment confirmation.`,
    relatedEntityType: "Order",
    relatedEntityId: order.id,
  });

  return order;
}

export async function createReservationDepositOrder(input: ReservationCheckoutInput) {
  const product = await prisma.product.findUnique({
    where: { slug: input.productSlug },
  });

  if (!product || product.status !== ProductStatus.AVAILABLE) {
    throw new Error("This handbag is unavailable for reservation.");
  }

  const deliveryFee = await getDeliveryFeeByLocation(input.deliveryLocation);
  const totalAmount = product.price + deliveryFee;
  const depositAmount = Math.ceil(totalAmount / 2);
  const balanceAmount = totalAmount - depositAmount;

  const order = await prisma.$transaction(async (tx) => {
    const created = await tx.order.create({
      data: {
        orderNumber: createOrderNumber(),
        type: OrderType.RESERVATION,
        customerName: input.customerName,
        phoneNumber: input.phoneNumber,
        deliveryLocation: input.deliveryLocation,
        deliveryAddress: input.deliveryAddress,
        note: input.note || null,
        subtotal: product.price,
        deliveryFee,
        depositAmount,
        balanceAmount,
        totalAmount,
        items: {
          create: {
            productId: product.id,
            unitPrice: product.price,
          },
        },
      },
      include: {
        items: true,
      },
    });

    await tx.paymentEvent.create({
      data: {
        orderId: created.id,
        eventType: "INITIATED",
        provider: "MPESA",
        idempotencyKey: `reservation-init-${created.id}`,
        rawPayload: { source: "reservation_checkout" },
      },
    });

    return created;
  });

  return {
    order,
    product,
    depositAmount,
    balanceAmount,
    totalAmount,
  };
}
