# FREEMAX International Streaming Launch Roadmap

Updated: 2026-12-23

## Product direction

FREEMAX is intended to be an international entertainment service focused on major studio-style movies, superhero franchises, action, science fiction, animation, anime, and popular television. The catalogue may include titles such as Avengers, Spider-Man, Batman, Dune, Fast & Furious, Harry Potter, and internationally popular series.

These are catalogue interests and discovery entries only. A title must not be advertised as available to watch until FREEMAX has a signed licence for the relevant countries and dates, approved artwork, and an authorised playback asset. Listing a film does not mean FREEMAX owns it or has permission to stream it.

## How to obtain international titles lawfully

1. Approach the actual studio, distributor, sales agent, or an authorised licensing representative for each title or catalogue.
2. Ask specifically for commercial video-on-demand (VOD) rights for an independent streaming service, not a consumer viewing subscription.
3. Negotiate the territories separately (for example Kenya, East Africa, selected African territories, or worldwide). Never describe rights as worldwide unless the signed agreement says so.
4. Confirm the licence term, minimum guarantees or fees, revenue share, permitted subscription/ad-supported models, permitted resolutions, downloads/offline viewing, devices, DRM, subtitles, audio tracks, artwork, trailers, reporting, and takedown requirements.
5. Verify that the contact is authorised to grant the rights and retain signed agreements privately.
6. Start with a small, affordable licensed catalogue before promising a large studio library.

A consumer subscription to Netflix, Disney+, Prime Video, or another streaming service does not grant FREEMAX redistribution rights. Do not scrape, proxy, download, hotlink, or embed streams from MovieBox, S-Flix, CineHD, Netflix, or other services. Any integration must be expressly approved by the relevant rights holder and platform.

## Rights and Kenyan regulatory work

Before commercial launch in Kenya, contact the Kenya Film Classification Board (KFCB) to confirm the exact licences, classifications, and obligations applicable to FREEMAX's online film-distribution business. KFCB's published guidance describes an online film distributor category and has listed an annual fee of KSh 3,000; confirm the current fee and requirements directly before relying on it.

Official information:
- https://kfcb.go.ke/index.php/licensing-film-distributors-and-exhibitors
- https://www.kfcb.go.ke/licensing-film-agents-and-filmmakers

For every title, obtain a signed agreement specifying the rights holder, VOD rights, territories, term, monetisation model, permitted resolutions, downloads, artwork/trailer rights, subtitles/audio, reporting, and takedown process. Keep contracts and private business records out of this public repository.

## Technical delivery

Evaluate a managed video host such as Mux Video only after FREEMAX has a lawful test title, a realistic cost estimate, and reviewed commercial terms. Mux provides video hosting and signed playback capabilities; it does not grant movie rights. DRM may be a separately priced feature.

References:
- https://www.mux.com/pricing
- https://www.mux.com/docs/guides/secure-video-playback
- https://www.mux.com/docs/guides/protect-videos-with-drm

Compare managed OTT alternatives only after checking commercial availability, APIs, branding, payment support, territories, DRM, and total delivery costs.

## Secure backend flow

1. Viewer signs in through Supabase Auth.
2. Viewer requests playback for a title.
3. Server checks the viewer identity, subscription entitlement, territory, licence window, and approved provider asset.
4. Server creates a short-lived signed playback session with the provider.
5. Browser receives only the session data needed for that playback.
6. Server records entitlement and playback audit events.
7. Provider webhooks are verified server-side.

Provider secrets, Supabase service-role credentials, M-Pesa credentials, and signing keys must remain in server-side secrets. Never put them in HTML, browser JavaScript, GitHub, or chat.

## Kenya payments and subscriptions

Use Safaricom Daraja only after FREEMAX has its own eligible business account/short code and approved production credentials. Implement STK Push and server-side callback/transaction verification. A browser redirect or screenshot is not proof of payment. Use sandbox testing before production.

Official references:
- https://developer.safaricom.co.ke/apis/MpesaExpressSimulate
- https://developer.safaricom.co.ke/apis/CustomerToBusiness

The proposed KSh 155 / 480p, KSh 205 / 720p, and KSh 255 / 1080p plans are draft assumptions, not validated prices. Check taxes, payment fees, delivery costs, rights-holder royalties, customer support, and willingness to pay. A 30-day trial must be granted once per eligible verified account, enforced server-side.

## Current blockers

- Signed commercial licences for international titles and the territories FREEMAX wants to serve.
- Confirmation from KFCB on applicable licences and classification.
- A lawful test movie and approved artwork.
- A selected video host/provider and server-side credentials.
- Supabase Auth URL/SMTP configuration.
- Server-side playback, payment, webhook, and subscription-entitlement functions.
- Safaricom business credentials and callback setup.
- Android and desktop end-to-end testing.

## Launch gate

The site is a prototype, not a live studio-movie streaming service. Do not accept subscriptions or promise that listed blockbusters are playable until the relevant licences, secure playback, payment verification, entitlement checks, privacy notices, and customer support are implemented and tested.
