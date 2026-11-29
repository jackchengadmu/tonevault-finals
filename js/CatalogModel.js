import {
  SUPABASE_PUBLISHABLE_KEY,
  SUPABASE_URL,
} from "../config.js";

const LIST_FIELDS = "id,sku,name,category,price,stock,image_url";

function cleanBaseUrl(baseUrl) {
  return baseUrl.replace(/\/$/, "");
}

function assertConfigured() {
  if (
    SUPABASE_URL.includes("YOUR-PROJECT-REF") ||
    SUPABASE_PUBLISHABLE_KEY.includes("REPLACE_ME")
  ) {
    throw new Error(
      "Add your Supabase URL and publishable key to config.js, then retry.",
    );
  }
}

export function buildListUrl(options = {}, baseUrl = SUPABASE_URL) {
  const { query = "", limit = null } = options;
  let url = `${cleanBaseUrl(baseUrl)}/rest/v1/products?select=${LIST_FIELDS}&order=name.asc`;
  const cleanedQuery = query.trim();

  if (cleanedQuery) {
    url += `&name=ilike.*${encodeURIComponent(cleanedQuery)}*`;
  }

  if (Number.isInteger(limit) && limit > 0) {
    url += `&limit=${limit}`;
  }

  return url;
}

export function buildDetailUrl(id, baseUrl = SUPABASE_URL) {
  return `${cleanBaseUrl(baseUrl)}/rest/v1/products?select=*&id=eq.${encodeURIComponent(String(id))}`;
}

export async function requestProducts(
  url,
  fetchImpl = globalThis.fetch,
  publishableKey = SUPABASE_PUBLISHABLE_KEY,
) {
  const response = await fetchImpl(url, {
    headers: { apikey: publishableKey },
  });

  if (!response.ok) {
    throw new Error(`Could not load products (${response.status})`);
  }

  return response.json();
}

export async function listProducts(options = {}) {
  assertConfigured();
  return requestProducts(buildListUrl(options));
}

export async function getProductById(id) {
  assertConfigured();
  const rows = await requestProducts(buildDetailUrl(id));
  return rows[0] ?? null;
}

export const CatalogModel = Object.freeze({
  listProducts,
  getProductById,
});
