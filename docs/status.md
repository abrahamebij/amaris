# Amaris: Status

**Current phase:** Phase 6 implementation prepared. Phases 0–5 are marked done; Phase 6 awaits local integration and testing.

## Phases

| Phase | State |
|---|---|
| 0. Setup | Done |
| 1. Foundation | Done |
| 2. Accounts and measurements | Done |
| 3. Store | Done |
| 4. Fit verdict | Done |
| 5. Try-on | Done |
| 6. Cart and polish | Implemented; testing pending |
| 7. Submission | Not started |

## Built

- Landing page with hero, categories and featured products
- Shop page with category filters and search
- Eight hardcoded products with size charts and stock per size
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

- Catalogue, stock and size charts are sample data
- Fit allowances are estimates, to be refined later
- Try-on cooldown is per server instance, so it is not a hard spending cap
- Checkout is a mock flow only; no real payments, fulfilment or inventory backend
- Clothing photos show brand labels; replace them before recording the demo

## Change log

1. Phase 1 shell and landing page
2. Phase 2 authentication, onboarding and measurement profiles
3. Reference picture uploads moved to ImgBB
4. Account status moved to the navbar
5. Phase 3 catalogue, shop filters, product pages, size charts and stock
6. Phase 4 fit verdict
7. Phase 5 virtual try-on
8. UI fixes: stock badge, inline consent checkbox, AI info tooltip, less text


## Phase 6 implementation (2026-12-23)

- Added a persistent Zustand cart using browser local storage.
- Added cart navigation with an item count.
- Added size-aware add-to-cart and a warning when the selected size is not recommended by the fit verdict.
- Added cart quantity editing, item removal, stock checks and subtotal calculation.
- Added a React Query mock-order mutation and confirmation state.
- Added responsive cart and checkout layouts.
- Real payments and order persistence remain out of scope.

**Testing status:** Not yet tested in the user's local environment.
