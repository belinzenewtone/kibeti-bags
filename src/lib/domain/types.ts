import { ProductStatus } from "@prisma/client";

export type ProductCardView = {
  id: string;
  slug: string;
  name: string;
  shortDescription: string;
  price: number;
  status: ProductStatus;
  imageUrl: string | null;
  imageAlt: string;
};

export type DashboardStats = {
  totalProducts: number;
  availableProducts: number;
  reservedProducts: number;
  soldProducts: number;
  totalOrders: number;
  paidOrders: number;
  totalReservations: number;
  activeReservations: number;
  expiringReservations: number;
  revenueWeek: number;
  revenueMonth: number;
};
