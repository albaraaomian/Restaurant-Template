# Restaurant website template

Copy this folder for a new restaurant. The pages read business content from one file. Replace the placeholders, then run the site.

## What to edit

### 1. `src/data/site.ts` — business content

| Field | Replace | Where it shows up |
| --- | --- | --- |
| `name` | `BUSINESS NAME` | Header label, hero, footer, page title, Open Graph title, structured data |
| `tagline` | `TAGLINE` | Hero, closing line, footer, meta description, Open Graph description |
| `address` | `ADDRESS` | Hero, visit section, footer, map, directions, structured data |
| `phone` | `PHONE` | Visit section, footer, `tel:` link, structured data |
| `hours` | `HOURS` | Hero, hours table (every day), footer, structured data |
| `timezone` | IANA time zone, such as `America/Chicago` | Open/closed dot |
| `openHour` / `closeHour` | 24-hour local open and close | Open/closed dot. The restaurant is treated as open from `openHour` until `closeHour`, same window every day. |
| `orderLink` | `ORDER LINK` | Order buttons, ordering section, cart checkout |
| `instagram` | `INSTAGRAM LINK` | Header and footer social link |
| `feeNotice` | `FEE NOTICE` | Footer and cart |
| `cartNote` | Checkout explanation | Cart drawer |
| `cuisine` | `CUISINE` | Structured data |
| `priceRange` | `PRICE RANGE` | Structured data |
| `logo` / `favicon` | Paths under `public/` | Header, footer, browser tab |
| `hero` | Lead-in, stamp words, hero image path and alt text | Top of the home page |
| `promises` | Three short lines. The address is added as the fourth. | Strip under the hero |
| `gallery` | Seven photo paths and alt text | Photo grid |
| `visitPhotos` | Storefront and interior paths and alt text | Visit section |
| `menu` | Two categories, items, prices in **cents**, images, stock, and up to three `featured: true` items | Menu, featured cards, search, cart |

Page titles, the meta description, and Open Graph tags are built from `name`, `tagline`, `address`, `phone`, and `hours`. They are not written out again in the route files.

The hours table repeats the `hours` string for every day in `days`. To show a different time each day, replace that single string with per-day copy in this file and in the hours table in `src/routes/index.tsx`.

### 2. `src/styles.css` — colors and fonts

Edit the **Theme** block at the top of the file (the `:root` rule directly under the `@import` lines). That block is the only copy of the brand colors and of `--font-sans` and `--font-display`.

This project cannot `@import` a Google Fonts URL from CSS. If you change the font families, also update the stylesheet `<link>` in `src/routes/__root.tsx` so the browser actually downloads those families.

### 3. `public/` — images

Replace these placeholder files with the restaurant’s artwork, or point `site.ts` at new filenames:

- `public/logo.svg`
- `public/favicon.svg`
- `public/photos/hero.svg`
- `public/photos/storefront.svg`
- `public/photos/interior.svg`
- `public/photos/gallery-1.svg` through `gallery-7.svg`
- `public/photos/item-1.svg` through `item-6.svg`

The photo grid is laid out for seven gallery images.

## What you can leave alone

`src/routes/index.tsx` and `src/routes/__root.tsx` read the config. You only need to open them to change section headings (“Sample menu”, “Find us”, “Order ahead”), navigation labels, or cart and search wording.

Do not put the business name, address, phone, hours, order link, or menu items back into those pages.

## Run locally

```sh
npm install
npm run dev
```

## Tests

```sh
npm test
```

## Build

```sh
npm run build
```

## Deploy to Cloudflare Workers

Log in once:

```sh
npx wrangler login
```

Then build and deploy the prebuilt output:

```sh
npm run build
npx nitro deploy --prebuilt
```
