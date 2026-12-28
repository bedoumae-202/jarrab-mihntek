# Jarrab Mihntek | جرب مهنتك

A responsive React/TypeScript career-discovery web application using the supplied original logo. This repository is an implementation scaffold with functional frontend journeys and secure integration points; Firebase and Gemini are **not configured** in this workspace.

## Run locally

1. Install Node.js 20+.
2. Copy `.env.example` to `.env`.
3. Install dependencies: `npm install`
4. Start UI: `npm run dev`
5. Optional API service: `npm run server` (run in a second terminal).
6. Build verification: `npm run build`

Vite serves the app. The chat endpoint `/api/career-chat` requires the API service; configure an optional Vite proxy if running frontend and API on different ports. Add a `server.proxy` for `/api` to `http://localhost:8787` in `vite.config.ts` before local split-port use.

## Firebase activation (required for production)

1. Create/select a Firebase project in Google AI Studio or Firebase Console.
2. Enable Firebase Authentication → Email/Password and create a Cloud Firestore database.
3. Copy the Firebase web-app config values to the `VITE_FIREBASE_*` variables in `.env`; these are public Firebase application identifiers, not server secrets.
4. Deploy `firestore.rules` and review them against the final data model before release.
5. Configure custom claims for approved partner/admin accounts using a trusted server/Admin SDK process; never let clients assign privileged roles. This project intentionally does not create an administrator account or elevate permissions automatically.
6. Enable Firebase Storage and deploy least-privilege Storage Rules before accepting profile/document uploads. Storage upload UI is not yet implemented.
7. Configure email verification, password recovery, authorized domains, App Check, backups, and monitoring.

The app detects whether Firebase web configuration exists. Without Firebase, secure signup/login and booking submission are disabled; browsing and the optional career reflection remain usable. The UI never claims a booking was created when no authenticated backend is available.

## Gemini assistant

Set `GEMINI_API_KEY` **only in the server environment**, never in any `VITE_*` variable or browser bundle. The Express endpoint at `src/server/index.ts` keeps the key server-side and constrains answers to the knowledge payload passed by the app. For production, replace the browser-provided knowledge payload with authenticated Firestore/Admin SDK retrieval on the server, rate-limit and abuse-protect the endpoint, validate context, and apply request monitoring. Do not expose private student data to Gemini. `GEMINI_MODEL` is optional; default is `gemini-2.0-flash`.

## Data and business integrity

- The nine initial specialty descriptions are generic informational content, not partner claims.
- Two exact-name partner onboarding records are in `src/data.ts`; neither is verified, and both lack invented contact/location/photo data.
- Official package amounts are 1,000 DA / 2,500 DA / 4,500 DA. Student discounts, availability, approval model, commissions, refunds and payment rules remain unconfigured.
- No genuine bookings, testimonials, ratings, coordinates, schedules, payments or certificates are seeded.
- Under-18 consent text is a UI reminder only; a real consent collection/verification and safeguarding workflow must be implemented before serving minors.

## Current implementation and gaps

Implemented in the UI: Arabic RTL / French and English LTR switcher, responsive landing and footer, exactly nine specialty pages, directory search, package pricing, partner onboarding directory with unverified status, empty-state location map (no fabricated map pins), FAQ, short optional career reflection with top-three guidance, Firebase Email/Password account flow when configured, profile record creation with optional academic specialty, booking form with required independent specialty and price selection, local preview booking history, and a floating grounded-chat interface with secure server endpoint.

Not complete / requires further implementation: role-controlled partner/admin dashboard interfaces and management CRUD, Firebase persistence for all catalog and business settings, partner approval/custom-claims administration, actual experience/availability data, password recovery domain setup, profile edit/avatar and Storage flows, map provider and verified geocoding, end-to-end consent records, payment-provider integration, payment webhooks, cancellation/refund workflows, review eligibility verification, certificate generation/verification, in-app/email notifications, assessment-question/scoring administration and account result persistence, server-side Firestore knowledge retrieval/auth verification/rate limiting, comprehensive automated tests, and deployment-specific Firebase configuration. These are not represented as completed.

## Deployment

Build with `npm run build`, serve the Vite `dist/` output from a static host, and run the API service separately on a trusted Node hosting platform. Configure the frontend's `/api` endpoint/proxy to the server origin with HTTPS and strict CORS. Store server credentials in the hosting provider's secret manager, deploy Firestore rules, and configure Firebase authorized domains. For GitHub, commit source and `.env.example`, but never `.env`, service-account keys, or API keys.

## Testing checklist

- Run `npm run build`.
- Verify the logo and all nine specialties, and language/RTL toggling on desktop and mobile.
- Verify the career questionnaire never restricts access to any specialty.
- With Firebase configured, test signup with academic specialty blank, sign in/out and password reset.
- Test booking requires an account and a platform specialty distinct from academic specialty.
- Deploy rules to a Firebase Emulator and test student/partner/admin access before production.
- Test chat with key absent (clear unavailable state) and with a server-only key; check all responses for unsupported claims.
