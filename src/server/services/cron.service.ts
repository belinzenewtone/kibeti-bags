import { OrderStatus, PaymentStatus, ProductStatus, RefundStatus, ReservationStatus } from "@prisma/client";
import { prisma } from "@/lib/prisma/client";
import { createAdminNotification } from "@/lib/notifications/service";

export async function expireActiveReservations(now = new Date()) {
  const expiredCandidates = await prisma.reservation.findMany({
    where: {
      status: ReservationStatus.AWAITING_BALANCE,
      reservedUntil: {
        lte: now,
      },
    },
    include: {
      order: true,
      product: true,
    },
  });

  const processed: string[] = [];

  for (const reservation of expiredCandidates) {
    await prisma.$transaction(async (tx) => {
      const fresh = await tx.reservation.findUnique({ where: { id: reservation.id } });
      if (!fresh || fresh.status !== ReservationStatus.AWAITING_BALANCE) {
        return;
      }

      await tx.reservation.update({
        where: { id: reservation.id },
        data: {
          status: ReservationStatus.EXPIRED,
          refundStatus: fresh.refundStatus === RefundStatus.NONE ? RefundStatus.PENDING : fresh.refundStatus,
          adminNote: fresh.adminNote
            ? `${fresh.adminNote}\nReservation expired automatically.`
            : "Reservation expired automatically.",
        },
      });

      await tx.order.update({
        where: { id: reservation.orderId },
        data: {
          orderStatus: OrderStatus.EXPIRED,
          paymentStatus:
            reservation.order.paymentStatus === PaymentStatus.PARTIALLY_PAID
              ? PaymentStatus.REFUND_PENDING
              : reservation.order.paymentStatus,
        },
      });

      await tx.product.updateMany({
        where: {
          id: reservation.productId,
          status: ProductStatus.RESERVED,
        },
        data: {
          status: ProductStatus.AVAILABLE,
        },
      });
    });

    processed.push(reservation.id);

    await Promise.all([
      createAdminNotification({
        type: "RESERVATION_EXPIRED",
        message: `Reservation expired for ${reservation.product.name}. Product released back to inventory.`,
        relatedEntityType: "Reservation",
        relatedEntityId: reservation.id,
      }),
      createAdminNotification({
        type: "REFUND_PENDING",
        message: `Refund review required for reservation ${reservation.id}.`,
        relatedEntityType: "Reservation",
        relatedEntityId: reservation.id,
      }),
    ]);
  }

  return {
    checkedAt: now.toISOString(),
    expiredCount: processed.length,
    reservationIds: processed,
  };
}

export async function findExpiringReservations(hoursThreshold = 24) {
  const threshold = new Date(Date.now() + hoursThreshold * 60 * 60 * 1000);

  return prisma.reservation.findMany({
    where: {
      status: ReservationStatus.AWAITING_BALANCE,
      reservedUntil: {
        lte: threshold,
        gte: new Date(),
      },
    },
    include: {
      product: true,
      order: true,
    },
    orderBy: {
      reservedUntil: "asc",
    },
  });
}
