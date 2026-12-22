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

## Built, untested
- Landing page and shared UI components
- Google sign-in and sign-out
- Mandatory post-login registration: name, reference picture and measurements
- Measurement form with inches/cm support and validation
- Firestore profile persistence
- Reference picture upload through a server-side ImgBB integration
- Firebase ID-token verification on the image upload route

## Setup still required
- Add the Firebase web app values to `.env.local`
- Add `IMGBB_API_KEY` to `.env.local` without a `NEXT_PUBLIC_` prefix
- Keep Firestore enabled and publish the existing Firestore rules
- Firebase Storage is not required for reference picture uploads
- Test a new account, returning account, image upload and measurement edits

## Known limits
- Reference picture upload currently accepts JPG, PNG and WebP files up to 8 MB
- ImgBB hosts the image; Firestore stores its returned URL
- Clothing images must remain under the project's existing try-on size limit