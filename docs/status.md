# Amaris: Status

**Current phase:** 2 (Accounts and measurements). Code written, not yet verified.

## Phases
| Phase | State |
|---|---|
| 0. Setup | In progress |
| 1. Foundation | Awaiting test |
| 2. Accounts and measurements | Awaiting test |
| 3. Store | Not started |
| 4. Fit verdict | Not started |
| 5. Try-on | Not started |
| 6. Cart and polish | Not started |
| 7. Submission | Not started |

## Working
- `firebase` package added with pnpm

## Built, untested
- Tokens and styles
- Button, Input, Card, Badge
- Header, footer, layout
- Landing page: hero, categories, products, fit preview, how it works, call to action (clothing images wired, sample names and prices)

- Google sign-in and sign-out
- Measurement form (inches and cm) with validation
- Profile page and Firestore save
- Firestore rules file (must be published in the Firebase console)

## To confirm
- Clothsy API key
- Logo at `public/logo/logo.png`
- Firebase, GitHub and Vercel setup
- Starter files deleted

## Known limits
- Clothing images are PNG; each must be under 4 MB for try-on

## Change log
1. Phase 1 shell and project brief added
2. Phases rewritten in detail, status file added
3. Styles converted to Tailwind `@apply` with theme tokens
4. Styles merged into `app/globals.css`
5. Full landing page built from the wireframes
6. Clothing images added to hero and products
7. Product images switched to PNG
8. Phase 2: sign-in, measurements and Firestore rules
