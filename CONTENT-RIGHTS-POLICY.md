# FREEMAX Content Rights & International Distribution Policy

## Product direction

FREEMAX is designed for an international catalogue: major studio-style movies, superhero franchises, action, science fiction, animation, anime, and popular television. Examples of titles users may search for include Avengers, Spider-Man, Batman, Dune, Fast & Furious, and Harry Potter.

A title appearing in the catalogue is only a discovery/listing entry. It is not a claim that FREEMAX owns the title or has permission to stream it. Playback must remain disabled until the specific rights and approved video asset are verified.

## Distribution rights are mandatory

FREEMAX must obtain written commercial video-on-demand rights from the actual studio, distributor, sales agent, or authorised licensing representative. A consumer subscription to Netflix, Disney+, Prime Video, or another streaming service does not grant redistribution rights. Any platform integration must be expressly approved by the relevant rights holder and platform.

Do not scrape, proxy, hotlink, download, or embed streams from MovieBox, S-Flix, CineHD, Netflix, or other services without explicit legal authorisation for the specific use.

## Per-title licence checklist

Before enabling a title, record and verify:
- Rights holder and evidence that the licensor is authorised to grant the rights.
- Written commercial VOD/streaming licence.
- Exact territories (Kenya, selected countries, regions, or worldwide).
- Licence start date, end date, renewal and termination terms.
- Permitted business model: subscription, advertising-supported, transactional, or free.
- Fees, minimum guarantees, revenue share, reporting and payment schedule.
- Permitted resolutions, devices, simultaneous streams and DRM requirements.
- Whether downloads/offline viewing are expressly allowed.
- Approved artwork, trailers, title metadata, subtitles and audio tracks.
- Approved video delivery provider/assets and takedown process.

Do not use the phrase "worldwide rights" unless the signed agreement explicitly grants worldwide territories. Keep contracts and confidential correspondence in private business records, not this public repository.

## Safe catalogue sourcing

Prioritise:
1. International studios and major distributors with a documented licensing route.
2. Authorised regional sales agents and aggregators with clear chain-of-title evidence.
3. Independent international filmmakers and distributors willing to grant commercial VOD rights.
4. Public-domain works only after checking the specific film, restoration, soundtrack, subtitles, artwork, and territory-specific status.

Verify each contact independently. A production company, directory listing, or streaming platform is not automatically authorised to license every title associated with it.

## Playback and security

- Playback sessions must be created by a trusted server after checking the viewer, subscription entitlement, territory, licence dates, and title-to-provider asset mapping.
- Return short-lived provider-authorised playback tokens only.
- Never expose provider master keys, signing keys, payment credentials, or Supabase service-role keys in browser code.
- Do not store permanent stream URLs in local storage or public catalogue data.
- Do not bypass DRM, paywalls, access controls, geo-restrictions, or provider terms.
- Enable downloads only when both the title licence and provider expressly permit them.
- If no approved playback asset exists, show the title as "Coming soon" or "Not available to stream yet" and do not provide an unauthorised fallback.

## Provider onboarding

Obtain official documentation, commercial approval, sandbox credentials, signed playback-token and webhook specifications, pricing, bandwidth limits, DRM details, support commitments, uptime information, and termination terms. A video-hosting provider does not grant FREEMAX the underlying film rights.

## Launch gate

FREEMAX must not accept paid subscriptions for a catalogue represented as playable until licensed content, secure playback, payment verification, subscription entitlement enforcement, privacy notices, customer support, and applicable regulatory requirements are implemented and tested. The current GitHub Pages frontend and prototype database alone do not satisfy this launch gate.
