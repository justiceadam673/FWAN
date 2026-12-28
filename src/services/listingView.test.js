import { expect, it } from "vitest";
import { pepperColor, produceKind } from "./produceKind";
import { farmerName, featuredListings, filterListings, formatPrice, formatQuantity } from "./listingView";

const listing = (over) => ({ id: "1", prod: "Tomatoes", price: 100, quantity: "2 basket", createdAt: "2026-01-01", status: "In Stock", ...over });

it("never shows an email address as a farmer's name", () => {
  expect(farmerName({ farmer: "someone@example.com" })).toBe("FWAN farmer");
  expect(farmerName({ farmer: "Musa Danladi" })).toBe("Musa Danladi");
});

it("does not show a missing price as ₦0", () => {
  expect(formatPrice(0)).toBe("Price on request");
  expect(formatPrice(14500)).toBe("₦14,500");
});

it("sorts by price with unpriced and sold-out listings last", () => {
  const items = [
    listing({ id: "sold", price: 1, status: "Sold Out" }),
    listing({ id: "free", price: 0 }),
    listing({ id: "high", price: 300 }),
    listing({ id: "low", price: 200 }),
  ];
  expect(filterListings(items, { sort: "priceLow" }).map((item) => item.id)).toEqual(["low", "high", "free", "sold"]);
});

it("searches produce, farmer and place", () => {
  const items = [listing({ id: "a", location: "Jos, Plateau" }), listing({ id: "b", prod: "Cabbage" })];
  expect(filterListings(items, { search: "jos" }).map((item) => item.id)).toEqual(["a"]);
  expect(filterListings(items, { product: "cabbage" }).map((item) => item.id)).toEqual(["b"]);
});

it("features only listings people can buy", () => {
  const items = [listing({ price: 0 }), listing({ status: "Sold Out" }), listing({ id: "ok" })];
  expect(featuredListings(items, 3).map((item) => item.id)).toEqual(["ok"]);
});

it("picks a drawing from the crop's name", () => {
  expect(["Irish Potatoes", "Chilli pepper", "Yellow pepper", "Onion Bulb", "Apple"].map(produceKind)).toEqual(["potato", "chilli", "pepper", "onion", "apple"]);
  expect(produceKind("Pineapple")).toBe("sprout");
  expect(produceKind("Cocoa")).toBe("sprout");
  expect(pepperColor("Green pepper")).toBe("green");
});

it("pluralises counted units only", () => {
  expect(formatQuantity({ quantity: "92 bag" })).toBe("92 bags");
  expect(formatQuantity({ quantity: "1 Basket" })).toBe("1 basket");
  expect(formatQuantity({ quantity: "20 kg" })).toBe("20 kg");
});
