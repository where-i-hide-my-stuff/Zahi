# Zahi (زاهي)

Bilingual clothing catalog demo: Arabic RTL by default, English LTR optional. Visitors browse, pick a size and color, and open a ready-made WhatsApp message. **It is a catalog, not a store: nothing is bought online.** All content is DEMO CONTENT.

Stack: React 19, TypeScript (strict), Vite, React Router, Tailwind CSS 4, zod, Vitest. Node 20 or newer.

## Run it
```bash
git clone https://github.com/where-i-hide-my-stuff/Zahi.git && cd Zahi
npm install
cp .env.example .env      # then put your number in .env (see below)
npm run dev               # http://localhost:5173
npm test                  # unit tests
npm run build             # production build in dist/
```

## WhatsApp number
Put it in `.env` (this file is git-ignored, so it is not published):
```
VITE_WHATSAPP_NUMBER=96170769793
```
International format, digits only. If it is blank, the order button is disabled and a demo notice is shown. Note: once the site is built and deployed, the number is inside the public files; that is how WhatsApp links work.

## Where to change things
| What | File |
|---|---|
| Brand name, tagline, max quantity | `src/data/brand.ts` |
| Products, prices (USD), colors, categories, collections, unavailable combinations | `src/data/catalog.ts` (validated with zod at load) |
| All interface text (Arabic / English) | `src/i18n/ar.ts`, `src/i18n/en.ts` |
| All colors and styles (add a style = add a block) | `src/styles/tokens.css` |
| WhatsApp message wording | `src/lib/whatsapp.ts` |
| Illustrations | `src/components/Art.tsx` |

## Status (see SKILLS_LEDGER.md and docs/)
Built and checked: pages, Arabic/English routing with mirrored layout, search with Arabic normalization, filters and sort, size-and-color picker, WhatsApp message builder (unit tested), six switchable styles, text size and animation setting, build.
Not done yet: prerendering, full animation pass, full accessibility audit, security review and CSP, SEO and structured data, full end-to-end test suite, CI workflow, deployment guide.
