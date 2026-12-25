<p align="center"><img src="public/logo/logo.png" alt="Amaris logo" width="96" /></p>

<h1 align="center">Amaris</h1>

<p align="center"><strong>Search every store. See it on you.</strong></p>

<p align="center">
  <a href="https://amarisstore.vercel.app/">Live demo</a> ·
  HackTheFashion Global ’26 · Track: Try-On Commerce
</p>

## The problem

Online shoppers jump between stores and still can’t tell how a piece will look on them. That doubt costs sales and drives returns.

## The solution

Amaris puts discovery and try-on in one place. Describe what you want, open a product from any of many retailers, see it on your own photo, get a size estimate and ask a friend before you buy.

## Features

- **One search across retailers**, with filters and price sorting.
- **AI try-on** of catalogue products using your reference photo.
- **Before/after slider** to compare the result with your original photo.
- **Fitting room** to swipe through saved looks without spending more try-ons.
- **“Which one?” links**, so friends can vote between two looks.
- **Size estimates** from saved measurements. They are estimates, not a fit guarantee.
- **Gallery** with download and delete.
- **Demo checkout.** Purchases are simulated and no payment details are collected.

## Screenshots

| Discover | Try on |
| :---: | :---: |
| ![Product search](public/screenshots/1.png) | ![Virtual try-on](public/screenshots/2.png) |
| **Fitting room** | **Which one?** |
| ![Fitting room](public/screenshots/3.png) | ![Friend vote](public/screenshots/4.png) |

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

    match /{document=**} {
      allow read, write: if false;
    }
  }
}
```

</details>

## What’s next

- Size estimates matched to each retailer’s size chart.
- Full outfit try-on across brands.
- Background try-on with a “your look is ready” alert.

Design and code conventions are in [`DESIGN.md`](DESIGN.md).

## License

[MIT](LICENSE) © 2026 Abraham Ebijuni
