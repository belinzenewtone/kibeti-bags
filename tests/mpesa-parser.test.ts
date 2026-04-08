import { describe, expect, it } from "vitest";
import { extractMpesaCallbackDetails } from "@/lib/mpesa/parse-callback";

describe("mpesa callback parser", () => {
  it("extracts receipt and amount", () => {
    const details = extractMpesaCallbackDetails({
      Body: {
        stkCallback: {
          CheckoutRequestID: "ws_co_123",
          ResultCode: 0,
          ResultDesc: "Success",
          CallbackMetadata: {
            Item: [
              { Name: "Amount", Value: 5000 },
              { Name: "MpesaReceiptNumber", Value: "RCPT123" },
            ],
          },
        },
      },
    });

    expect(details.success).toBe(true);
    expect(details.receipt).toBe("RCPT123");
    expect(details.amount).toBe(500000);
  });
});
