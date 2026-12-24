# Amaris: Status

**Current phase:** Phase 3 Channel3 discovery implementation prepared; live API testing is pending a Channel3 key.

## Phases

| Phase | State |
|---|---|
| 0. Setup | Done |
| 1. Foundation | Done |
| 2. Accounts and measurements | Done |
| 3. Channel3 search and discovery | Implemented; live API testing pending |
| 4. Fit verdict | Existing implementation; Channel3 product integration pending |
| 5. Try-on | Existing implementation; Channel3 product integration pending |
| 6. Product details, saved items and purchase routing | Not started for Channel3 products |
| 7. Test payment integration | Not started |
| 8. End-to-end verification | Not started |

## Built

- Landing page with hero, categories and featured products
- Channel3-powered multi-retailer fashion search on `/shop`
- Search suggestions, price filters, category filters, price sorting and pagination
- Legacy sample products remain in the codebase for the existing product detail/fit/try-on flows
- Google sign-in and sign-out
- Onboarding with name, reference picture and measurements
- Reference picture upload through ImgBB, converted to JPEG
- Profile saved in Firestore, with measurement editing
- Fit verdict with best size and tight or loose areas
- Virtual try-on with Clothsy, with consent and saved results

## Awaiting test

- Stock badge on the product image
- Consent checkbox on one line with a charcoal tick
- AI info tooltip on the try-on result
- Shorter product page text

## Known limits

- Channel3 live search has not been tested without a configured API key
- Channel3 product detail, variants, sizing, saved products and Clothsy integration are not connected yet
- Fit allowances are estimates, to be refined later
- Try-on cooldown is per server instance, so it is not a hard spending cap
- Checkout is a mock flow only; no real payments, fulfilment or inventory backend
- Clothing photos show brand labels; replace them before recording the demo

## Change log

1. Phase 1 shell and landing page
2. Phase 2 authentication, onboarding and measurement profiles
3. Reference picture uploads moved to ImgBB
4. Account status moved to the navbar
5. Legacy sample catalogue, shop filters, product pages and stock
6. Phase 4 fit verdict
7. Phase 5 virtual try-on
8. UI fixes: stock badge, inline consent checkbox, AI info tooltip, less text
9. Phase 3 Channel3 fashion search route, response adapter, filters, sorting and pagination


## Legacy cart implementation (2026-12-23)

- Added a persistent Zustand cart using browser local storage.
- Added cart navigation with an item count.
- Added size-aware add-to-cart and a warning when the selected size is not recommended by the fit verdict.
- Added cart quantity editing, item removal, stock checks and subtotal calculation.
- Added a React Query mock-order mutation and confirmation state.
- Added responsive cart and checkout layouts.
- Real payments and order persistence remain out of scope.

**Testing status:** Not yet tested in the user's local environment.
