# FREEMAX licensed streaming provider integration

## Status

This is a provider-neutral integration plan. No streaming vendor, content licence, playback asset, or vendor credential has been configured. The site must continue to show the existing "no licensed stream connected" message until a real provider is selected and a rights-cleared asset is attached.

## Required provider capabilities

Before choosing a vendor, obtain written answers to these questions:

- Does the account permit commercial subscription video-on-demand for FREEMAX's intended territories, including Kenya and any worldwide markets?
- Can the provider supply a browser/mobile web player or signed HLS/DASH playback URLs?
- Does it support short-lived playback tokens, domain restrictions, concurrency limits, and server-side entitlement checks?
- Are DRM options available where required by the rights holder?
- Are multiple resolutions, audio tracks, captions/subtitles, and accessibility metadata supported?
- Are offline downloads explicitly licensed and technically protected? Do not expose a generic download link as a substitute for DRM offline playback.
- What are storage, encoding, bandwidth, request, and minimum monthly fees?
- What are the data-processing, privacy, support, uptime, and content takedown terms?

Do not choose a vendor solely because it can host a video file. FREEMAX needs commercial streaming rights and a provider agreement that matches its territories and business model.

## Playback API contract

The public browser must never receive a provider master key, signing secret, or permanent private asset URL.

The future frontend should request a playback session from a server-side endpoint after the user signs in:

`POST /functions/v1/create-playback-session`

Request JSON:

```json
{
  "titleId": "catalogue-title-id",
  "profileId": "viewer-profile-id",
  "requestedQuality": "720p"
}
```

The server must:
1. Validate the user's Supabase access token.
2. Load the title and its active licence record from the database.
3. Check territory, licence dates, permitted devices/resolutions, and any age restrictions.
4. Check the user's current subscription/trial entitlement on the server.
5. Resolve the private provider asset ID; never trust an asset ID supplied by the browser.
6. Ask the configured provider to create a short-lived playback session or signed URL.
7. Return only the minimum player data needed by the browser.

Successful response shape (illustrative only; no real provider URL):

```json
{
  "playbackUrl": "SHORT_LIVED_PROVIDER_URL",
  "mimeType": "application/vnd.apple.mpegurl",
  "expiresAt": "ISO-8601 timestamp",
  "tracks": [],
  "downloadAllowed": false
}
```

The server must return an appropriate 401, 403, 404, or 503 response when authentication, entitlement, territory, licence, asset, or provider checks fail. Never fall back to scraped or unauthorised copies.

## Provider adapter boundary

Keep vendor-specific calls behind a server-side adapter with these conceptual operations:

- `createPlaybackSession(assetId, viewerContext, quality)`
- `revokePlaybackSession(sessionId)` (if the vendor supports revocation)
- `verifyProviderWebhook(request)`
- `normaliseTracks(providerResponse)`

The adapter must use the selected vendor's current official API documentation. Do not implement guessed endpoints or pretend a generic sample URL is a working provider integration.

## Database records

Use the existing FREEMAX database model as the source of truth:

- `titles`: public catalogue metadata and publication state.
- `licences`: rights holder, territory, validity dates, allowed resolutions/devices, download permission, and agreement reference.
- `playback_assets`: private provider asset ID and supported tracks/resolutions.
- `subscriptions` / `payments`: server-verified access entitlement.

Keep provider asset IDs and operational metadata private where possible. RLS must prevent ordinary viewers from changing licences, playback assets, subscription status, payment verification, or admin roles.

## Playback behaviour

- The frontend should call the session endpoint only after a viewer presses Watch.
- A server response, not a local browser flag, decides whether playback is permitted.
- Use the provider's supported player SDK when DRM, DASH, captions, or multi-audio requires it. A plain HTML video element is suitable only for formats and security requirements it actually supports.
- Refresh an expiring session through the server; never persist signed playback URLs in localStorage.
- Record progress only for the signed-in owner and active profile.
- Show download controls only when both the licence and provider support a protected download workflow.
- Do not claim that a quality, audio, subtitle, or download control works until verified against a real licensed asset on Android and desktop.

## Provider onboarding checklist

- [ ] FREEMAX has a provider account in the correct legal/business name.
- [ ] Commercial streaming agreement and title-by-title rights are documented.
- [ ] Territory, language, device, resolution, and download rights are recorded.
- [ ] Provider's official API and player documentation are reviewed.
- [ ] Provider credentials are stored as Supabase Edge Function secrets, never in GitHub or browser code.
- [ ] Server-side playback-session function is implemented and tested.
- [ ] Provider webhook signatures are verified server-side if webhooks are used.
- [ ] RLS and entitlement checks are tested with both permitted and denied users.
- [ ] Signed URLs expire and cannot be reused beyond the provider's intended policy.
- [ ] Android, low-bandwidth, subtitle, audio, and concurrency tests pass.
- [ ] Monitoring, incident response, takedown, and support procedures are ready.

## What is needed to finish the integration

Choose a provider and share its public product/documentation link or exact product name. Do not paste API secrets here. Once selected, the integration can be built against its official API and the provider's actual capabilities. If you do not have a provider yet, keep the catalogue in discovery/demo mode and do not accept payment for streaming access.
