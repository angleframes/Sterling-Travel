# Sterling Travels website

Marketing and enquiry website for Sterling Travel and Tourism, a Kerala travel agency: holidays, visas for 102 countries, flights, hotels, document attestation and travel insurance.

Built with Next.js (App Router), TypeScript and Tailwind CSS. It builds to a static site and is hosted on GitHub Pages.

## Run it

```bash
npm install
npm run dev
```

Open http://localhost:3000.

## Before you launch

```bash
npm run check:launch
```

This lists whatever is still placeholder or unconfigured. In short:

1. Add your real phone, WhatsApp and email as repository variables (names are in `.env.example`). For local work, put them in `.env.local`.
2. Set `NEXT_PUBLIC_ENQUIRY_ENDPOINT` to a form service endpoint, such as Formspree. Until then, forms say plainly that nothing was sent and offer WhatsApp and email. Turn on the service's spam protection, because the site has only a basic spam trap.
3. Set `NEXT_PUBLIC_NEWSLETTER_ENDPOINT`.
4. Replace the sample prices, dates, itineraries and testimonials in `src/content/`.
5. Have your visa team check `src/content/visas.ts`, and a qualified adviser review `/terms`, `/privacy` and `/legal`.
6. Set `showSampleNotices: false` in `src/config/site.ts` once the samples are gone. This also lets search engines index the site. Add your office address and social links in the same file.

## Where to edit things

| What | File |
| --- | --- |
| Contact details, hours, navigation, reasons to book | `src/config/site.ts` |
| Photos | `src/content/media.ts` |
| Destinations | `src/content/destinations.ts` |
| Tour and special packages | `src/content/packages.ts` |
| Visa countries (102 pages) | `src/content/visas.ts` (flags in `public/flags/`) |
| Holiday hub regions, India, tour types, offers | `src/content/holidays.ts` |
| Service pages | `src/content/services.ts` |
| Guides, testimonials | `src/content/experiences.ts` |
| Brand colours and fonts | `src/app/globals.css` |
| Logo | `public/brand/sterling-logo.webp` |

Adding an entry to a content file creates its page, listing card, search result and sitemap entry automatically.

## Deploy

Every push to `main` builds and publishes the site through `.github/workflows/deploy.yml`. After changing a repository variable, re-run the workflow from the Actions tab, because values are built into the pages.

Live URL: https://angleframes.github.io/Sterling-Travel/

To use your own domain, add it under Settings > Pages and re-run the workflow. The base path updates automatically.

To check a static build locally:

```bash
npm run build
npm run preview
```

## Image and asset credits

- Photographs: stand-ins from [Unsplash](https://unsplash.com/license), served and resized by `images.unsplash.com`. The IDs are listed in `src/content/media.ts`.
- Flags: [flag-icons](https://github.com/lipis/flag-icons) (MIT), in `public/flags/`.
- Icons: [Lucide](https://lucide.dev) (ISC). Fonts: Outfit and Poppins (SIL Open Font License), self-hosted at build time.
