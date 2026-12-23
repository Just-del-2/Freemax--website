# FREEMAX launch starter

## Files
- `index.html`: responsive black-and-gold catalogue, demo player, local profiles/watchlist/progress, plan display and local studio prototype.
- `manifest.webmanifest`, `sw.js`, `icon.svg`: installable PWA shell and static asset caching.
- `privacy.html`, `terms.html`, `copyright.html`: starter policy placeholders that must be completed and reviewed before public launch.

## Important limitations
This is a static front-end prototype. It does not provide real accounts, server-side admin security, subscription enforcement, trial eligibility, payment processing, subscriber analytics, or secure content delivery. Local browser data can be edited or cleared by visitors. Do not put passwords, API keys, payment PINs, or customer data in these files.

Add only HTTPS video streams that FREEMAX owns or is licensed to distribute. Real audio/subtitle switching requires actual tracks in the video. Downloading may be blocked by the host and is not guaranteed. The PWA must be served over HTTPS (or localhost) for service workers and installation.
