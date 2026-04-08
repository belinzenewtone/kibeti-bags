import {
  NotificationType,
  OrderStatus,
  OrderType,
  PaymentStatus,
  ProductStatus,
  RefundStatus,
  ReservationStatus,
} from "@prisma/client";

export const PRODUCT_STATUS_LABEL: Record<ProductStatus, string> = {
  AVAILABLE: "Available",
  RESERVED: "Reserved",
  SOLD: "Sold",
  ARCHIVED: "Archived",
};

export const PAYMENT_STATUS_LABEL: Record<PaymentStatus, string> = {
  PENDING: "Pending",
  PAID: "Paid",
  FAILED: "Failed",
  PARTIALLY_PAID: "Partially Paid",
  REFUND_PENDING: "Refund Pending",
  REFUNDED: "Refunded",
};

export const RESERVATION_STATUS_LABEL: Record<ReservationStatus, string> = {
  ACTIVE: "Active",
  AWAITING_BALANCE: "Awaiting Balance",
  COMPLETED: "Completed",
  EXPIRED: "Expired",
  CANCELLED: "Cancelled",
};

export const ORDER_STATUS_LABEL: Record<OrderStatus, string> = {
  INITIATED: "Initiated",
  CONFIRMED: "Confirmed",
  RESERVED: "Reserved",
  COMPLETED: "Completed",
  CANCELLED: "Cancelled",
  EXPIRED: "Expired",
};

export const REFUND_STATUS_LABEL: Record<RefundStatus, string> = {
  NONE: "None",
  PENDING: "Pending",
  APPROVED: "Approved",
  PROCESSED: "Processed",
  FAILED: "Failed",
};

export const ORDER_TYPE_LABEL: Record<OrderType, string> = {
  DIRECT_PURCHASE: "Direct Purchase",
  RESERVATION: "Reservation",
};

export const NOTIFICATION_COPY: Record<NotificationType, { title: string }> = {
  NEW_DIRECT_ORDER: { title: "New direct order" },
  NEW_RESERVATION: { title: "New reservation" },
  RESERVATION_EXPIRING_SOON: { title: "Reservation expiring soon" },
  RESERVATION_EXPIRED: { title: "Reservation expired" },
  PAYMENT_CALLBACK_ISSUE: { title: "Payment callback issue" },
  SOLD_ITEM_STILL_ACTIVE: { title: "Sold item still active" },
  REFUND_PENDING: { title: "Refund pending" },
  REFUND_PROCESSED: { title: "Refund processed" },
  ITEM_MANUALLY_CHANGED: { title: "Item manually changed" },
  PRODUCT_STATUS_UPDATED: { title: "Product status updated" },
};
