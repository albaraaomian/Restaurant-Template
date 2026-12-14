import { describe, expect, it } from "vitest";
import { menu, categories, filterMenu, openStatus, addToCart, changeQuantity, subtotal, priceLabel } from "@/lib/menu";

const first = menu.find((item) => item.id === "sample-item-one")!;
const soldOut = menu.find((item) => item.id === "sample-item-six")!;

describe("sample menu and order rules", () => {
  it("ships two categories of three items", () => {
    expect(categories).toEqual(["Category One", "Category Two"]);
    expect(menu).toHaveLength(6);
    for (const category of categories) {
      expect(menu.filter((item) => item.category === category)).toHaveLength(3);
    }
  });

  it("keeps sold-out items visible by default", () => {
    expect(filterMenu("", false).find((item) => item.id === "sample-item-six")?.inStock).toBe(false);
  });

  it("hides unavailable items when requested", () => {
    expect(filterMenu("", true).some((item) => !item.inStock)).toBe(false);
  });

  it("filters names and descriptions case insensitively", () => {
    expect(filterMenu("SOLD OUT", false).map((item) => item.name)).toEqual(["Sample Item Six"]);
  });

  it("does not add sold-out items", () => {
    expect(addToCart([], soldOut)).toEqual([]);
  });

  it("adds repeated items and computes the exact subtotal", () => {
    const cart = addToCart(addToCart([], first), first);
    expect(cart[0]?.quantity).toBe(2);
    expect(subtotal(cart)).toBe(2000);
  });

  it("removes an item at zero quantity", () => {
    const cart = addToCart([], first);
    expect(changeQuantity(cart, cart[0]!.key, -1)).toEqual([]);
  });

  it("does not treat a missing price as free", () => {
    const unpriced = { ...first, id: "unpriced", price: null };
    expect(priceLabel(unpriced)).toBe("Ask for price");
    expect(subtotal(addToCart([], unpriced))).toBe(0);
  });

  it("opens at the configured local hour and closes at the configured close hour", () => {
    expect(openStatus(new Date("2026-12-13T15:59:00Z")).open).toBe(false);
    expect(openStatus(new Date("2026-12-13T16:00:00Z")).open).toBe(true);
    expect(openStatus(new Date("2026-12-14T01:59:00Z")).open).toBe(true);
    expect(openStatus(new Date("2026-12-14T02:00:00Z")).open).toBe(false);
  });

  it("follows daylight saving time in the configured time zone", () => {
    expect(openStatus(new Date("2026-07-13T15:00:00Z")).open).toBe(true);
    expect(openStatus(new Date("2026-07-14T01:00:00Z")).open).toBe(false);
  });
});
