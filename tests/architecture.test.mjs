import test from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";

const read = (path) => readFile(new URL(path, import.meta.url), "utf8");

test("the View contains no fetch or React state", async () => {
  const view = await read("../js/Catalog.js");

  assert.doesNotMatch(view, /\bfetch\s*\(/);
  assert.doesNotMatch(view, /\buse(State|Reducer|Effect)\b/);
});

test("the View includes a branded fallback for failed external photos", async () => {
  const view = await read("../js/Catalog.js");

  assert.match(view, /className="artwork-fallback"/);
  assert.match(view, /onError=/);
  assert.match(view, /onLoad=/);
  assert.match(view, /alt=""/);
});

test("Babel View imports resolve from the document root", async () => {
  const view = await read("../js/Catalog.js");

  assert.match(view, /from "\.\/js\/CatalogModel\.js"/);
  assert.match(view, /from "\.\/js\/CatalogViewModel\.js"/);
});

test("the ViewModel contains no fetch or document access", async () => {
  const viewModel = await read("../js/CatalogViewModel.js");

  assert.doesNotMatch(viewModel, /\bfetch\s*\(/);
  assert.doesNotMatch(viewModel, /\bdocument\b/);
});

test("the Model contains data access but no JSX or React state", async () => {
  const model = await read("../js/CatalogModel.js");

  assert.match(model, /fetchImpl/);
  assert.doesNotMatch(model, /React\.|useState|<main|<section/);
});

test("index loads React, ReactDOM, Babel, and the external View", async () => {
  const html = await read("../index.html");

  assert.match(html, /react@18\.3\.1/);
  assert.match(html, /react-dom@18\.3\.1/);
  assert.match(html, /@babel\/standalone/);
  assert.match(html, /src="\.\/js\/Catalog\.js"/);
  assert.match(html, /type="text\/babel"/);
});

test("index defines an inline favicon so the main flow has no favicon 404", async () => {
  const html = await read("../index.html");
  assert.match(html, /<link rel="icon" href="data:image\/svg\+xml,/);
});

test("the real config file is ignored", async () => {
  const gitignore = await read("../.gitignore");
  assert.match(gitignore, /^config\.js$/m);
});
