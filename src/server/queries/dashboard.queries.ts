import { endOfMonth, endOfWeek, startOfMonth, startOfWeek, subDays } from "date-fns";
import { PaymentStatus, ProductStatus, ReservationStatus } from "@prisma/client";
import { prisma } from "@/lib/prisma/client";
import type { DashboardStats } from "@/lib/domain/types";

export async function getDashboardStats(): Promise<DashboardStats> {
  const now = new Date();
  const weekStart = startOfWeek(now, { weekStartsOn: 1 });
  const weekEnd = endOfWeek(now, { weekStartsOn: 1 });
  const monthStart = startOfMonth(now);
  const monthEnd = endOfMonth(now);

  const [
    totalProducts,
    availableProducts,
    reservedProducts,
    soldProducts,
    totalOrders,
    paidOrders,
    totalReservations,
    activeReservations,
    expiringReservations,
    weekRevenue,
    monthRevenue,
  ] = await Promise.all([
    prisma.product.count(),
    prisma.product.count({ where: { status: ProductStatus.AVAILABLE } }),
    prisma.product.count({ where: { status: ProductStatus.RESERVED } }),
    prisma.product.count({ where: { status: ProductStatus.SOLD } }),
    prisma.order.count(),
    prisma.order.count({ where: { paymentStatus: PaymentStatus.PAID } }),
    prisma.reservation.count(),
    prisma.reservation.count({ where: { status: ReservationStatus.AWAITING_BALANCE } }),
    prisma.reservation.count({
      where: {
        status: ReservationStatus.AWAITING_BALANCE,
        reservedUntil: { lte: new Date(Date.now() + 24 * 60 * 60 * 1000) },
      },
    }),
    prisma.order.aggregate({
      _sum: { totalAmount: true },
      where: {
        paymentStatus: PaymentStatus.PAID,
        updatedAt: { gte: weekStart, lte: weekEnd },
      },
    }),
    prisma.order.aggregate({
      _sum: { totalAmount: true },
      where: {
        paymentStatus: PaymentStatus.PAID,
        updatedAt: { gte: monthStart, lte: monthEnd },
      },
    }),
  ]);

  return {
    totalProducts,
    availableProducts,
    reservedProducts,
    soldProducts,
    totalOrders,
    paidOrders,
    totalReservations,
    activeReservations,
    expiringReservations,
    revenueWeek: weekRevenue._sum.totalAmount ?? 0,
    revenueMonth: monthRevenue._sum.totalAmount ?? 0,
  };
}

export async function getSalesTrend(days = 14) {
  const from = subDays(new Date(), days - 1);
  const paidOrders = await prisma.order.findMany({
    where: {
      paymentStatus: PaymentStatus.PAID,
      updatedAt: { gte: from },
    },
    select: { updatedAt: true, totalAmount: true },
  });

  const dailyMap = new Map<string, number>();
  for (let i = 0; i < days; i += 1) {
    const date = subDays(new Date(), days - 1 - i);
    const key = date.toISOString().slice(0, 10);
    dailyMap.set(key, 0);
  }

  for (const order of paidOrders) {
    const key = order.updatedAt.toISOString().slice(0, 10);
    dailyMap.set(key, (dailyMap.get(key) ?? 0) + order.totalAmount);
  }

  return Array.from(dailyMap.entries()).map(([label, value]) => ({
    label: label.slice(5),
    value: Math.round(value / 100),
  }));
}

export async function getReservationTrend(days = 14) {
  const from = subDays(new Date(), days - 1);
  const reservations = await prisma.reservation.findMany({
    where: {
      createdAt: { gte: from },
    },
    select: { createdAt: true },
  });

  const dailyMap = new Map<string, number>();
  for (let i = 0; i < days; i += 1) {
    const date = subDays(new Date(), days - 1 - i);
    const key = date.toISOString().slice(0, 10);
    dailyMap.set(key, 0);
  }

  for (const reservation of reservations) {
    const key = reservation.createdAt.toISOString().slice(0, 10);
    dailyMap.set(key, (dailyMap.get(key) ?? 0) + 1);
  }

  return Array.from(dailyMap.entries()).map(([label, value]) => ({
    label: label.slice(5),
    value,
  }));
}

export async function getInventoryBreakdown() {
  const [available, reserved, sold, archived] = await Promise.all([
    prisma.product.count({ where: { status: ProductStatus.AVAILABLE } }),
    prisma.product.count({ where: { status: ProductStatus.RESERVED } }),
    prisma.product.count({ where: { status: ProductStatus.SOLD } }),
    prisma.product.count({ where: { status: ProductStatus.ARCHIVED } }),
  ]);

  return [
    { name: "Available", value: available },
    { name: "Reserved", value: reserved },
    { name: "Sold", value: sold },
    { name: "Archived", value: archived },
  ];
}
