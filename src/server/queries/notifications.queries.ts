import { prisma } from "@/lib/prisma/client";

export async function listNotifications(limit = 50) {
  return prisma.adminNotification.findMany({
    orderBy: { createdAt: "desc" },
    take: limit,
  });
}
