import { RefundStatus, ReservationStatus } from "@prisma/client";
import { prisma } from "@/lib/prisma/client";
import { createOpaqueToken } from "@/lib/utils/ids";
import { appendAuditLog } from "@/server/services/audit.service";
import { createAdminNotification } from "@/lib/notifications/service";

export async function createBalancePaymentToken(reservationId: string, adminUserId?: string) {
  const reservation = await prisma.reservation.findUnique({
    where: { id: reservationId },
    include: { order: true },
  });

  if (!reservation) {
    throw new Error("Reservation not found");
  }

  if (reservation.status !== ReservationStatus.AWAITING_BALANCE) {
    throw new Error("Reservation is not awaiting balance payment");
  }

  const token = createOpaqueToken();

  const updated = await prisma.$transaction(async (tx) => {
    const saved = await tx.reservation.update({
      where: { id: reservation.id },
      data: {
        balancePaymentToken: token,
        balanceTokenExpiresAt: reservation.reservedUntil,
      },
    });

    await tx.paymentEvent.create({
      data: {
        orderId: reservation.orderId,
        reservationId: reservation.id,
        eventType: "BALANCE_LINK_CREATED",
        provider: "MPESA",
        idempotencyKey: `balance-link-${reservation.id}-${token}`,
        rawPayload: { tokenExpiresAt: reservation.reservedUntil.toISOString() },
      },
    });

    return saved;
  });

  await Promise.all([
    appendAuditLog({
      adminUserId,
      action: "reservation.balance_link_created",
      entityType: "Reservation",
      entityId: reservation.id,
      metadata: { orderId: reservation.orderId },
    }),
    createAdminNotification({
      type: "ITEM_MANUALLY_CHANGED",
      message: `Balance payment link generated for ${reservation.order.orderNumber}.`,
      relatedEntityType: "Reservation",
      relatedEntityId: reservation.id,
    }),
  ]);

  return updated;
}

export async function updateReservationAdminNote(
  reservationId: string,
  adminNote: string,
  adminUserId?: string,
) {
  const reservation = await prisma.reservation.update({
    where: { id: reservationId },
    data: { adminNote },
  });

  await appendAuditLog({
    adminUserId,
    action: "reservation.note_updated",
    entityType: "Reservation",
    entityId: reservationId,
    metadata: { adminNote },
  });

  return reservation;
}

export async function updateRefundStatus(
  reservationId: string,
  refundStatus: RefundStatus,
  adminUserId?: string,
) {
  const reservation = await prisma.reservation.update({
    where: { id: reservationId },
    data: {
      refundStatus,
    },
  });

  await Promise.all([
    appendAuditLog({
      adminUserId,
      action: "reservation.refund_status_updated",
      entityType: "Reservation",
      entityId: reservation.id,
      metadata: { refundStatus },
    }),
    createAdminNotification({
      type: refundStatus === RefundStatus.PROCESSED ? "REFUND_PROCESSED" : "REFUND_PENDING",
      message: `Refund status updated for reservation ${reservation.id}: ${refundStatus}`,
      relatedEntityType: "Reservation",
      relatedEntityId: reservation.id,
    }),
  ]);

  return reservation;
}
