# Backwoodeats

A premium, mobile-first marketing site for **Backwoodeats** — Starkville,
Mississippi's favorite late-night food spot. Built to drive Instagram orders,
build trust instantly, and make people hungry.

## Tech stack

- **Next.js 15** (App Router) + **React 19**
- **TypeScript**
- **Tailwind CSS 3** with a token-driven brand system
- **Framer Motion** for scroll reveals, micro-interactions & the gallery lightbox
- **lucide-react** icons
- shadcn-style UI primitives (`Button`, `Badge`, `Card`, `Accordion`)

## Getting started

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # production build
npm run start    # serve the production build
npm run lint
```

## Project structure

```
src/
  app/
    layout.tsx            # root: fonts, SEO metadata, schema, global chrome
    page.tsx              # homepage (hero → featured → why → how → gallery → reviews → hours → CTA)
    menu/                 # full menu + sticky category nav
    about/                # brand story + real-potato-fries highlight
    gallery/              # filterable masonry gallery + lightbox
    contact/              # contact details, form, Google Maps embed
    faq/                  # accordion FAQ + FAQ structured data
    sitemap.ts, robots.ts, manifest.ts
    opengraph-image.tsx   # dynamically generated social card
    icon.svg
  components/
    layout/               # navbar, footer, mobile action bar, floating IG button
    sections/             # homepage + reusable sections (hero, cta-band, gallery-grid, …)
    shared/               # reveal, section-heading, page-hero, food-image, logo, structured-data
    ui/                   # button, badge, card, accordion
  lib/
    site.ts               # ⭐ all business info & CTAs (edit here)
    menu.ts               # ⭐ menu data (categories, items, badges)
    utils.ts
public/images/            # drop real photos + logo here (see README inside)
```

## Customizing for the real business

Almost everything lives in two files:

- **`src/lib/site.ts`** — name, phone, Instagram handle/order link, hours,
  address, geo coordinates. These flow into every CTA, the footer, SEO
  metadata, and the LocalBusiness/Restaurant structured data.
- **`src/lib/menu.ts`** — menu categories and items, including `popular` /
  `signature` badges and per-item gradient `tone`.

### Branding & colors

The palette is defined once as HSL tokens in `src/app/globals.css`
(`--ember`, `--gold`, `--cream`, `--charcoal`, …). Update those to match the
official logo and the whole site re-themes. See `public/images/README.md` for
swapping in the real logo and food photography.

> ⚠️ Before deploying, set the production domain in `src/lib/site.ts`
> (`url`) so canonical URLs, the sitemap, and Open Graph tags resolve
> correctly. Also confirm the Instagram handle, order link, and phone number.

## Built-in conversion features

- Sticky mobile action bar (Order on Instagram + click-to-call)
- Floating Instagram button (desktop/tablet)
- Repeated, prominent "Order on Instagram" CTAs on every page
- Trust strip (hours, location, years in business) in the hero
- Review cards (placeholder testimonials ready to swap)

## SEO & performance

- Per-page meta titles/descriptions, Open Graph + Twitter cards
- `Restaurant` + `FAQPage` JSON-LD structured data
- `sitemap.xml`, `robots.txt`, and a web manifest
- Local keyword targeting (late-night food / wings / burgers in Starkville, MS)
- `next/image`, lazy loading, font `display: swap`, and reduced-motion support

## Accessibility

Skip-to-content link, semantic landmarks, labeled controls, keyboard-operable
gallery lightbox, visible focus states, and `prefers-reduced-motion` handling.
