import { NotificationType } from "@prisma/client";
import { prisma } from "@/lib/prisma/client";
import { NOTIFICATION_COPY } from "@/lib/domain/enums";

type NotificationInput = {
  type: NotificationType;
  message: string;
  relatedEntityType?: string;
  relatedEntityId?: string;
};

export async function createAdminNotification(input: NotificationInput) {
  return prisma.adminNotification.create({
    data: {
      type: input.type,
      title: NOTIFICATION_COPY[input.type].title,
      message: input.message,
      relatedEntityType: input.relatedEntityType,
      relatedEntityId: input.relatedEntityId,
    },
  });
}

export async function markNotificationRead(id: string) {
  return prisma.adminNotification.update({
    where: { id },
    data: { isRead: true, readAt: new Date() },
  });
}
