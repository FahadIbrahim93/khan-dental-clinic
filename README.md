# Khan Dental Clinic — Badda Branch (concept website preview)

A concept website preview prepared by **Hope Theory Labs** for Khan Dental Clinic (Badda Branch), Dhaka. It is not the clinic's current website. The page is marked `noindex` and the footer says it is an unsolicited concept preview.

## Live site

- Production: https://khan-dental-preview-avwpn8.freebuff.site
- Preview: https://khan-dental-preview-avwpn8-preview.freebuff.site

## Stack

Same stack and structure as the Hope Theory Labs Rollers Republic pitch and RollON storefront:

- React 19 + TypeScript
- Vite 7 + Tailwind CSS 4
- Framer Motion (scroll reveals) + lucide-react icons
- Self-hosted variable fonts (`@fontsource-variable/inter`, `@fontsource-variable/fraunces`)

## Clinic data (verified)

All facts come from the clinic's public Google Maps listing:

- Address: Kha-154/2, Dhaka 1212, Bangladesh (Badda)
- Phone / WhatsApp: +880 1921-553385
- Rating: 4.9 from 437 Google reviews
- Opening hours: open 24 hours, every day

## Page sections

Single page: hero, six services, why-patients-choose panel, ratings and proof points, booking form (opens WhatsApp with a ready message), location with Google Map embed and fallback artwork, footer with concept disclaimer.

## Commands

```bash
npm install                 # install dependencies
npm run dev                 # dev server (fetches hero images first if missing)
npm run build               # typecheck + production build to dist/
npm run preview             # preview the production build
npm run optimize:images     # rebuild hero image ladder from assets/hero-clinic-source.png
```

## Images

The hero photo is an illustrative AI image, noted as illustrative in the footer. The build uses a responsive ladder (640/960/1184 widths, WebP + JPEG).

The image files are **not stored in git** to keep the repo small. `npm run dev` and `npm run build` run `scripts/fetch-images.mjs`, which downloads the ladder from the live site into `public/images/` when the files are missing. To rebuild them from the master PNG instead, put it at `assets/hero-clinic-source.png` (kept locally, about 1.3 MB) and run `npm run optimize:images`.

## Deploy notes

Hosting is on Freebuff Sites (free tier). The workspace manifest is `deploy.json`: `worker.js` serves the static assets in `dist/` with SPA fallback. `worker.js` is included here for that hosting setup.

## Concept disclaimer

Layout, wording, services and photos are a proposal for discussion and can be changed before launch. Do not send the URL publicly until the clinic approves it.
