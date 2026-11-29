# ToneVault Finals

ToneVault Finals is a three-screen React storefront for a curated collection of vintage and pre-owned guitars. It reads live product rows from a personal Supabase project and presents Philippine peso prices, stock, and reference photography.

## Screens

- **Home:** a one-line value proposition and three live featured products.
- **Browse:** the live catalog plus a name search sent to Supabase as a PostgREST `ilike` query parameter.
- **Detail:** one live row fetched by ID, including a readable not-found state for an unknown ID.

Every data-reading screen supports loading, empty/not-found, error with Retry, and ready states. The one computed product field is `availability`, created in `js/CatalogViewModel.js` from the database `stock` value.

## Architecture

- `js/CatalogModel.js` builds REST URLs and sends requests to Supabase.
- `js/CatalogViewModel.js` owns request state, search actions, retry actions, and the computed availability field.
- `js/Catalog.js` contains the React views and draws the current state.

The front end uses React, ReactDOM, and Babel from CDNs. It has no build step, npm dependencies, or `node_modules`.

## Run locally

1. Create a blank Supabase project under your own account.
2. Run `db/schema.sql` and then `db/seed.sql` in the Supabase SQL Editor.
3. Copy `config.example.js` to `config.js`.
4. Put the project URL and **publishable key** in `config.js`. Never use a secret or `service_role` key.
5. From this folder, run `python3 -m http.server 3000`.
6. Open `http://localhost:3000`.

Optional source checks require Node but no installation:

```bash
node --test tests/*.test.mjs
```

## Database

`products` contains eight ToneVault guitar listings, including low-stock and sold-out rows. `orders` and `order_items` are intentionally empty. RLS is enabled on all three tables. Anonymous users receive `SELECT` access only to `products`; the two order tables have no browser policy or grant.

## Known limitations

This stage is read-only: there is no cart, checkout, account, or order creation flow. Product photos are external reference images and are not inspection evidence for the fictional listings. The CDN scripts, fonts, images, and Supabase project require an internet connection. Free Supabase projects may need to be awakened before grading.
