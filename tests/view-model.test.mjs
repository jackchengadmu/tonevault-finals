import test from "node:test";
import assert from "node:assert/strict";

import {
  catalogReducer,
  deriveAvailability,
  enrichProduct,
  normalizeSearchQuery,
} from "../js/CatalogViewModel.js";

test("normalizeSearchQuery trims surrounding whitespace", () => {
  assert.equal(normalizeSearchQuery("  Jazzmaster  "), "Jazzmaster");
});

test("normalizeSearchQuery collapses repeated internal whitespace", () => {
  assert.equal(normalizeSearchQuery("Gibson   Les Paul"), "Gibson Les Paul");
});

test("normalizeSearchQuery keeps an empty search empty", () => {
  assert.equal(normalizeSearchQuery("   "), "");
});

test("deriveAvailability identifies a sold-out product", () => {
  assert.deepEqual(deriveAvailability(0), {
    label: "Sold out",
    tone: "sold-out",
  });
});

test("deriveAvailability identifies low stock", () => {
  assert.deepEqual(deriveAvailability(2), {
    label: "Only 2 left",
    tone: "low",
  });
});

test("deriveAvailability identifies regular stock", () => {
  assert.deepEqual(deriveAvailability(5), {
    label: "In stock",
    tone: "available",
  });
});

test("enrichProduct adds exactly one derived field", () => {
  const product = {
    id: 7,
    sku: "TV-FEN-54S",
    name: "1954 Fender Stratocaster — Sunburst",
    category: "Solid Body",
    price: 3450000,
    stock: 1,
    image_url: null,
  };

  const enriched = enrichProduct(product);

  assert.deepEqual(Object.keys(enriched).sort(), [
    "availability",
    "category",
    "id",
    "image_url",
    "name",
    "price",
    "sku",
    "stock",
  ]);
  assert.equal(enriched.availability.label, "Only 1 left");
});

test("catalogReducer distinguishes an empty response from an error", () => {
  const state = { status: "loading", rows: [], error: "" };

  assert.deepEqual(catalogReducer(state, { type: "success", rows: [] }), {
    status: "empty",
    rows: [],
    error: "",
  });
  assert.deepEqual(
    catalogReducer(state, { type: "failure", error: "Could not load products (500)" }),
    {
      status: "error",
      rows: [],
      error: "Could not load products (500)",
    },
  );
});
