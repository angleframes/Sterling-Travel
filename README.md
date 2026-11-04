# Sterling Travels website

Marketing and enquiry website for Sterling Travel and Tourism: holidays, destinations, global and UAE visas, activities, cruises and Umrah.

Built with Next.js (App Router), TypeScript and Tailwind CSS. It runs on any Node.js host and needs no Vercel services.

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

1. Copy `.env.example` to `.env.local` (or set the values on your host), then add your real phone, WhatsApp, email and domain.
2. Connect enquiry delivery with `ENQUIRY_WEBHOOK_URL` or Resend. Until then, forms say plainly that nothing was sent and offer WhatsApp and email.
3. Connect `NEWSLETTER_WEBHOOK_URL`.
4. Replace the sample prices, dates, itineraries and testimonials in `src/content/`.
5. Have your visa team check `src/content/visas.ts`, and a qualified adviser review `/terms`, `/privacy` and `/legal`.
6. Set `showSampleNotices: false` in `src/config/site.ts` once the samples are gone. Add your office address and social links in the same file.

## Where to edit things

| What | File |
| --- | --- |
| Contact details, hours, navigation, reasons to book | `src/config/site.ts` |
| Photos | `src/content/media.ts` |
| Destinations | `src/content/destinations.ts` |
| Tour and special packages | `src/content/packages.ts` |
| Global and UAE visas | `src/content/visas.ts` |
| Activities, cruises, Umrah, guides, testimonials | `src/content/experiences.ts` |
| Brand colours and fonts | `src/app/globals.css` |
| Logo | `public/brand/sterling-logo.webp` |

Adding an entry to a content file creates its page, listing card, search result and sitemap entry automatically.

## Deploy to your own server

Any host with Node.js 20.9 or newer works:

```bash
npm ci
npm run build
PORT=3000 npm start
```

Keep it running with `pm2` or `systemd`, and put Nginx or Caddy in front for HTTPS. Set the environment variables before `npm run build`, because `NEXT_PUBLIC_*` values are built into the pages. For more than one server instance, use your proxy's rate limiting, since the built-in enquiry limiter works per process.

## Image and asset credits

- Photographs: stand-ins from [Unsplash](https://unsplash.com/license), served from `images.unsplash.com`. The IDs are listed in `src/content/media.ts`.
- Flags: [flag-icons](https://github.com/lipis/flag-icons) (MIT), in `public/flags/`.
- Icons: [Lucide](https://lucide.dev) (ISC). Fonts: Outfit and Poppins (SIL Open Font License), self-hosted at build time.
