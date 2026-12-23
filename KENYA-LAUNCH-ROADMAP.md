# FREEMAX Launch Roadmap — Kenya-first

Updated: 2026-12-23

## Recommended direction

Build FREEMAX as an independent, Kenya-first video-on-demand service. Start with a small catalogue of Kenyan independent films and other titles for which FREEMAX has signed, documented online distribution rights. Expand internationally only when the agreements explicitly cover those territories.

Do not scrape, proxy, hotlink, or embed MovieBox, S-Flix, CineHD, Netflix, or other consumer streaming services. A consumer subscription is not a redistribution licence. Do not advertise a title as watchable until both its rights and playback asset have been checked.

## Rights and Kenyan regulatory work

Before commercial launch, contact the Kenya Film Classification Board (KFCB) to confirm the exact licences, classifications, and obligations applicable to FREEMAX's planned online film-distribution business. KFCB's published guidance describes an online film distributor category and currently lists an annual fee of KSh 3,000; confirm the current fee and application requirements directly with KFCB before relying on it.

Official information:
- https://kfcb.go.ke/index.php/licensing-film-distributors-and-exhibitors
- https://www.kfcb.go.ke/licensing-film-agents-and-filmmakers

For every title, obtain a signed agreement that specifies the rights holder, title, VOD/streaming rights, territories, term, monetisation model, permitted resolutions, download rights, artwork/trailer rights, subtitles/audio, reporting, and takedown process. Keep agreements privately, not in this public repository.

## Initial technical recommendation

Evaluate Mux Video as the first technical streaming-hosting candidate, subject to account approval, a cost test, and review of its terms. Mux provides API-based video hosting and supports signed playback URLs; DRM is a separately priced add-on. Mux does not provide FREEMAX with film distribution rights and does not replace licensing agreements.

Official references:
- Pricing: https://www.mux.com/pricing
- Secure playback: https://www.mux.com/docs/guides/secure-video-playback
- DRM: https://www.mux.com/docs/guides/protect-videos-with-drm

Do not commit to a paid plan until FREEMAX has a lawful test title and a realistic monthly storage/delivery estimate. Compare a managed OTT option such as Vimeo OTT if a hosted subscription platform is more appropriate than a custom player; confirm API, branding, territory, payment, and commercial rights requirements with the vendor.

## Required backend flow

1. Viewer signs in through Supabase Auth.
2. Viewer requests playback for a catalogue title.
3. Server validates the viewer identity, subscription status, territory, title licence window, and title-to-provider asset mapping.
4. Server creates a short-lived signed playback token with the provider.
5. Browser receives only the short-lived playback data needed for that session.
6. Server records playback start and entitlement/audit events.
7. Provider webhook events are verified server-side; client claims alone never activate paid access.

Provider secrets, Supabase service-role credentials, M-Pesa credentials, and signing keys must remain in server-side secrets. Never place them in HTML, JavaScript delivered to browsers, GitHub, or chat.

## M-Pesa payments

Use Safaricom Daraja only after FREEMAX has its own eligible business account/short code and approved production credentials. Implement STK Push and a server-side callback/verification flow. A successful browser redirect or screenshot is not proof of payment. Only a verified provider callback/transaction query may activate or extend a subscription. Use sandbox testing before requesting production access.

Official references:
- https://developer.safaricom.co.ke/apis/MpesaExpressSimulate
- https://developer.safaricom.co.ke/apis/CustomerToBusiness

## Subscription and trial rules

The proposed plans (KSh 155 / 480p, KSh 205 / 720p, KSh 255 / 1080p per month) are draft business assumptions only. Confirm taxes, payment fees, streaming costs, rights-holder royalties, customer support costs, and actual willingness to pay before publishing them as final prices.

A 30-day trial should be granted once per eligible account only after email/account verification and abuse controls. The server, not localStorage or frontend JavaScript, must calculate trial eligibility, expiry, plan entitlements, and renewal state. Do not accept payment or represent the service as commercially available until the complete payment and playback paths are tested.

## Work that remains blocked on owner/provider inputs

- Signed content licences and a first lawful test title.
- Confirmation from KFCB on the required licences/classification process.
- Mux (or alternative vendor) account and credentials, selected only after cost/terms review.
- Safaricom business short code and Daraja production credentials.
- Supabase Auth URL/SMTP configuration and production domain.
- Server-side Edge Functions for playback sessions, payment initiation, verified callbacks/webhooks, and subscription entitlement updates.
- End-to-end testing on Android phones and desktop browsers.

## Launch gate

Until these items are completed, FREEMAX remains a prototype and must not claim to offer a paid catalogue of full movies. Keep unavailable titles clearly marked as unavailable. Do not merge production-readiness changes into the main branch or enable live payments prematurely.
