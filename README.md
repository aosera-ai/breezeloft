# Breeze Loft

Breeze Loft is a responsive villa website built with Next.js 16.4.6, Framer Motion, and GSAP. It includes three villa pages, experiences, services, seven journal articles, an inquiry form, and privacy and terms.

## Run locally

```sh
npm ci
npm run dev
```

Open [localhost:3000](http://localhost:3000). Use `npm run typecheck` and `npm run build` to verify changes.

## Configure inquiries

Copy `.env.example` to `.env.local` and set `BREEZE_LOFT_BOOKING_EMAIL` to the address that handles reservations. Set the same variable in the hosting environment before deploying. The form prepares an email draft with the selected villa, dates, and guest details. Guests send the draft from their own email app. With an empty booking email, the form offers a text download.

Villa and journal content is maintained in `app/content.ts`. Photography is illustrative.
