import { prisma } from "@/lib/prisma/client";

export async function listOrders() {
  return prisma.order.findMany({
    include: { items: true, reservation: true },
    orderBy: { createdAt: "desc" },
  });
}

export async function getOrderById(id: string) {
  return prisma.order.findUnique({
    where: { id },
    include: {
      items: {
        include: {
          product: true,
        },
      },
      reservation: true,
      paymentEvents: {
        orderBy: { createdAt: "desc" },
      },
    },
  });
}
