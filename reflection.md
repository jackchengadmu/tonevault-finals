# Reflection

## 1. What does Row Level Security do that hiding the key does not?

The publishable key must be sent by the browser, so a visitor can always inspect it. Row Level Security enforces permissions inside PostgreSQL even after someone copies that key. In this project, anonymous users may select products, but they cannot list orders or order items.

## 2. Why does the computed field belong in the ViewModel?

The database stores the factual stock number. `availability` translates that number into “Sold out,” “Only 2 left,” or “In stock,” which is presentation-facing business logic. Keeping it in the ViewModel gives every View the same rule without duplicating it in JSX or storing data that can become inconsistent.

## 3. Why is `200` with an empty array correct for a search with no matches?

The server successfully understood and completed the query, but no rows satisfied the filter. Therefore the HTTP request succeeded and returned an empty collection. An error state is only appropriate when the request itself fails, such as a permission or connection problem.

## 4. Which state was hardest to build, and what did you learn?

The error-with-retry state was hardest because it needed more than a message. The failed request had to become visible state, and Retry had to call the same loading action again without reloading the page. I learned that recovery is part of the state design, not an extra button added afterward.

## 5. Name each architecture layer and file.

- Model — `js/CatalogModel.js`: builds Supabase REST URLs and performs the requests.
- ViewModel — `js/CatalogViewModel.js`: owns state, actions, and the derived availability field.
- View — `js/Catalog.js`: renders the route and one of the four screen states.

## 6. What is specifically worse than the group’s GC2 build?

This solo build is worse than the group GC2 build because it is only a catalog. It has no cart or checkout flow, so shoppers can inspect a guitar but cannot complete a purchase.
