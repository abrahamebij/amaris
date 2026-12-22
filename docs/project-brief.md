# Amaris: Project Brief

**Hackathon:** HackTheFashion Global’26, Try-On Commerce track
**Deadline:** Dec 31, 2026, 11:00pm GMT+1
**Repo:** github.com/abrahamebij/amaris

## Problem
Shoppers can't tell how a piece will look on them or whether a size will fit.

## Solution
A clothing store that knows your tailor measurements. Every product offers a try-on and a clear fit verdict.

**Line:** See it on you, and know it fits before you pay.

## Core flow
1. Sign in with Google.
2. Enter tailor measurements (inches or cm).
3. Browse products and open one.
4. See the best size, what is tight or loose, and whether it is in stock.
5. Try it on with your own photo.
6. Add to cart. A warning appears if the size is unsuitable.

## Fit verdict
Calculated from each garment's size chart and the user's measurements, with a set ease allowance. No AI guessing.

## Stack
Next.js 16, Tailwind 4, Firebase Auth, Cloud Firestore, Clothsy AI API, Vercel, pnpm.

## Constraints
- Files under 300 lines, semantic class names, no inline styles or arbitrary classes.
- shadcn-style components.
- Light grey and charcoal black. Status colors only when needed.
- The Clothsy key stays on the server, and only signed-in users can spend credits.
- Photo consent is required. Adults only. Results are labelled AI-generated.

## Judging focus
Try-on accuracy and latency.

## Out of scope
Real payments, live store APIs, reviews.
