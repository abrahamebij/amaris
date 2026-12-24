# Phase 3 — Channel3 fashion discovery

## Implemented in this hand-off

- Replaced the local sample catalogue on `/shop` with a Channel3-backed search experience.
- Added `POST /api/products/search`; the Channel3 API key is read only on the server.
- Search is restricted to Channel3's Fashion & Apparel category (`xoN`).
- Added query suggestions, category chips derived from returned data, min/max price filters, price sorting, pagination, loading, empty, retry and rate-limit states.
- Added a small Channel3 response adapter for product images, offers, retailer names and prices.
- Product cards show the lowest-priced returned offer and link to its retailer URL.
- Added `.env.example` with the server-only `CHANNEL3_API_KEY` variable.

## Required local setup

Add this to `.env.local`:

```env
CHANNEL3_API_KEY=your_channel3_api_key
```

Do not use a `NEXT_PUBLIC_` prefix. Restart the Next.js dev server after adding it.

## API behaviour

- Amaris calls Channel3 from a Next.js route handler, not directly from the browser.
- Search uses `POST https://api.trychannel3.com/v1/search` with `x-api-key` and `category_ids: ["xoN"]`.
- The API route validates input, forwards optional price bounds and page tokens, and translates provider errors into user-facing messages.
- Channel3's response fields are treated as optional where appropriate; missing image, price or retailer URL is shown as unavailable rather than fabricated.

## Not yet verified

- A real Channel3 key has not been supplied in this hand-off, so live API responses, plan quota and retailer links have not been tested.
- The product detail page, fit verdict, saved items and Clothsy try-on still use the previous local product model. Connecting Channel3 product detail/variants to those features is the next integration step, not silently simulated here.
- Search results currently link to the retailer. Amaris checkout is not enabled for these third-party offers.
- Channel3 documents 1,000 free fashion searches per month; confirm the quota and account terms in the Channel3 dashboard before relying on it.

## Test checklist

1. Add `CHANNEL3_API_KEY` to `.env.local` and restart the dev server.
2. Search for `black hoodie` and confirm the response contains products.
3. Try a search with a minimum and maximum price.
4. Check category chips and both price sort orders.
5. Load another page when `next_page_token` is returned.
6. Open a retailer link and confirm it points to the expected merchant offer.
7. Test missing-key, empty-results, network-error and 429 states.
