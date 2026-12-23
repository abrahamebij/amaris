# Amaris: Build Phases

## Standing rules
- Every written file stays under 300 lines (the generated lockfile is exempt).
- Semantic class names only. No inline styles or arbitrary classes.
- shadcn-style components.
- Light grey and charcoal black. Status colours only when needed.
- The Clothsy key never reaches the browser.
- All md files live in `docs/`. `status.md` is updated with every code change.

## Phase 0: Setup
**Goal:** every account and asset the build depends on exists.

**Tasks**
- Request the Clothsy API key and sign up for the free credits
- Generate the logo, save as `public/logo/logo.png`
- Create the GitHub repo `abrahamebij/amaris`
- Create the Firebase project (Google sign-in, Firestore, web app config)
- Connect the repo to Vercel and add the environment variables
- Delete the starter SVGs and `app/favicon.ico`

**Expected output:** a public Vercel URL that builds from GitHub.

**Done when:** the URL opens on your phone.

## Phase 1: Foundation
**Goal:** the visual system and page shell.

**Tasks**
- Color and radius tokens, base styles
- Button, Input, Card and Badge components
- Header, footer, root layout
- Temporary home page with a hero and three steps

**Files:** `app/layout.tsx`, `app/page.tsx`, `app/globals.css`, `components/ui/`, `components/layout/`, `lib/utils.ts`

**Expected output:** a light grey page with the Amaris logo, a charcoal hero button and three step cards.

**Done when:** the Vercel build passes and nothing scrolls sideways on your phone.

## Phase 2: Accounts and measurements
**Goal:** each user has a saved measurement profile.

**Tasks**
- Firebase client setup
- Google sign-in and sign-out in the header
- Mandatory post-login onboarding: name, reusable reference picture, chest, waist, hips, shoulder, sleeve, inseam
- Upload reference picture through a server-side ImgBB route and save its URL in the user profile
- Inches and cm toggle, stored in one unit
- Input validation and an edit profile page
- Firestore rules so users only access their own data

**Expected output:** a new user signs in and must complete a non-dismissible registration window with their name, reference picture and measurements before using the app. Existing users with complete profiles go straight to the app.

**Done when:** values survive sign-out, and another account cannot read them.

## Phase 3: Store
**Goal:** a browsable catalogue.

**Tasks**
- Product data type and 8 to 12 hardcoded products
- Size chart and stock per size for each product
- Landing page from the hero and categories wireframes
- Product list and product page from their wireframes

**Expected output:** home, shop and product pages with images, prices, sizes and Buy and Try on buttons.

**Done when:** every product opens and displays correctly on your phone.

**Implementation:** eight sample products, shop search and category filters, individual product pages, garment size charts and stock. Buy and Try on are visible but remain disabled until Phases 6 and 5 respectively.

## Phase 4: Fit verdict
**Goal:** the feature that makes Amaris different.

**Tasks**
- Define ease allowance per garment category
- Compare measurements with each size
- Return best size, per-area result (tight, good, loose) and stock
- Handle missing measurements

**Expected output:** a message such as "M is tight at the chest by 2 in. L fits and is in stock."

**Done when:** test cases for too small, fitting, too large and out of stock all give the right verdict.

## Phase 5: Try-on
**Goal:** the user sees the garment on their own photo.

**Tasks**
- Server routes for upload, create and status
- Verify the signed-in user before spending credits
- Photo consent and adult confirmation
- Client-side image compression (Clothsy limit is 4 MB)
- Loading, failure and retry states
- AI-generated label and reuse of finished results

**Expected output:** pick a photo, wait, and see yourself in the garment.

**Done when:** it works on the live link and a signed-out request is rejected.

## Phase 6: Cart and polish
**Goal:** a complete journey with no dead ends.

**Tasks**
- Persistent cart with Zustand
- Cart item quantity and removal controls with stock validation
- Warning before adding a size the fit checker considers unsuitable
- Mock checkout mutation with React Query
- Empty, loading, error and confirmation states
- Accessibility and mobile pass

**Expected output:** add a product and size, review the cart, and complete a mock order without confusion.

**Done when:** a first-time tester finishes the flow without help, cart contents persist after refresh, and stock limits are enforced.

## Phase 7: Submission
**Goal:** a complete Devpost entry.

**Tasks**
- README with setup instructions, and a licence
- Screenshots
- Demo video, 1 to 3 minutes, showing the app on a phone and explaining the API use
- Description, track (Try-On Commerce) and testing link

**Expected output:** a public repo, video and submitted entry.

**Done when:** Devpost shows the project as submitted.

## Out of scope
Real payments, live store APIs, ratings and reviews.