import { describe, it, expect } from "vitest";
import { validateCheckout } from "./validation.js";

describe("validateCheckout", () => {
  it("accepts valid checkout details", () => {
    const result = validateCheckout({
      name: "Ali",
      mahallah: "Ali",
      pickupTime: "12:00",
    });

    expect(result).toEqual({});
  });

  it("rejects a name shorter than 3 characters", () => {
    const result = validateCheckout({
      name: "Al",
      mahallah: "Ali",
      pickupTime: "12:00",
    });

    expect(result.name).toBeDefined();
  });

  it("rejects missing mahallah", () => {
    const result = validateCheckout({
      name: "Ali",
      mahallah: "",
      pickupTime: "12:00",
    });

    expect(result.mahallah).toBeDefined();
  });

  it("rejects pickup time outside allowed hours", () => {
    const result = validateCheckout({
      name: "Ali",
      mahallah: "Ali",
      pickupTime: "23:00",
    });

    expect(result.pickupTime).toBeDefined();
  });
});
