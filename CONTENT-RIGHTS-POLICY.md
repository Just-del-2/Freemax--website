# FREEMAX Content Rights & Provider Policy

## Decision

FREEMAX will operate as an independent streaming service with its own catalogue of titles that it is authorised to distribute. It will not scrape, proxy, embed, or hotlink streams from MovieBox, S-Flix, CineHD, or other services unless the relevant rights holder and provider can demonstrate that the specific distribution and playback arrangement is authorised.

A Netflix consumer subscription is not a licence for FREEMAX to redistribute Netflix titles. Any Netflix-related integration would require a separate written commercial agreement and an approved partner integration. The same principle applies to every other streaming platform.

## What may be published

A title may be enabled for playback only after FREEMAX has recorded and checked:
- The rights holder or authorised distributor.
- Written permission or licence covering online video-on-demand.
- Permitted territories (including Kenya and any other target countries).
- Licence start and end dates.
- Permitted business model (free, advertising-supported, subscription, or transactional).
- Permitted resolutions, devices, downloads, audio tracks, and subtitles.
- The approved playback asset/provider and any DRM or domain restrictions.

Keep a copy of the agreement and evidence of rights in a private business records location. Do not upload confidential contracts or credentials to the public repository.

## Safe catalogue sources

Prioritise:
1. Independent Kenyan and international filmmakers who sign a distribution agreement with FREEMAX.
2. Film distributors and studios that offer a documented commercial licensing route.
3. Public-domain works only after checking the status of the specific film, restoration, soundtrack, subtitles, artwork, and the rights applicable in each territory.

A title being freely viewable on a website does not automatically make it free for FREEMAX to redistribute.

## Playback and security rules

- Playback sessions must be created by a trusted server after checking the signed-in user, subscription entitlement, territory, licence dates, and title availability.
- Return short-lived provider-authorised playback tokens; never expose provider master keys or service-role keys in browser code.
- Do not store permanent stream URLs in local storage or public catalogue data.
- Do not bypass DRM, paywalls, access controls, geo-restrictions, or provider terms.
- Downloads are enabled only when both the title licence and provider explicitly permit them.
- If a title has no approved playback asset, show its information page and a clear unavailable message. Never silently fall back to an unauthorised copy.

## Provider onboarding checklist

Before integrating a provider, obtain and verify:
- Official company identity and documentation URL.
- Written confirmation of commercial distribution rights and territories.
- API/SDK documentation and permitted use.
- Test credentials and a sandbox account issued directly by the provider.
- Signed playback-token and webhook specifications.
- Pricing, bandwidth limits, DRM, support, uptime, and termination terms.

Do not send passwords, API secrets, payment credentials, or private signing keys in chat or commit them to GitHub. Store production secrets in the server-side secrets manager.

## Launch gate

FREEMAX must not accept paid subscriptions for a catalogue represented as playable until licensed content, secure playback, payment verification, subscription entitlement enforcement, privacy notices, and customer support are implemented and tested. The current GitHub Pages frontend and prototype database alone do not satisfy this launch gate.
