import { addDays, format, isAfter } from "date-fns";

export function reservationExpiryDate(from = new Date()) {
  return addDays(from, 5);
}

export function formatDateTime(value: Date) {
  return format(value, "dd MMM yyyy, HH:mm");
}

export function hasExpired(date: Date, now = new Date()) {
  return isAfter(now, date);
}
