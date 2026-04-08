import type { MpesaCallbackInput } from "@/lib/validations/mpesa";

function normalizeAmount(raw: string | number | undefined) {
  if (typeof raw === "number") {
    return Math.round(raw * 100);
  }
  if (!raw) {
    return 0;
  }
  return Math.round(Number(raw) * 100);
}

export function extractMpesaCallbackDetails(payload: MpesaCallbackInput) {
  const callback = payload.Body.stkCallback;
  const metadata = callback.CallbackMetadata?.Item ?? [];

  const findValue = (name: string) =>
    metadata.find((item) => item.Name === name)?.Value;

  const mpesaReceipt = findValue("MpesaReceiptNumber");
  const phoneNumber = findValue("PhoneNumber");
  const amountRaw = findValue("Amount");

  return {
    checkoutRequestId: callback.CheckoutRequestID,
    merchantRequestId: callback.MerchantRequestID,
    resultCode: callback.ResultCode,
    resultDescription: callback.ResultDesc,
    receipt: typeof mpesaReceipt === "string" ? mpesaReceipt : undefined,
    phoneNumber: typeof phoneNumber === "number" ? String(phoneNumber) : undefined,
    amount: normalizeAmount(amountRaw),
    success: callback.ResultCode === 0,
  };
}
