# FREEMAX account connection

The development branch now includes an email/password sign-up and sign-in panel connected to the FREEMAX Supabase project.

## What is connected

- Email/password sign-up through Supabase Auth.
- Email/password sign-in and sign-out.
- Session restoration when a returning visitor reloads the site.
- A viewer profile is created for a signed-in user if one does not exist.
- The browser uses only the Supabase publishable key. Never put a service-role or secret key in this repository.

## One dashboard setting still needs checking

The GitHub Pages address is expected to be:

`https://just-del-2.github.io/Freemax--website/`

The Pages address could not be verified as live yet. After GitHub Pages is enabled for this repository, open the FREEMAX project in Supabase:

1. Go to **Authentication → URL Configuration**.
2. Set **Site URL** to the exact GitHub Pages address above.
3. Add the same address to **Redirect URLs**.
4. Save the settings.
5. In **Authentication → Providers → Email**, keep email/password sign-in enabled. Email confirmation is recommended.

If GitHub Pages is later assigned a custom domain, add that exact HTTPS address to Redirect URLs too.

## Test

1. Open the GitHub Pages website.
2. Find **FREEMAX Account**.
3. Create an account using an email address you can access and a password of at least 8 characters.
4. If email confirmation is enabled, confirm the email, return to the website, and sign in.
5. Confirm the page shows the signed-in email. Sign out and sign in again to check session handling.

Do not use a real customer payment or claim that paid subscriptions are active. Payments, licensed video playback, and secure Studio administration are separate unfinished integrations.
