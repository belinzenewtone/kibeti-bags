import { requireAdminSession } from "@/lib/auth/session";
import { fail, ok } from "@/lib/utils/http";
import { createBalancePaymentToken } from "@/server/services/reservation.service";
import { publicEnv } from "@/lib/public-env";

export async function POST(
  _request: Request,
  context: { params: Promise<{ id: string }> },
) {
  try {
    const session = await requireAdminSession();
    const { id } = await context.params;
    const reservation = await createBalancePaymentToken(id, session.adminUser.id);

    return ok({
      reservationId: reservation.id,
      balanceToken: reservation.balancePaymentToken,
      paymentUrl: `${publicEnv.NEXT_PUBLIC_APP_URL}/reserve/pay-balance/${reservation.balancePaymentToken}`,
    });
  } catch (error) {
    return fail(error instanceof Error ? error.message : "Unable to create balance link", 400);
  }
}
