export function computeReservationConversionRate(totalReservations: number, completedReservations: number) {
  if (totalReservations <= 0) {
    return 0;
  }

  return Math.round((completedReservations / totalReservations) * 100);
}
