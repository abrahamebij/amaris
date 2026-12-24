# Amaris: Project Brief

**Hackathon:** HackTheFashion Global’26, Try-On Commerce track
**Deadline:** Dec 31, 2026, 11:00pm GMT+1
**Repo:** github.com/abrahamebij/amaris

## Problem
Fashion shoppers search store by store and can't tell how a piece will look on them or which size to pick.

## Solution
A fashion discovery app. One natural-language search finds clothing, shoes, bags and accessories from many retailers through Channel3. Each product opens inside Amaris, where the shopper can try it on and complete a demo purchase.

**Line:** Search every store. See it on you.

## Core flow
1. Sign in with Google and save measurements and a reference picture.
2. Describe what you want in the search bar.
3. Filter results and open a product.
4. Try it on with your photo.
5. Buy now or add to cart. The purchase is simulated.

## Sizing
Estimates based on saved measurements, never a guaranteed fit. Not yet connected to Channel3 products.

## Stack
Next.js 16, Tailwind 4, React Query, Zustand, react-icons, Firebase Auth, Cloud Firestore, Channel3, Clothsy AI, ImgBB, Vercel, pnpm.

## Constraints
- Files under 300 lines (`globals.css` exempt), semantic class names, no inline styles or arbitrary classes.
- Light grey and charcoal black. Status colors only when needed.
- Secret keys stay on the server.
- Do not invent product data that Channel3 does not supply.
- Demo purchases are clearly labelled; no payment is taken and no retailer order is placed.

## Judging focus
Try-on accuracy and latency.

## Out of scope
Live payments, real fulfilment, reviews.
