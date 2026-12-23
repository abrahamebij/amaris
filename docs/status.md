# Amaris: Status

**Current phase:** 3 (Store). Phase 3 implementation is in place; build and device testing are still required.

## Phases
| Phase | State |
|---|---|
| 0. Setup | In progress |
| 1. Foundation | Awaiting test |
| 2. Accounts and measurements | Implemented; awaiting end-to-end test |
| 3. Store | Implemented; awaiting build and phone test |
| 4. Fit verdict | Not started |
| 5. Try-on | Not started |
| 6. Cart and polish | Not started |
| 7. Submission | Not started |

## Built
- Landing page with hero, categories and featured products
- Shop page with category filters and search
- Eight hardcoded products with images, descriptions and prices
- Product detail pages with size charts and stock per size
- Buy and Try on actions are visible but disabled until their planned phases
- Google sign-in and sign-out
- Mandatory post-login onboarding: name, reusable reference picture and measurements
- Reference picture upload through a server-side ImgBB integration
- Firestore profile persistence and measurement editing
- Navbar-level account-checking indicator; no full-screen preparing-account loading screen

## Setup still required
- Add Firebase web app values to `.env.local`
- Add `IMGBB_API_KEY` to `.env.local` without a `NEXT_PUBLIC_` prefix
- Keep Firestore enabled and publish the existing Firestore rules
- Test a new account, returning account, image upload and measurement edits
- Run the production build and test the home, shop and product pages on a phone

## Known limits
- Product catalogue and stock are hardcoded sample data
- Product size-chart values are sample garment measurements in centimetres
- Try-on and checkout are intentionally not active until Phases 5 and 6
- Reference image upload accepts JPG, PNG and WebP files up to 8 MB
- ImgBB hosts the reference image; Firestore stores its returned URL

## Change log
1. Phase 1 shell and landing page
2. Phase 2 authentication, mandatory onboarding and measurement profiles
3. Replaced Firebase Storage reference-image uploads with server-side ImgBB uploads
4. Removed the full-screen account-preparation loading state and moved status to the navbar
5. Phase 3: product catalogue, shop filters, product details, size charts and stock