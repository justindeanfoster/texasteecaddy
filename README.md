# Texas Tee Caddy

Marketing site for the Texas Tee Caddy — a handcrafted leather golf tee
holster with a magnetic ball marker, tee & divot tool storage, and a
Lone Star divot tool.

Built with Vite + React + TypeScript + Tailwind CSS.

## Development

```bash
npm install
npm run dev
```

## Build

```bash
npm run build
npm run preview
```

## Pages

- `/` — home page (shop section, on-course photos, features, specs, waitlist)
- `/customize` — pick a leather color and add a monogram with a live preview.
  Accepts `?color=chestnut|saddle|black|oxblood`. `vercel.json` rewrites this
  path to `index.html`.

Monogram placement per colorway (position, tilt, ink color) lives in
`src/data/product.ts` under each colorway's `monogram` field. If you swap a
colorway photo, adjust those numbers so the initials sit under the ball marker.

Thread colors are transparent overlays in `public/images/thread/`
(`ttc-thread-<leather>-<thread>.webp`) that recolor only the stitching of the
matching colorway photo. Each leather's `stockThread` uses the photo as shot.
If you replace a colorway photo, its overlays must be regenerated.

## Waitlist form

The waitlist form on the homepage posts to the endpoint in
`VITE_WAITLIST_ENDPOINT` (e.g. a [Formspree](https://formspree.io) form
action URL). Set it in a `.env.local` file or as a Vercel environment
variable:

```
VITE_WAITLIST_ENDPOINT=https://formspree.io/f/your-form-id
```

If unset, the form still renders and shows a success state locally, but
submissions aren't sent anywhere — set the env var before launch.

Fields sent: `email` and `color` from the home page; `email`, `color`,
`thread`, `monogram`, and `monogramStyle` from the customize page.

## Reservation confirmation email

When someone reserves (on `/customize` or the home-page waitlist), the site
also calls `POST /api/reserve`, a Vercel Function that:

1. builds an image of their exact caddy (leather photo + thread overlay +
   monogram drawn from the fonts in `public/fonts/`), using the same settings
   as the live preview (`src/data/product.ts`), and
2. emails it to them through [Resend](https://resend.com), embedded in the
   message.

The endpoint only accepts known leather/thread/style ids and up to 3 letters,
so it can't be used to send arbitrary content. It also has a hidden spam-bot
field, a same-site check, and a basic per-IP / per-address throttle.

### Setup

1. Create a Resend account, add and verify your sending domain, and create an
   API key.
2. In Vercel → Project Settings → Environment Variables, add:

   | Variable | Required | Example |
   | --- | --- | --- |
   | `RESEND_API_KEY` | yes | `re_...` |
   | `RESERVE_FROM_EMAIL` | yes | `Texas Tee Caddy <hello@yourdomain.com>` (must be on your verified domain) |
   | `RESERVE_NOTIFY_EMAIL` | no | your address, to get a copy of each reservation with the image |
   | `RESERVE_REPLY_TO` | no | where customer replies should go |

   These are server-only. Do **not** prefix them with `VITE_`, or they'd be
   exposed in the browser.
3. Redeploy. Recommended: add a Vercel Firewall rate-limit rule for
   `/api/reserve`. The built-in throttle is per server instance.

If the variables aren't set, reservations still work and still go to the
waitlist form; the confirmation email is just skipped.

### Local testing

`npm run dev` only serves the site, not `/api`, so no email is sent there.
Use `npx vercel dev` (with the env vars in `.env.local`) to run the function
locally. `npm run typecheck:api` type-checks the server code.

## Deploy to Vercel

1. Push this repo to GitHub (already connected to
   `justindeanfoster/texasteecaddy`).
2. Import the repo in [Vercel](https://vercel.com/new) — it auto-detects the
   Vite framework preset, so no extra config is needed.
3. Add `VITE_WAITLIST_ENDPOINT` under Project Settings → Environment
   Variables if you want the waitlist form to deliver signups.
4. Deploy.
