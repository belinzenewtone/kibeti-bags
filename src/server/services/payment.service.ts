import {
  OrderStatus,
  OrderType,
  PaymentStatus,
  ProductStatus,
  ReservationStatus,
} from "@prisma/client";
import { addDays, isAfter } from "date-fns";
import { prisma } from "@/lib/prisma/client";
import { initiateStkPush, queryStkPush } from "@/lib/mpesa/client";
import { extractMpesaCallbackDetails } from "@/lib/mpesa/parse-callback";
import type { MpesaCallbackInput } from "@/lib/validations/mpesa";
import { createAdminNotification } from "@/lib/notifications/service";

async function persistStkInitiation(
  orderId: string,
  checkoutRequestId: string,
  merchantRequestId: string,
  amount: number,
  reference: string,
) {
  await prisma.$transaction(async (tx) => {
    await tx.order.update({
      where: { id: orderId },
      data: {
        mpesaCheckoutRequestId: checkoutRequestId,
      },
    });

    await tx.paymentEvent.create({
      data: {
        orderId,
        eventType: "INITIATED",
        provider: "MPESA",
        idempotencyKey: `stk-init-${checkoutRequestId}`,
        providerReference: reference,
        amount,
        rawPayload: {
          checkoutRequestId,
          merchantRequestId,
        },
      },
    });
  });
}

export async function initiateDirectOrderPayment(orderId: string, phoneNumber: string) {
  const order = await prisma.order.findUnique({ where: { id: orderId } });
  if (!order || order.type !== OrderType.DIRECT_PURCHASE) {
    throw new Error("Direct order not found");
  }

  if (order.paymentStatus === PaymentStatus.PAID) {
    throw new Error("Order already paid");
  }

  const response = await initiateStkPush({
    amount: order.totalAmount,
    phoneNumber,
    accountReference: order.orderNumber,
    transactionDesc: "Kibeti Bags direct purchase",
  });

  await persistStkInitiation(
    order.id,
    response.CheckoutRequestID,
    response.MerchantRequestID,
    order.totalAmount,
    order.orderNumber,
  );

  return {
    orderId: order.id,
    orderNumber: order.orderNumber,
    checkoutRequestId: response.CheckoutRequestID,
    customerMessage: response.CustomerMessage,
  };
}

export async function initiateReservationDepositPayment(orderId: string, phoneNumber: string) {
  const order = await prisma.order.findUnique({ where: { id: orderId } });
  if (!order || order.type !== OrderType.RESERVATION) {
    throw new Error("Reservation order not found");
  }

  if (!order.depositAmount) {
    throw new Error("Reservation deposit amount missing");
  }

  if (order.paymentStatus !== PaymentStatus.PENDING) {
    throw new Error("Reservation deposit has already been processed");
  }

  const response = await initiateStkPush({
    amount: order.depositAmount,
    phoneNumber,
    accountReference: order.orderNumber,
    transactionDesc: "Kibeti Bags reservation deposit",
  });

  await persistStkInitiation(
    order.id,
    response.CheckoutRequestID,
    response.MerchantRequestID,
    order.depositAmount,
    order.orderNumber,
  );

  return {
    orderId: order.id,
    orderNumber: order.orderNumber,
    checkoutRequestId: response.CheckoutRequestID,
    customerMessage: response.CustomerMessage,
  };
}

export async function initiateReservationBalancePayment(
  reservationToken: string,
  phoneNumber: string,
) {
  const reservation = await prisma.reservation.findUnique({
    where: { balancePaymentToken: reservationToken },
    include: { order: true },
  });

  if (!reservation) {
    throw new Error("Invalid payment token");
  }

  if (reservation.status !== ReservationStatus.AWAITING_BALANCE) {
    throw new Error("Reservation is not awaiting balance payment");
  }

  if (!reservation.balanceTokenExpiresAt || isAfter(new Date(), reservation.balanceTokenExpiresAt)) {
    throw new Error("Balance payment token has expired");
  }

  const response = await initiateStkPush({
    amount: reservation.balanceAmount,
    phoneNumber,
    accountReference: reservation.order.orderNumber,
    transactionDesc: "Kibeti Bags reservation balance",
  });

  await persistStkInitiation(
    reservation.order.id,
    response.CheckoutRequestID,
    response.MerchantRequestID,
    reservation.balanceAmount,
    reservation.order.orderNumber,
  );

  return {
    orderId: reservation.order.id,
    reservationId: reservation.id,
    orderNumber: reservation.order.orderNumber,
    checkoutRequestId: response.CheckoutRequestID,
    customerMessage: response.CustomerMessage,
  };
}

async function handleFailedPayment(orderId: string, raw: MpesaCallbackInput, reason: string) {
  await prisma.$transaction(async (tx) => {
    const order = await tx.order.findUnique({ where: { id: orderId }, include: { reservation: true } });
    if (!order) {
      return;
    }

    const orderPatch: { paymentStatus?: PaymentStatus; orderStatus?: OrderStatus } = {};
    if (order.paymentStatus === PaymentStatus.PENDING) {
      orderPatch.paymentStatus = PaymentStatus.FAILED;
      orderPatch.orderStatus = OrderStatus.CANCELLED;
    }

    if (Object.keys(orderPatch).length > 0) {
      await tx.order.update({
        where: { id: orderId },
        data: orderPatch,
      });
    }

    await tx.paymentEvent.create({
      data: {
        orderId,
        eventType: "FAILED",
        provider: "MPESA",
        rawPayload: raw,
      },
    });
  });

  await createAdminNotification({
    type: "PAYMENT_CALLBACK_ISSUE",
    message: `Payment callback failed for order ${orderId}: ${reason}`,
    relatedEntityType: "Order",
    relatedEntityId: orderId,
  });
}

export async function handleMpesaCallback(payload: MpesaCallbackInput) {
  const details = extractMpesaCallbackDetails(payload);
  const idempotencyKey = `callback-${details.checkoutRequestId}-${details.resultCode}-${details.receipt ?? "none"}`;

  const existing = await prisma.paymentEvent.findUnique({
    where: { idempotencyKey },
  });

  if (existing) {
    return { status: "duplicate" as const };
  }

  const order = await prisma.order.findFirst({
    where: { mpesaCheckoutRequestId: details.checkoutRequestId },
    include: {
      items: true,
      reservation: true,
    },
  });

  if (!order) {
    await prisma.paymentEvent.create({
      data: {
        idempotencyKey,
        eventType: "FAILED",
        provider: "MPESA",
        providerReference: details.receipt,
        amount: details.amount,
        rawPayload: payload,
      },
    });

    await createAdminNotification({
      type: "PAYMENT_CALLBACK_ISSUE",
      message: `Callback received for unknown checkout request ${details.checkoutRequestId}`,
    });

    return { status: "ignored" as const };
  }

  if (!details.success) {
    await handleFailedPayment(order.id, payload, details.resultDescription);

    await prisma.paymentEvent.create({
      data: {
        idempotencyKey,
        orderId: order.id,
        reservationId: order.reservation?.id,
        eventType: "CALLBACK_RECEIVED",
        provider: "MPESA",
        providerReference: details.receipt,
        amount: details.amount,
        rawPayload: payload,
        processedAt: new Date(),
      },
    });

    return { status: "failed" as const };
  }

  const processResult = await prisma.$transaction(async (tx) => {
    const freshOrder = await tx.order.findUnique({
      where: { id: order.id },
      include: {
        items: true,
        reservation: true,
      },
    });

    if (!freshOrder) {
      throw new Error("Order no longer exists");
    }

    await tx.paymentEvent.create({
      data: {
        idempotencyKey,
        orderId: freshOrder.id,
        reservationId: freshOrder.reservation?.id,
        eventType: "CALLBACK_RECEIVED",
        provider: "MPESA",
        providerReference: details.receipt,
        amount: details.amount,
        rawPayload: payload,
        processedAt: new Date(),
      },
    });

    if (freshOrder.type === OrderType.DIRECT_PURCHASE) {
      if (freshOrder.paymentStatus === PaymentStatus.PAID) {
        return { flow: "direct", duplicate: true, orderId: freshOrder.id };
      }

      const ids = freshOrder.items.map((item) => item.productId);
      const productUpdate = await tx.product.updateMany({
        where: {
          id: { in: ids },
          status: ProductStatus.AVAILABLE,
        },
        data: {
          status: ProductStatus.SOLD,
        },
      });

      if (productUpdate.count !== ids.length) {
        throw new Error("One or more items were no longer available when payment completed.");
      }

      await tx.order.update({
        where: { id: freshOrder.id },
        data: {
          paymentStatus: PaymentStatus.PAID,
          orderStatus: OrderStatus.COMPLETED,
          mpesaReference: details.receipt,
        },
      });

      return { flow: "direct", duplicate: false, orderId: freshOrder.id };
    }

    if (!freshOrder.reservation) {
      const productId = freshOrder.items[0]?.productId;
      if (!productId) {
        throw new Error("Reservation order has no item");
      }

      const locked = await tx.product.updateMany({
        where: {
          id: productId,
          status: ProductStatus.AVAILABLE,
        },
        data: {
          status: ProductStatus.RESERVED,
        },
      });

      if (locked.count !== 1) {
        throw new Error("Product is no longer available for reservation");
      }

      const now = new Date();
      const reservedUntil = addDays(now, 5);
      const reservation = await tx.reservation.create({
        data: {
          productId,
          orderId: freshOrder.id,
          customerName: freshOrder.customerName,
          phoneNumber: freshOrder.phoneNumber,
          depositAmount: freshOrder.depositAmount ?? 0,
          totalAmount: freshOrder.totalAmount,
          balanceAmount: freshOrder.balanceAmount ?? 0,
          reservedFrom: now,
          reservedUntil,
          status: ReservationStatus.AWAITING_BALANCE,
        },
      });

      await tx.order.update({
        where: { id: freshOrder.id },
        data: {
          paymentStatus: PaymentStatus.PARTIALLY_PAID,
          orderStatus: OrderStatus.RESERVED,
          mpesaReference: details.receipt,
        },
      });

      return {
        flow: "reservation_deposit",
        duplicate: false,
        orderId: freshOrder.id,
        reservationId: reservation.id,
      };
    }

    if (
      freshOrder.reservation.status === ReservationStatus.COMPLETED &&
      freshOrder.paymentStatus === PaymentStatus.PAID
    ) {
      return {
        flow: "reservation_balance",
        duplicate: true,
        orderId: freshOrder.id,
        reservationId: freshOrder.reservation.id,
      };
    }

    if (freshOrder.reservation.status !== ReservationStatus.AWAITING_BALANCE) {
      throw new Error("Reservation cannot be completed from current status");
    }

    const sold = await tx.product.updateMany({
      where: {
        id: freshOrder.reservation.productId,
        status: ProductStatus.RESERVED,
      },
      data: {
        status: ProductStatus.SOLD,
      },
    });

    if (sold.count !== 1) {
      throw new Error("Reserved product state conflict while completing reservation");
    }

    await tx.reservation.update({
      where: { id: freshOrder.reservation.id },
      data: {
        status: ReservationStatus.COMPLETED,
        balancePaidAt: new Date(),
        balancePaymentToken: null,
        balanceTokenExpiresAt: null,
      },
    });

    await tx.order.update({
      where: { id: freshOrder.id },
      data: {
        paymentStatus: PaymentStatus.PAID,
        orderStatus: OrderStatus.COMPLETED,
        mpesaReference: details.receipt,
      },
    });

    return {
      flow: "reservation_balance",
      duplicate: false,
      orderId: freshOrder.id,
      reservationId: freshOrder.reservation.id,
    };
  });

  if (!processResult.duplicate) {
    if (processResult.flow === "direct") {
      await createAdminNotification({
        type: "NEW_DIRECT_ORDER",
        message: `Direct purchase paid: ${order.orderNumber}`,
        relatedEntityType: "Order",
        relatedEntityId: order.id,
      });
    }

    if (processResult.flow === "reservation_deposit") {
      await createAdminNotification({
        type: "NEW_RESERVATION",
        message: `Reservation deposit confirmed: ${order.orderNumber}`,
        relatedEntityType: "Reservation",
        relatedEntityId: processResult.reservationId,
      });
    }
  }

  return { status: "processed" as const, flow: processResult.flow };
}

export async function verifyMpesaPayment(checkoutRequestId: string) {
  const verification = await queryStkPush(checkoutRequestId);

  await prisma.paymentEvent.create({
    data: {
      idempotencyKey: `verify-${checkoutRequestId}-${verification.ResultCode}`,
      eventType: "VERIFIED",
      provider: "MPESA",
      providerReference: checkoutRequestId,
      rawPayload: verification,
      processedAt: new Date(),
    },
  });

  return verification;
}
