# MAXSC Global Experience

A standalone MAXSC marketing website adapted from the MIT-licensed Volt Arc landing-page template.

## What this branch contains

- Cinematic dark visual identity with electric-lime accents.
- Custom Three.js scene built around MAXSC operations: storage crates, shelf labels, QR/barcode tags, and a stock trolley.
- GSAP number counters and reveal animations, with Lenis smooth scrolling.
- Interactive globe with country selection and branch-list presentation.
- Arabic marketing copy aligned with the MAXSC public-site content previously prepared in the MAXSC repository.
- Direct links to the official MAXSC app, plans, download, privacy page, and MAX CORE website.
- Responsive layout and reduced-motion support.

## Preview isolation

This branch is intended for the independent Cloudflare Worker **maxsc-global-preview**. It does not configure or bind Supabase, MAX CORE APIs, the MAXSC production Worker, or the beta Worker.

The globe currently uses clearly labeled demonstration data. It is not a live customer/branch subscription map. Connecting real country and branch subscription counts requires a separately approved public read-only MAX CORE endpoint.

## Deploy

Cloudflare Worker Builds should use:

- Branch: `maxsc-brand-site`
- Build command: `node --check worker.js && test -s index.html`
- Deploy command: `npx wrangler@latest deploy --config wrangler.jsonc`
- Root directory: `/`

The Worker serves the root `index.html` as static assets. No application dependencies or database credentials are required.

## Upstream template

Adapted from [VOLT Arc Landing Page Template](https://github.com/MiddleSugar7000/volt-arc-landing-page-template), distributed under the MIT License. The upstream license notice remains in `LICENSE`.
