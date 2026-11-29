import test from "node:test";
import assert from "node:assert/strict";

import {
  buildDetailUrl,
  buildListUrl,
  requestProducts,
} from "../js/CatalogModel.js";

const BASE_URL = "https://example.supabase.co";

test("buildListUrl creates the ordered list request", () => {
  assert.equal(
    buildListUrl({}, BASE_URL),
    "https://example.supabase.co/rest/v1/products?select=id,sku,name,category,price,stock,image_url&order=name.asc",
  );
});

test("buildListUrl narrows the request with an encoded search query", () => {
  assert.equal(
    buildListUrl({ query: "Les Paul" }, BASE_URL),
    "https://example.supabase.co/rest/v1/products?select=id,sku,name,category,price,stock,image_url&order=name.asc&name=ilike.*Les%20Paul*",
  );
});

test("buildListUrl supports the featured-products limit", () => {
  assert.equal(
    buildListUrl({ limit: 3 }, BASE_URL),
    "https://example.supabase.co/rest/v1/products?select=id,sku,name,category,price,stock,image_url&order=name.asc&limit=3",
  );
});

test("buildDetailUrl requests one product by id", () => {
  assert.equal(
    buildDetailUrl(42, BASE_URL),
    "https://example.supabase.co/rest/v1/products?select=*&id=eq.42",
  );
});

test("requestProducts sends the publishable key and returns JSON rows", async () => {
  let received;
  const fetchImpl = async (url, options) => {
    received = { url, options };
    return {
      ok: true,
      json: async () => [{ id: 1, name: "Guitar" }],
    };
  };

  const rows = await requestProducts("https://example.test/products", fetchImpl, "public-key");

  assert.deepEqual(rows, [{ id: 1, name: "Guitar" }]);
  assert.deepEqual(received, {
    url: "https://example.test/products",
    options: { headers: { apikey: "public-key" } },
  });
});

test("requestProducts turns a failed response into a readable error", async () => {
  const fetchImpl = async () => ({ ok: false, status: 503 });

  await assert.rejects(
    requestProducts("https://example.test/products", fetchImpl, "public-key"),
    /Could not load products \(503\)/,
  );
});
