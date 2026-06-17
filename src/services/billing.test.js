import { describe, expect, it } from "vitest";
import {
  BILLING_CONFIG,
  calculateBill,
  calculateLineTotal,
  validateCartItem,
} from "./billing.js";

describe("calculateLineTotal", () => {
  it("multiplies price by quantity", () => {
    expect(calculateLineTotal(100, 3)).toBe(300);
  });

  it("rounds to two decimal places", () => {
    expect(calculateLineTotal(10.333, 3)).toBe(31);
  });
});

describe("calculateBill", () => {
  it("returns zero totals for an empty cart", () => {
    const bill = calculateBill([]);

    expect(bill.subtotal).toBe(0);
    expect(bill.discount).toBe(0);
    expect(bill.tax).toBe(0);
    expect(bill.grandTotal).toBe(0);
    expect(bill.offerApplied).toBe(false);
  });

  it("calculates subtotal and tax without offer below threshold", () => {
    const bill = calculateBill([
      { id: "1", name: "Notebook", price: 250, quantity: 2 },
    ]);

    expect(bill.subtotal).toBe(500);
    expect(bill.offerApplied).toBe(false);
    expect(bill.discount).toBe(0);
    expect(bill.taxableAmount).toBe(500);
    expect(bill.tax).toBe(90);
    expect(bill.grandTotal).toBe(590);
  });

  it("applies bulk offer when subtotal meets threshold", () => {
    const bill = calculateBill([
      { id: "1", name: "Headphones", price: 1200, quantity: 1 },
    ]);

    expect(bill.subtotal).toBe(1200);
    expect(bill.offerApplied).toBe(true);
    expect(bill.discount).toBe(120);
    expect(bill.taxableAmount).toBe(1080);
    expect(bill.tax).toBe(194.4);
    expect(bill.grandTotal).toBe(1274.4);
  });

  it("includes line totals for each item", () => {
    const bill = calculateBill([
      { id: "1", name: "Pen", price: 10, quantity: 5 },
      { id: "2", name: "Bag", price: 800, quantity: 1 },
    ]);

    expect(bill.lineItems).toHaveLength(2);
    expect(bill.lineItems[0].lineTotal).toBe(50);
    expect(bill.lineItems[1].lineTotal).toBe(800);
    expect(bill.subtotal).toBe(850);
  });
});

describe("validateCartItem", () => {
  it("accepts valid input", () => {
    const result = validateCartItem({
      name: "  Coffee Mug ",
      price: "199.5",
      quantity: "2",
    });

    expect(result.isValid).toBe(true);
    expect(result.values).toEqual({
      name: "Coffee Mug",
      price: 199.5,
      quantity: 2,
    });
  });

  it("rejects invalid name, price, and quantity", () => {
    const result = validateCartItem({
      name: " ",
      price: "-5",
      quantity: "1.5",
    });

    expect(result.isValid).toBe(false);
    expect(result.errors.name).toBeTruthy();
    expect(result.errors.price).toBeTruthy();
    expect(result.errors.quantity).toBeTruthy();
  });
});

describe("BILLING_CONFIG", () => {
  it("uses 18% tax and bulk save offer", () => {
    expect(BILLING_CONFIG.taxRate).toBe(0.18);
    expect(BILLING_CONFIG.offer.minSubtotal).toBe(1000);
    expect(BILLING_CONFIG.offer.discountPercent).toBe(10);
  });
});
