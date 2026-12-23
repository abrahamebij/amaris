# Amaris: Status

**Current phase:** 4 (Fit verdict). Code written; calculations tested, app not yet built.

## Phases
| Phase | State |
|---|---|
| 0. Setup | In progress |
| 1. Foundation | Done, tested |
| 2. Accounts and measurements | Done, tested |
| 3. Store | Done, tested |
| 4. Fit verdict | Awaiting test |
| 5. Try-on | Not started |
| 6. Cart and polish | Not started |
| 7. Submission | Not started |

## Built
- Landing page with hero, categories and featured products
- Shop page with category filters and search
- Eight hardcoded products with images, descriptions and prices
- Product detail pages with size charts and stock per size
- Fit verdict: best size, tight or loose areas and stock, using category ease allowances
- Buy and Try on actions are visible but disabled until their planned phases
- Google sign-in and sign-out
- Mandatory post-login onboarding: name, reusable reference picture and measurements
- Reference picture upload through a server-side ImgBB integration
- Firestore profile persistence and measurement editing
- Navbar-level account-checking indicator; no full-screen preparing-account loading screen

## Known limits
- Product catalogue and stock are hardcoded sample data
- Ease allowances in `lib/fit.ts` are estimates and need real-world checking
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
6. Phase 4: fit verdict on product pages
