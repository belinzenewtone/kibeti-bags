import { describe, expect, it } from "vitest";
import { directCheckoutSchema, reservationCheckoutSchema } from "@/lib/validations/checkout";

describe("checkout validations", () => {
  it("validates direct checkout payload", () => {
    const parsed = directCheckoutSchema.safeParse({
      customerName: "Jane Doe",
      phoneNumber: "254712345678",
      deliveryLocation: "Nairobi CBD",
      deliveryAddress: "Tom Mboya Street",
      note: "",
      cartToken: "abcabcabcabc",
    });

    expect(parsed.success).toBe(true);
  });

  it("enforces reservation phone format", () => {
    const parsed = reservationCheckoutSchema.safeParse({
      productSlug: "bag",
      customerName: "Jane Doe",
      phoneNumber: "0712345678",
      deliveryLocation: "Nairobi",
      deliveryAddress: "Address",
      note: "",
    });

    expect(parsed.success).toBe(false);
  });
});
