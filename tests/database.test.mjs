import test from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";

const read = (path) => readFile(new URL(path, import.meta.url), "utf8");

test("schema creates all three required tables", async () => {
  const schema = await read("../db/schema.sql");

  for (const table of ["products", "orders", "order_items"]) {
    assert.match(schema, new RegExp(`create table ${table}\\s*\\(`, "i"));
  }
});

test("schema enables RLS on all tables and exposes only product reads", async () => {
  const schema = await read("../db/schema.sql");

  for (const table of ["products", "orders", "order_items"]) {
    assert.match(
      schema,
      new RegExp(`alter table ${table}\\s+enable row level security`, "i"),
    );
  }

  assert.match(schema, /on products for select to anon using \(true\)/i);
  assert.match(schema, /grant select on table products to anon/i);
  assert.match(schema, /revoke all on table orders, order_items from anon, authenticated/i);
  assert.doesNotMatch(schema, /on (orders|order_items) for select/i);
});

test("seed contains eight ToneVault products including sold-out and low-stock rows", async () => {
  const seed = await read("../db/seed.sql");
  const rowMatches = seed.match(/^\s*\('TV-/gm) ?? [];

  assert.equal(rowMatches.length, 8);
  assert.match(seed, /,\s*0,\s*'https?:\/\//);
  assert.match(seed, /,\s*[12],\s*'https?:\/\//);
  assert.match(seed, /Fender Stratocaster/);
  assert.match(seed, /Gibson Les Paul Standard/);
});
