import { describe, expect, it } from "vitest";
import { canTransitionProductStatus } from "@/lib/domain/state-machine";

describe("product state transitions", () => {
  it("allows valid transitions", () => {
    expect(canTransitionProductStatus("AVAILABLE", "SOLD")).toBe(true);
    expect(canTransitionProductStatus("AVAILABLE", "RESERVED")).toBe(true);
    expect(canTransitionProductStatus("RESERVED", "AVAILABLE")).toBe(true);
  });

  it("rejects invalid transitions", () => {
    expect(canTransitionProductStatus("SOLD", "AVAILABLE")).toBe(false);
    expect(canTransitionProductStatus("ARCHIVED", "AVAILABLE")).toBe(false);
  });
});
