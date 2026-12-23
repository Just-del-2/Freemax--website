# FREEMAX Supabase backend

The Supabase project for FREEMAX has been created and the initial database migration has been applied.

- Project reference: `igfjixezytxwrcasrlfg`
- Project URL: `https://igfjixezytxwrcasrlfg.supabase.co`
- Region: Asia Pacific (Mumbai)

## Initial database

The first schema contains:

- `profiles` — one account profile per Supabase Auth user.
- `viewer_profiles` — optional family/viewer profiles.
- `titles` — catalogue metadata; public users can read published titles only.
- `plans` — public plan catalogue.
- `watch_progress` and `watchlists` — user-owned viewing data.
- `licences` and `playback_assets` — private rights and provider asset records.
- `subscriptions` and `payments` — private subscription and payment records.
- `admin_roles` — private role assignments.

Row Level Security is enabled on every table. Viewer data is scoped to the signed-in user. Payment, subscription, licence, playback asset, and admin-role records have no client-facing access policies; trusted server-side code using the service role must manage them.

## Important launch status

This is the database foundation only. It does **not** yet connect the FREEMAX website to Supabase, enable M-Pesa, create a secure admin interface, or provide licensed movie streams.

Do not place a Supabase service-role key, M-Pesa consumer secret, passkey, or other private credential in this repository or in browser JavaScript. Store secrets only in the backend provider's secret manager.

The public project URL may be used by the website later. Configure the public/publishable key only after the frontend integration is prepared. Never use the service-role key in the browser.

## Current plan catalogue

The database has these draft monthly prices in KES:

| Plan | Price | Resolution |
| --- | ---: | --- |
| Free Starter | KSh 0 | 360p |
| 480p Premium | KSh 155 | 480p |
| 720p Premium | KSh 205 | 720p |
| 1080p Premium | KSh 255 | 1080p |

These are prototype values and must be reviewed before accepting real payments. A 30-day introductory trial must be granted and enforced by trusted server-side logic, not by browser code.
