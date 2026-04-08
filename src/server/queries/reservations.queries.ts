import { prisma } from "@/lib/prisma/client";

export async function listReservations() {
  return prisma.reservation.findMany({
    include: {
      product: true,
      order: true,
    },
    orderBy: { reservedUntil: "asc" },
  });
}

export async function getReservationById(id: string) {
  return prisma.reservation.findUnique({
    where: { id },
    include: {
      product: true,
      order: true,
      paymentEvents: {
        orderBy: { createdAt: "desc" },
      },
    },
  });
}
