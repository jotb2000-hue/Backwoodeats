# Image assets

Drop real photography and brand assets here, then reference them from code.

## How placeholders work

Until real photos are added, food imagery renders as on-brand gradient
placeholders via the `FoodImage` component (`src/components/shared/food-image.tsx`).
They are designed to look intentional so the layout never appears broken.

## Adding real photos

1. Add optimized files to this folder, e.g. `public/images/burgers.jpg`
   (use `.webp`/`.avif` where possible; aim for ~1600px wide hero shots).
2. Reference them:
   - **Menu items:** set the `image` field on the item in `src/lib/menu.ts`.
   - **One-off slots:** pass `src` to `<FoodImage src="/images/burgers.jpg" … />`.
3. `next/image` handles responsive sizing, lazy loading, and AVIF/WebP
   conversion automatically.

## The logo

The official Backwoodeats logo is not yet in the repo. The current wordmark
(`src/components/shared/logo.tsx`) is a typographic stand-in built from the
brand color tokens. To use the real logo:

1. Add it here (e.g. `public/images/logo.svg`).
2. Replace the markup in `logo.tsx` with a `next/image`.
3. If the logo's colors differ, update the HSL tokens in
   `src/app/globals.css` (`--ember`, `--gold`, etc.) — the entire UI reads
   from those variables, so the whole site re-themes from one place.

## Social share image

The Open Graph / Twitter card is generated dynamically at
`src/app/opengraph-image.tsx` — no static file required.
