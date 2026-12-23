# Freemax--website
Freemax cinema universe 


## Project status

FREEMAX is currently a front-end prototype. The catalogue, viewer profiles, watchlist, and Studio screen use browser-local demo data. Streaming sources, user authentication, secure administration, and payment processing are not connected.

The development branch now includes a Supabase email/password account panel. Follow [the account connection guide](AUTH-CONNECTION.md) to set the allowed GitHub Pages redirect URL and test sign-up/sign-in.\n\nBefore launching publicly or accepting money, follow the [production setup and security guide](PRODUCTION-SETUP.md). It explains the backend, licensed playback, M-Pesa verification, database protections, and launch checklist.\n\nTo connect a licensed video vendor later, follow the [streaming provider integration guide](STREAMING-PROVIDER-INTEGRATION.md). It defines the secure playback-session API, rights checks, provider adapter boundary, and onboarding checklist. No provider or movie stream is connected yet.

**Important:** Do not add private API keys, payment credentials, customer data, or unauthorised movie links to this public repository.


A lightweight GitHub Actions check is included at `.github/workflows/validate.yml`; it checks the homepage's inline JavaScript, duplicate IDs, and the Supabase account UI. See `tests/validate-html.mjs`.
