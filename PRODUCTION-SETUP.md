# FREEMAX production-readiness guide

This repository currently contains a static website prototype. GitHub Pages can host the front end, but it cannot securely run user authentication, subscription billing, payment verification, private media delivery, or administrator permissions.

## Current prototype status

- The catalogue and viewer preferences are stored in each visitor's browser with localStorage.
- The Studio screen is a local demonstration, not an authenticated administrator console.
- The player accepts a stream URL only when one is manually entered. The catalogue does not currently contain licensed streams.
- The plan buttons are demonstrations. They do not collect money, activate trials, or create subscriptions.
- The displayed catalogue titles are discovery examples. Their presence does not mean FREEMAX has distribution rights.
- The quality, audio, subtitle, and download controls depend on capabilities supplied by the actual licensed video provider. A control in the interface is not proof that a provider supports it.

Do not advertise the prototype as a live streaming or paid subscription service until the production requirements below have been completed and tested.

## Recommended production architecture

Keep this repository as the public web front end. Add a separate server-side application for private operations.

1. **Frontend:** GitHub Pages or another static host for the responsive FREEMAX interface.
2. **Identity and database:** A managed backend such as Supabase, with email/phone authentication, row-level security, and tables for profiles, catalogue metadata, watch progress, watchlists, subscriptions, and payment records.
3. **Private server functions:** Server-side functions for subscription creation, payment callbacks, entitlement checks, and admin-only catalogue changes. Never put secret keys in HTML, JavaScript, or a public GitHub repository.
4. **Payments in Kenya:** Integrate Safaricom Daraja STK Push only after FREEMAX has its own approved business credentials and callback endpoint. Verify payment status server-to-server; never activate a subscription just because a browser says a payment succeeded.
5. **Video delivery:** Use a licensed streaming/CDN provider or a rights-holder's authorised playback API. Use short-lived signed playback URLs where supported. Do not scrape, embed, or proxy unauthorised copies.
6. **Monitoring and backups:** Enable server logs, error monitoring, database backups, rate limits, and an incident-response contact.

Provider choice and pricing should be confirmed before committing to a paid service. Do not store payment card details or M-Pesa PINs.

## Minimum database model

A production database should include at least:

- `profiles`: authenticated user ID, profile ID, display name, created timestamp.
- `titles`: title ID, name, category, synopsis, artwork URL, maturity rating, publication status.
- `licences`: title ID, rights-holder, territory, start/end dates, permitted devices, permitted resolutions, download permission, evidence/reference to the agreement.
- `playback_assets`: title ID, provider asset ID, available resolutions, audio tracks, subtitle tracks. Keep private signing credentials server-side.
- `watch_progress`: user ID, profile ID, title ID, position, updated timestamp.
- `watchlists`: user ID, profile ID, title ID.
- `plans`: plan ID, price, currency, billing interval, trial eligibility and terms.
- `subscriptions`: user ID, plan ID, status, start/end dates, renewal state, provider reference.
- `payments`: user ID, amount, currency, provider reference, verified status, timestamps. Never store PINs.
- `admin_roles`: user ID and role, managed only by trusted server-side administration.

Every user-owned row must be protected by database row-level security. A user must never be able to read or change another user's records by editing a browser request.

## Payment and 30-day trial rules

Before enabling a trial or paid plan:

- Publish clear terms showing the trial length, eligibility, price after the trial, billing interval, cancellation process, and refund/contact policy.
- Obtain affirmative consent before starting a trial or recurring subscription.
- Enforce one-trial-per-eligible-customer on the server, not in localStorage.
- Verify provider callbacks and reconcile payment status using the provider's server API.
- Make subscription status and playback entitlements server-authoritative.
- Provide a cancellation and support route. Do not claim a payment was received until verified.

The current KSh plan prices in the homepage are draft display values only. Confirm costs, taxes, provider fees, and final pricing before launch.

## Launch checklist

- [ ] Obtain written distribution rights for every title, territory, language, and resolution offered.
- [ ] Confirm the video provider permits the intended playback and download experience.
- [ ] Replace demo localStorage accounts with authenticated backend accounts.
- [ ] Add profile-scoped watch progress and watchlists in the database.
- [ ] Build a server-protected admin console with role checks and audit logs.
- [ ] Integrate and test M-Pesa using business-owned credentials and a verified callback.
- [ ] Implement server-side trial eligibility, subscription state, cancellation, and receipts.
- [ ] Add age ratings, child-safety controls, privacy notices, terms, and a copyright/takedown process.
- [ ] Test Android phones, slow networks, accessibility, and supported browsers.
- [ ] Configure backups, monitoring, HTTPS, and a support contact.
- [ ] Complete end-to-end tests before accepting real customers or money.

## Safe development order

1. Build and test the database and authentication.
2. Add protected user profiles, watchlists, and viewing progress.
3. Add licensed catalogue records and provider playback.
4. Add server-side subscription entitlements.
5. Integrate M-Pesa in a test environment, then production after approval.
6. Add the secure admin console and operational monitoring.
7. Publish only after legal, privacy, security, and playback checks pass.

## Important

Never commit passwords, API keys, M-Pesa credentials, private signing keys, customer data, or unredacted provider tokens to this repository. If a secret is accidentally published, revoke and rotate it immediately.
