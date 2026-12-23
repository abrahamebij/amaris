# Amaris: Build Phases

## Product direction

Amaris is an AI-assisted fashion discovery platform. Its primary experience is a prominent natural-language search bar that helps users discover clothing, shoes, bags and accessories from multiple retailers through Channel3.

Users describe what they want, receive products from different merchants, refine results with filters, and open a consistent Amaris product-details experience. Existing account, measurement-profile and virtual try-on capabilities remain part of the product. Sizing is an estimate based on saved body measurements and a general size-mapping helper; Amaris must not imply that generic S/M/L labels are exact garment measurements.

## Standing rules

- Keep Channel3, Clothsy, Firebase Admin and payment secret keys on the server. Never expose private keys in browser code or commit them to Git.
- Use Channel3 for product discovery and product data. Clothsy is only the virtual try-on provider.
- Keep provider-specific API code behind server-side service/adaptor modules and map responses into stable Amaris data types.
- Treat Channel3 descriptions, prices, sizes, images, availability and merchant links as provider data. Do not invent missing fields.
- Respect Channel3's current API limits, attribution rules, image usage rights, merchant terms and affiliate requirements.
- Call Channel3's search API through a Next.js route. Search is a normal request/response operation; it does not require a webhook. Use webhooks only for supported event notifications that Amaris actually needs.
- Use React Query for remote catalogue fetching and caching where appropriate. Use Zustand for client-side cart state only if a cart is retained for eligible purchases.
- Keep Firebase Authentication and Firestore rules. Users must only access their own private profile, saved items and orders.
- Keep the existing server-side ImgBB upload flow for user reference pictures. Do not expose the ImgBB API key in the browser.
- Use test/sandbox payment credentials. Integrate either Stripe or Paystack first, not both. Never collect or store raw card details in Amaris.
- Do not assume every Channel3 listing can be purchased through Amaris. If the product is meant to be purchased from its retailer, use the valid retailer/affiliate URL. Only use Amaris checkout where the merchant and product source explicitly authorise it.
- Keep documentation under `docs/`. Update `docs/status.md` whenever implementation status or scope changes.
- Preserve the existing design system and shared stylesheet. Avoid reintroducing removed CSS files or unnecessary dependencies.
- Do not install packages without checking whether they are already present; the developer installs packages manually.

---

## Phase 1: Foundation and project setup

**Goal:** retain the existing Amaris foundation and prepare it for the fashion-discovery direction.

**Existing implementation to preserve**
- Next.js application structure, root layout and shared styles.
- Amaris visual identity, responsive header/navigation and footer.
- Shared design tokens, buttons, inputs, cards, badges and utility functions.
- Existing landing-page structure and visual assets.
- GitHub repository and Vercel deployment workflow.

**Tasks**
- Verify Firebase project configuration and Vercel environment-variable setup.
- Confirm access to Firebase, ImgBB, Channel3, Clothsy and one payment provider's test account.
- Add required environment-variable names to `.env.example`; never add secret values.
- Keep all third-party secret credentials server-side.
- Remove starter assets and unused code only where confirmed safe.
- Update landing-page messaging to describe multi-retailer fashion discovery rather than a conventional single-store catalogue.
- Keep the interface mobile-first and check for horizontal overflow.

**Expected output:** the existing Amaris application shell, updated product positioning and secure environment configuration.

**Done when:** the app runs locally and on Vercel, the landing page communicates the new direction, and no secret is exposed to client-side code.

## Phase 2: Accounts and measurement profiles

**Goal:** each user can maintain a reusable profile for estimated sizing and virtual try-on.

**Existing implementation to preserve**
- Firebase Authentication with Google sign-in and sign-out.
- Mandatory post-login onboarding for new users.
- Name and body-measurement profile stored in Firestore.
- Inches/cm unit support and measurement editing.
- Reference-picture upload through the server-side ImgBB integration.
- Firebase ID-token verification on the reference-image upload route.
- Firestore rules restricting profile access to the owning user.

**Tasks**
- Preserve existing onboarding and profile flows; do not rebuild them without a demonstrated need.
- Confirm the profile stores the measurements used by the estimator, including chest, waist, hips, shoulder, sleeve and inseam where collected.
- Keep one canonical measurement unit in storage and convert for display when needed.
- Validate positive, plausible measurement values and handle incomplete profiles.
- Keep the reference image URL in the user's Firestore profile; do not store image bytes in Firestore.
- Ensure users can update their profile and replace their reference picture.
- Confirm signed-out users cannot access private profile data or protected try-on routes.

**Expected output:** an authenticated user profile containing reusable measurements and a reference picture.

**Done when:** a new user can complete onboarding, a returning user can edit their profile, values persist after sign-out/sign-in, and one account cannot read another account's profile.

## Phase 3: Channel3-powered fashion search and discovery

**Goal:** replace the hardcoded store catalogue as the primary discovery experience with multi-retailer product search powered by Channel3.

**Core experience**
- Make the search bar the main focus of the home/discovery experience.
- Use an animated placeholder that cycles through example searches such as “Oversized black hoodie”, “White sneakers under $100”, “Minimalist summer outfits”, “Brown leather shoulder bag” and “Wide-leg trousers for work”.
- The placeholder is illustrative only and must not overwrite text the user has started typing.
- Submit the query to an Amaris Next.js API route, which securely calls Channel3.
- Display products from multiple retailers in a consistent results grid.
- Let users refine results without rewriting the original query.

**Tasks**
- Review current Channel3 documentation, account access, free-tier quota, supported search parameters, response schema and rate limits before implementation.
- Create a server-side Channel3 service module and a Next.js search route. Keep the API key on the server.
- Validate and sanitise search queries and filter parameters.
- Map Channel3 responses into a stable Amaris product type. Preserve, when supplied: provider product ID, title, description, images, brand, merchant, category, price, currency, sizes, colours, variants, availability, stock and retailer/affiliate URL.
- Do not fabricate fields Channel3 does not return. Represent unavailable values clearly.
- Add React Query fetching, caching and pagination/load-more behaviour as supported by the API.
- Add loading, empty-results, error, retry and rate-limit states.
- Add filters only for fields actually available, such as category, brand, merchant, price range, colour, size and availability.
- Add sorting only where supported or where it can be correctly applied to the returned result set. Do not imply that sorting one partial page sorts the entire catalogue.
- Debounce live suggestions if suggestions are implemented; submit full searches deliberately.
- Preserve the user's query and selected filters when opening a product and returning to results.
- Keep development fixture data as a clearly identified local-development fallback. Never silently present fixtures as live products.
- Cache results responsibly and respect Channel3's caching rules and usage quota.
- Add merchant attribution and retailer links wherever required by Channel3's terms.

**Expected output:** a responsive fashion-discovery page with an animated search field, live multi-retailer results, filters and reliable loading/error states.

**Done when:** a real search reaches Channel3 through the server-side route, returns real products from multiple merchants where available, filters work against returned data, and API errors or quota limits do not break the app.

## Phase 4: Estimated sizing and fit guidance

**Goal:** give users useful general size estimates without pretending generic size labels are exact garment measurements.

**Sizing approach:** Amaris uses a general size-estimation helper based on saved body measurements. It does not require every retailer to provide exact garment measurements. Since brands and cuts vary, results must be labelled as estimates, never guaranteed fits.

**Tasks**
- Create a focused helper module, for example `lib/size-estimator.ts`.
- Define transparent size-mapping ranges for supported categories and size systems.
- Support XS, S, M, L, XL and XXL, plus retailer-specific labels when a reliable mapping exists.
- Estimate sizes separately where necessary for tops, bottoms, dresses and other supported categories. Do not assume one body measurement determines every category.
- Use saved measurements and handle missing or incomplete profiles gracefully.
- Support slim, regular and relaxed/oversized preferences only where the mapping can reasonably account for them.
- Map the estimated Amaris size to sizes actually offered by a Channel3 product. Never claim a size is available if the provider does not list it.
- If retailer size labels cannot be mapped confidently, show the retailer's available sizes and explain that Amaris cannot estimate that item reliably.
- Display a confidence/guidance label and explain that sizing varies by brand, cut and garment.
- Never invent garment-specific chest, waist or hip measurements from generic S/M/L labels.

**Expected output:** a user sees an estimated size and practical fit guidance on supported product pages.

**Done when:** tests cover different body measurements, categories, fit preferences, missing measurements, unfamiliar retailer size labels and unavailable sizes; the UI clearly labels estimates as estimates.

## Phase 5: Clothsy virtual try-on

**Goal:** let a user preview an eligible discovered garment using their saved reference picture.

**Existing implementation to preserve**
- Clothsy integration and server-side upload/create/status routes where already implemented.
- Authentication checks before spending try-on credits.
- Consent and adult-confirmation flow.
- Client-side image compression to meet the provider's image-size limit.
- Loading, failure and retry states.
- Reuse of completed try-on results where supported.

**Tasks**
- Keep Clothsy credentials server-side.
- Connect try-on to the selected Channel3 product image and relevant product metadata.
- Check whether the selected product image is suitable for Clothsy before starting a request. Handle unsupported, inaccessible or unsuitable images clearly.
- Do not send retailer images to Clothsy if Channel3's or the retailer's terms prohibit that use.
- Verify the signed-in user and consent before starting a credit-consuming request.
- Prevent accidental repeated submissions and provide safe retry behaviour.
- Show which product was used for the try-on result.
- Label the generated result as an AI preview, not a guarantee of actual appearance, colour or fit.
- Ensure signed-out requests are rejected and users cannot access another user's private try-on results.

**Expected output:** a user can open an eligible Channel3 product, choose Try On and see an AI preview using their saved reference picture.

**Done when:** the selected product image is the one sent to Clothsy, consent/authentication checks work, failures are recoverable, and completed results can be revisited where supported.

## Phase 6: Product details, saved items and purchase routing

**Goal:** provide a consistent Amaris product-details experience for products discovered across different retailers.

**Existing implementation to preserve and adapt**
- Existing product-details layout and responsive presentation.
- Product image gallery, description, price and size-selection areas where the source provides those fields.
- Fit guidance and Try On entry points.
- Existing navigation and account experience.

**Tasks**
- Adapt the product page to load the selected Channel3 product using its provider ID or data already returned by search.
- Keep the layout consistent across merchants while showing the actual merchant/brand and source.
- Display price and currency exactly as supplied, with a clear indication that retailer prices and availability can change.
- Show variants, sizes and colours only when supplied by the provider.
- Handle missing descriptions, images, sizes, prices and unavailable products without broken UI.
- Add saved products backed by Firestore and scoped to the authenticated user. Store the provider product ID and only the minimum snapshot data needed to render a saved item; refresh live price/availability when opened.
- Provide a clear purchase action. If the product is purchased from its retailer, open the valid retailer/affiliate URL.
- Do not create an Amaris checkout for a third-party listing unless Channel3 and the merchant explicitly support and authorise that transaction model.
- Keep product pages connected to estimated sizing and Clothsy try-on where eligible.
- If a cart remains in the interface, include only products legitimately purchasable through an Amaris-managed checkout. Do not imply retailer-redirect products have been added to an Amaris order.

**Expected output:** a consistent product-details page, saved products and a correct retailer purchase route for each listing.

**Done when:** products opened from live search display correct merchant/provider data, saved items persist for the signed-in user, and every purchase action leads to an authorised destination.

## Phase 7: Payment test integration with Stripe or Paystack

**Goal:** complete and verify one sandbox payment flow without charging real cards.

**Important commerce requirement:** Channel3 product discovery does not automatically make Amaris the seller or merchant of record. Before enabling Amaris checkout, confirm that the product source and merchant permit Amaris to collect payment and fulfil the order. If purchases must happen on retailer websites, keep the retailer redirect and do not charge the user through Amaris for that item.

**Provider choice**
- Integrate either Stripe test mode or Paystack test mode first.
- Do not integrate both for the initial implementation.
- Keep provider-specific code behind a small payment service boundary so a second provider can be added later if needed.

**Tasks**
- Confirm the permitted purchase model and identify which products, if any, can be checked out through Amaris.
- Configure server-only test credentials and callback/webhook URLs.
- Create payment sessions or transactions on the server. Never trust an amount, currency, product price or order total submitted by the browser.
- Re-fetch or revalidate eligible product prices and availability before creating a payment.
- Create a pending Firestore order with a stable order ID before or as part of payment initiation.
- Redirect to the provider's hosted checkout or approved payment interface. Do not collect or store raw card details in Amaris.
- Verify payment server-side using Stripe-signed webhooks or Paystack transaction verification and the appropriate signature checks.
- Make webhook/verification handling idempotent so repeated events cannot create duplicate paid orders.
- Store order and payment status in Firestore, scoped to the authenticated user. Support pending, paid, failed and cancelled states.
- Validate amount, currency, reference and order identity before marking an order paid.
- Add success, pending, cancelled and failure screens with safe retry behaviour.
- Use provider test cards/test payment methods only and clearly label the flow as a sandbox transaction.
- Test successful, failed, abandoned, cancelled, duplicate-event and invalid-signature scenarios.
- If Amaris only redirects to retailers for the initial release, document that Stripe/Paystack checkout does not apply to those retailer transactions. Do not simulate a retailer order with an unrelated Amaris payment.

**Expected output:** one working, server-verified Stripe or Paystack test payment flow for an explicitly eligible Amaris-managed purchase, with Firestore order records.

**Done when:** a sandbox payment can be completed and verified server-side, failed/cancelled payments are handled correctly, duplicate notifications do not duplicate orders, and no live payment is possible.

## Phase 8: End-to-end integration and release verification

**Goal:** verify that the new discovery experience and retained Amaris features work together.

**Tasks**
- Test the complete discovery journey: landing page → animated search → Channel3 results → filters → product details.
- Test product variants, missing fields, price changes, unavailable products and broken retailer links.
- Test saved products across refresh, sign-out and sign-in.
- Test estimated sizing with complete and incomplete profiles.
- Test Clothsy try-on with eligible/ineligible product images, consent, signed-out requests, failures and retries.
- Test purchase routing for retailer-redirect products and Amaris-checkout-eligible products.
- Test the chosen Stripe or Paystack sandbox flow end to end.
- Run lint, type checks and a production build; resolve errors before marking the phase complete.
- Test the production deployment on mobile and desktop.
- Review Firebase rules, API authentication, server-side validation, secret handling, rate limits, image rights, attribution, privacy copy and provider terms.
- Update `docs/status.md` with Channel3 plan/access, payment provider, completed tests, remaining limitations and known risks. Never include secret values.
- Update the README with setup instructions, environment-variable names, architecture and test-mode instructions.

**Expected output:** a stable Amaris build with Channel3 fashion discovery, estimated sizing, Clothsy try-on and one verified sandbox payment flow where the commerce model permits it.

**Done when:** the end-to-end checklist passes, the production build succeeds, no secrets are exposed, and README/status documentation accurately reflects implementation and limitations.

## Out of scope for this integration

- Enabling live payments or charging real cards.
- Assuming Amaris can buy, resell or fulfil every product returned by Channel3.
- Building a merchant inventory, shipping, returns or fulfilment platform.
- Treating generic S/M/L labels as exact garment measurements.
- Integrating Stripe and Paystack simultaneously for the first release.
- Adding ratings, reviews or social features unless supported by the selected data source and deliberately prioritised.
