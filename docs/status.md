# Amaris: Status

**Current phase:** UI refinement and end-to-end verification before payment integration. Channel3 search, product pages, try-on gallery and demo purchase are implemented; live testing remains pending.

## Phases

| Phase | State |
|---|---|
| 0. Setup | Done |
| 1. Foundation | Done |
| 2. Accounts and measurements | Done |
| 3. Channel3 search and discovery | Implemented; live API testing pending |
| 4. Fit verdict | Existing implementation; Channel3 product integration pending |
| 5. Try-on | Connected to Channel3 products; testing pending |
| 6. Product details, saved items and purchase routing | Product details, demo purchase and Firestore try-on gallery implemented; UI refinements in progress |
| 7. Test payment integration | Not started; demo checkout only |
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
- Persistent per-user try-on gallery in Firestore, with product IDs and image URLs
- Gallery downloads and product-detail return links
- Reference-image upload on selection through ImgBB

## Awaiting test

- Stock badge on the product image
- Consent checkbox on one line with a charcoal tick
- AI info tooltip on the try-on result
- Shorter product page text

## Known limits

- Channel3 live search has not been tested without a configured API key
- Saved products are not connected to Channel3 products
- Size estimates use one general chart, not brand or garment measurements
- Purchases are simulated; nothing is sent to the retailer
- Retailer images that are not JPEG or PNG may be rejected by try-on
- Retailer image use and demo checkout still need checking against Channel3 terms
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

## Channel3 product pages

- Product pages inside Amaris with images, price, sizes when supplied and retailer link
- Buy now and Add to cart through the demo checkout
- Try-on using the retailer image
- Search and filters kept when returning to results

## Latest fixes

- Fixed the blocking route error on `/shop`
- Product cards are fully clickable, with full-bleed images and hover zoom
- Estimated size guide on Channel3 product pages
- Try-on converts retailer images to JPEG with `sharp`

## UI polish

- New shop search hero with clothing-only suggestions and typewriter placeholder
- Animated dot loader for try-on and skeleton for product pages
- Profile page edits name, reference photo and measurements

## Product page and landing revamp

- Channel3 product pages now show availability on the image, auto-select the estimated size and list stock in the size guide
- Landing page rebuilt around search; old category and sample product sections removed
- Search text with "under $N" sets the price filter
- Centered footer


## Latest UI refinement (2026-12-24)

- Removed “How it works” from the navbar and added Home as the first navigation item.
- Gallery cards now stack Download and See more actions on mobile.
- Gallery downloads show a disabled “Downloading” state with a spinner while active.
- Added per-image gallery deletion; Firestore rules must allow owners to delete documents in `users/{uid}/tryonGallery/{itemId}`.
- Added a small global hover brightness change and colour transitions for buttons and button links.
- Added subtle hover colours and colour transitions to shared buttons and shop suggestion chips.
- Shop hero heading is smaller on narrow screens to avoid colliding with the search field; search controls can wrap cleanly.
- Shop suggestions use a two-column grid on mobile, limiting the four suggestions to two rows.

**Testing status:** Patch generated against the latest supplied project archive. Runtime/build and deployed Firestore-rule checks have not been run.


## Try-on loader refinement

- Removed the bouncing-ball wrapper and circular mask from the try-on loader.
- Expanded the charcoal dot animation across the full-width rectangular loader on a white background.
- Increased dot density to a 2.8px grid and layered two faster counter-moving spiral arms with ripples.
- Kept the existing reduced-motion handling and loading label.

**Testing status:** Patch generated against the latest supplied project archive; application and whitespace checks completed. Browser rendering and production build remain to be tested.
