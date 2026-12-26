<p align="center"><img src="public/logo/logo.png" alt="Amaris logo" width="96" /></p>

<h1 align="center">Amaris</h1>

<p align="center"><strong>Search every store. See it on you.</strong></p>

<p align="center">
  <a href="https://amarisstore.vercel.app/">Live demo</a> ·
  Try-on commerce across many retailers
</p>

Amaris is a shopping layer for online fashion: search across stores, try a piece on your own photo, estimate your size, ask a friend, then buy from the retailer.

## The problem

Online shoppers jump between stores and still can’t tell how a piece will look on them. That doubt costs sales and drives returns.

## Who it’s for

- **Shoppers** who buy from several brands and want to see a piece on themselves first.
- **Fashion retailers**, later, who want try-on without building it.

## The solution

Amaris puts discovery and try-on in one place. Describe what you want, open a product from any of many retailers, see it on your own photo, get a size estimate and ask a friend before you buy.

## Features

- **One search across retailers**, with filters and price sorting.
- **AI try-on** of catalogue products using your reference photo.
- **Before/after slider** to compare the result with your original photo.
- **Fitting room** to swipe through saved looks without spending more try-ons.
- **“Which one?” links**, so friends can vote between two looks.
- **Measurement guides**: an illustration beside each field shows where to measure.
- **Size estimates** from saved measurements. They are estimates, not a fit guarantee.
- **Gallery** with download and delete.
- **Buy at the retailer**, straight from the product page.
- **“Would you wear this?”** feedback on each result.
- **For retailers** page with pilot sign-up.
- **Anonymous funnel counts** for try-ons, shares and store clicks.

## Screenshots

| Discover | Try on |
| :---: | :---: |
| ![Product search](public/screenshots/1.png) | ![Virtual try-on](public/screenshots/2.png) |
| **Fitting room** | **Which one?** |
| ![Fitting room](public/screenshots/3.png) | ![Friend vote](public/screenshots/4.png) |

## Business model

These are planned. Amaris has no revenue to report yet.

| Stream | How it works |
| --- | --- |
| Affiliate commission | Product links come from Channel3, which supports commissions on merchant sales |
| Retailer widget | Monthly and usage fees for try-on on a store’s product pages |
| Shopper packs | A few free try-ons, then paid credits |

## Competition

Try-on already exists. Our bet is on joining it to cross-store shopping and a second opinion.

| Alternative | What it does well | Where Amaris differs |
| --- | --- | --- |
| Google’s virtual try-on | Huge product reach inside Google’s shopping surfaces | Adds a saved fitting room, friend voting and size estimates in one flow |
| Retailer try-on, such as Zara’s | Tied closely to the store’s own catalogue | Searches across many retailers |
| Standalone try-on apps | Quick try-ons from a photo or screenshot | Starts from searchable products with links to buy |
| Size charts and fit quizzes | Cheap and familiar | Pairs a size estimate with a visual preview |

**Risks we’re watching:** large platforms can copy features, try-on has a cost per image, and shoppers need to trust us with their photos.

## Next 90 days

These are targets, not results.

| When | Focus | What we’ll do | Measure |
| --- | --- | --- | --- |
| Days 1–30 | Learn from shoppers | Test with 50 people and fix where they get stuck | Try-ons per user, shares per look |
| Days 31–60 | Prove revenue | Confirm affiliate tracking and follow outbound clicks | Click-through rate, first commission |
| Days 61–90 | Test retailer demand | Offer a widget pilot to 3 stores | Pilots agreed, conversion with and without try-on |

## Architecture

| Layer | Responsibility |
| --- | --- |
| `app/`, `components/` | Next.js App Router pages and feature UI |
| `app/api/` | Server routes for search, photo upload, try-on and download |
| `lib/server/` | Provider clients, secrets and user verification |
| Firebase | Google sign-in; profiles, gallery and votes in Firestore |
| ImgBB | Reference photos and try-on results |

## Clothsy AI integration

All Clothsy calls run on the server, so the API key never reaches the browser.

```mermaid
flowchart LR
  A[Signed-in shopper] --> B[Amaris API]
  B --> C[Convert garment to JPEG]
  C --> D[Clothsy: upload garment]
  D --> E[Clothsy: create try-on]
  E --> F[Poll for result]
  F --> G[Copy result to ImgBB]
  G --> H[Compare, save, share]
```

Built to hold up with real retailer data:

- Garments in WebP, AVIF and other formats are converted and resized with `sharp`.
- Uploaded garment IDs are reused for 23 hours.
- Idempotency keys and a per-user cooldown guard against accidental repeat requests.
- Clothsy error codes become plain, actionable messages.
- Results are copied to longer-term storage, so saved looks don’t rely on temporary links.

## Responsible AI and privacy

- Try-on requires consent and is meant for adults using their own photo.
- Results are labelled as AI previews.
- Sharing is opt-in, and the app warns that anyone with the link can see the photos.
- A plain-language [privacy policy](https://amarisstore.vercel.app/privacy) explains who processes what.

## Tech stack

Next.js 16 · React 19 · TypeScript · Tailwind CSS 4 · TanStack Query · Zustand · Firebase Auth and Firestore · Channel3 · Clothsy AI · ImgBB · Vercel

## Run it locally

```bash
git clone https://github.com/abrahamebij/amaris.git
cd amaris
pnpm install
pnpm dev
```

Create `.env.local` first:

```bash
NEXT_PUBLIC_FIREBASE_API_KEY=
NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN=
NEXT_PUBLIC_FIREBASE_PROJECT_ID=
NEXT_PUBLIC_FIREBASE_APP_ID=
NEXT_PUBLIC_SITE_URL=http://localhost:3000
CLOTHSY_API_KEY=
CHANNEL3_API_KEY=
IMGBB_API_KEY=
```

In Firebase, enable Google sign-in, add your domains under **Authentication → Settings → Authorized domains**, and publish these Firestore rules.

<details>
<summary>Firestore rules</summary>

```
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    match /users/{userId} {
      allow read, create, update, delete: if request.auth != null
        && request.auth.uid == userId;

      match /tryonGallery/{imageId} {
        allow read, update, delete: if request.auth != null
          && request.auth.uid == userId;
        allow create: if request.auth != null
          && request.auth.uid == userId
          && request.resource.data.keys().hasOnly(['productId', 'imageUrl', 'createdAt'])
          && request.resource.data.productId is string
          && request.resource.data.imageUrl is string
          && request.resource.data.createdAt == request.time;
      }
    }

    match /polls/{pollId} {
      allow get: if true;
      allow create: if request.auth != null
        && request.resource.data.keys().hasOnly(['ownerId', 'images', 'createdAt'])
        && request.resource.data.ownerId == request.auth.uid
        && request.resource.data.images is list
        && request.resource.data.images.size() == 2
        && request.resource.data.images[0] is string
        && request.resource.data.images[1] is string
        && request.resource.data.createdAt == request.time;
      allow delete: if request.auth != null
        && resource.data.ownerId == request.auth.uid;

      match /votes/{voterId} {
        allow read: if true;
        allow create: if request.auth != null
          && request.auth.uid == voterId
          && exists(/databases/$(database)/documents/polls/$(pollId))
          && request.resource.data.keys().hasOnly(['choice'])
          && request.resource.data.choice in [0, 1];
      }
    }

    match /events/{eventId} {
      allow create: if request.resource.data.keys().hasOnly(['name', 'productId', 'createdAt'])
        && request.resource.data.name in ['tryon', 'share', 'buy_click']
        && request.resource.data.productId is string
        && request.resource.data.productId.size() <= 200
        && request.resource.data.createdAt == request.time;
    }

    match /feedback/{feedbackId} {
      allow create: if request.auth != null
        && request.resource.data.keys().hasOnly(['uid', 'productId', 'verdict', 'createdAt'])
        && request.resource.data.uid == request.auth.uid
        && request.resource.data.productId is string
        && request.resource.data.productId.size() <= 200
        && request.resource.data.verdict in ['yes', 'no', 'looks_off']
        && request.resource.data.createdAt == request.time;
    }

    match /pilotRequests/{requestId} {
      allow create: if request.resource.data.keys().hasOnly(['store', 'email', 'website', 'createdAt'])
        && request.resource.data.store is string
        && request.resource.data.store.size() > 0 && request.resource.data.store.size() <= 100
        && request.resource.data.email is string
        && request.resource.data.email.size() > 3 && request.resource.data.email.size() <= 200
        && request.resource.data.website is string
        && request.resource.data.website.size() <= 200
        && request.resource.data.createdAt == request.time;
    }

    match /{document=**} {
      allow read, write: if false;
    }
  }
}
```

</details>

## Beyond 90 days

- Size estimates matched to each retailer’s size chart.
- Full outfit try-on across brands.
- Background try-on with a “your look is ready” alert.
- Permanent deletion of hosted images when a shopper removes a look.

## License

[MIT](LICENSE) © 2026 Abraham Ebijuni
