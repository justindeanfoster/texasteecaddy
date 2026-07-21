# Texas Tee Caddy

Marketing site for the Texas Tee Caddy — a handcrafted leather golf tee
holster with a magnetic ball marker, tee & divot tool storage, and a
hand-stamped Texas star.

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

## Deploy to Vercel

1. Push this repo to GitHub (already connected to
   `justindeanfoster/texasteecaddy`).
2. Import the repo in [Vercel](https://vercel.com/new) — it auto-detects the
   Vite framework preset, so no extra config is needed.
3. Add `VITE_WAITLIST_ENDPOINT` under Project Settings → Environment
   Variables if you want the waitlist form to deliver signups.
4. Deploy.
