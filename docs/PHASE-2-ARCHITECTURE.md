# Zahi (زاهي) - Phase 2: Information Architecture

All product, brand and contact data is DEMO CONTENT and lives in editable files.

## Sitemap (Arabic default at `/`, English at `/en/`)
| Page | Path (ar) | Path (en) |
|---|---|---|
| Home | `/` | `/en/` |
| Shop (filters, sort, search) | `/shop` | `/en/shop` |
| Product detail | `/product/:slug` | `/en/product/:slug` |
| Collections | `/collections` | `/en/collections` |
| Size guide | `/size-guide` | `/en/size-guide` |
| Delivery and returns (placeholders) | `/delivery-returns` | `/en/delivery-returns` |
| About | `/about` | `/en/about` |
| Contact | `/contact` | `/en/contact` |
| Privacy | `/privacy` | `/en/privacy` |
| Accessibility statement | `/accessibility` | `/en/accessibility` |
| What this site does not do | `/limits` | `/en/limits` |
| 404 | `*` | `*` |

Each page declares hreflang alternates for ar and en.

## Navigation (RTL-aware)
- Header: logo (start), Shop, Collections, Size guide, search button, style button, language switch (end). Logical utilities only (`ms-`, `me-`, `ps-`, `pe-`, `start-`, `end-`).
- Phones: bottom-aligned primary actions; menu opens as a sheet; skip link first.
- Footer: Delivery and returns, About, Contact, Privacy, Accessibility, Limits.
- Directional icons (arrows, chevrons) flip with `rtl:`.

## Search, filter and sort model
- Search: normalizes Arabic (remove tashkeel and tatweel; unify alef forms, ya/alef maqsura, ta marbuta/ha) and lowercases English; matches name, collection and category in both languages.
- Filters: category, collection, size, color, price range (USD). Each filter is a chip when active. On phones the filters open as a bottom sheet; "clear all" always visible.
- Sort: newest, price low to high, price high to low, name.
- Empty state: message plus "clear filters" button.
- Filter state lives in the URL query string (shareable, back-button safe).

## Product card
Image (SVG placeholder, fixed aspect ratio) -> name (2 lines max, wraps) -> price in USD -> color swatches WITH text names on focus/hover and in the detail page -> "Unavailable" text label when no variant is in stock. No fake discounts or scarcity.

## Product detail layout
1. Gallery (SVG placeholders, swipeable).
2. Name, price, short description.
3. **Signature control: size-and-color picker** (tactile, large targets, 44px minimum, text names for every color, unavailable options struck through AND labelled).
4. Quantity stepper 1 to 10.
5. "Prepare WhatsApp message" button. Disabled with a clear reason until size and color are chosen, and disabled with a demo notice if the WhatsApp number is not configured.
6. After pressing: "Your message is ready. Press send in WhatsApp to place your request." plus a "Copy message" fallback. Never "order successful".
7. Details, size guide link, delivery and returns link.

## Content schema (TypeScript, validated with zod at load)
```ts
type Lang = 'ar' | 'en';
type Localized = Record<Lang, string>;

interface Color { id: string; name: Localized; hex: string }
interface Variant { size: string; colorId: string; available: boolean }
interface Product {
  slug: string;
  name: Localized;
  description: Localized;
  category: string;          // id from categories
  collections: string[];     // ids from collections
  priceUsd: number;
  colors: Color[];
  sizes: string[];
  variants: Variant[];
  art: string;               // id of the SVG illustration
  isDemo: true;
}
```
Files: `src/data/brand.ts`, `products.ts`, `categories.ts`, `collections.ts`, `sizeGuide.ts`, `strings/ar.ts`, `strings/en.ts`.

## Configuration
- `.env` (ignored by git): `VITE_WHATSAPP_NUMBER` (international format, digits only).
- `.env.example` is committed with the value blank. Currency and brand name are in `src/data/brand.ts`.
- Because the site is static, anything in `VITE_*` ends up in the built files. The number is therefore public once deployed; that is how WhatsApp links work.

## Folder plan
```
src/
  app/        router, providers (language, style, basket)
  components/ ui (shadcn), layout, product, picker, filters
  data/       brand, products, categories, collections, strings
  lib/        whatsapp (message builder + url encoder), search, validate
  pages/
  styles/     tokens.css (all colors), base.css
```
