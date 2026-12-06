# Skills and plugins ledger

| Phase | Name | Type | Used or skipped | Evidence | What it changed |
|---|---|---|---|---|---|
| 0 | Web search | tool | Skipped | Names not checked online | Names marked unchecked |
| 1 | Web search | tool | Used | 2 searches (WhatsApp link format, WhatsApp retail UX) | wa.me rules, public-repo `.env` decision, mobile filter sheet |
| 1 | UI/UX Pro Max, Impeccable | skill | Skipped | SKILL.md not opened | Nothing |
| 1 | Taste Skill, Playwright (skill) | skill | Skipped | Not available as skills | Nothing |
| 2 | Code container (Vite scaffold) | tool | Used | `npm create vite`, `npm install`, `npm run build` | Confirmed toolchain (Node 22) |
| 2 | Watermelon, Kokonut, 21st.dev, searchfit-seo | skill | Skipped | Not opened | Layouts hand-built |
| 3 | Web search | tool | Used | 1 search on Arabic web fonts | Chose Cairo (one family for Arabic and Latin) |
| 3 | Contrast script (Python, WCAG formula) | tool | Used | Ratios in docs and `tokens.css` comments | Darkened soft accent to pass 4.5:1 |
| 3 | Palette research (Coolors, Adobe Color) | tool | Skipped | Not opened | Palettes are my own design, not verified online |
| 5 | Vitest | tool | Used | `npm test`: 9 tests pass | WhatsApp builder and search verified |
| 5 | Playwright (Python, ad hoc, not the skill) | tool | Used | Browser run: Arabic RTL, dark system setting, order flow, URL decode, 404, no console errors, no horizontal overflow on 8 pages at 390 and 1280 px | Fixed hero overflow on phones |
| 5 | shadcn/ui, Radix | library | Skipped | Not installed | Components hand-built with native radios and buttons; fewer dependencies |
| 5 | oxlint | tool | Used | 0 errors, 13 warnings (set-state-in-effect style) | Not yet addressed |
| 6 | animate | skill | Used | SKILL.md opened | Chose CSS transitions, subtle level, purpose per animation |
| 6 | make-interfaces-feel-better | skill | Used | SKILL.md opened | Press scale 0.96, named transition properties, concentric radius on product cards (rounded-3xl), tabular numbers, text-wrap balance/pretty, font smoothing |
| 6 | choreograph, emil-design-eng, animation-performance, review-animations | skill | Skipped | SKILL.md not opened | Gap: no formal review pass yet |
| 6 | GSAP skills | skill | Skipped | Not opened | Not needed for subtle CSS motion |
| 6 | Playwright (Python, ad hoc) | tool | Used | Checked press = scale 0.96, swatch scale 1.06, reduced motion removes movement, 6 themes switch, no console errors | Found and fixed style panel overflowing off-screen on phones |
| 6 | audit-suite, UI Design Review | plugin | Not enabled | Catalog shows them off | Not used |
| 7 | Skill comparison (search_skills + available list) | tool | Used | Compared audit-as-a11y-eng, ui-ux-pro-max, web-design-guidelines, impeccable | Chose audit-as-a11y-eng (focused checklist) + break-ui (worst-case method); others skipped as broader or overlapping |
| 7 | audit-as-a11y-eng | skill | Used | SKILL.md opened; keyboard walkthrough and ARIA checks run | Verified tab order, focus, live regions; docs/PHASE-7-ACCESSIBILITY.md |
| 7 | break-ui | skill | Used | SKILL.md opened; `src/data/worstcase.ts` and dev-only toggle | Found overflow at large text, sold-out product gap; fixed |
| 7 | axe-core | tool | Used | 150 runs, 0 violations after fixes | Fixed landmark, link name, heading order, accent contrast |
| 7 | audit-suite lens skills | note | Correction | The 10 audit lens skills are in my skill list even though the plugin card showed "not enabled" | Earlier statement that they were unavailable was wrong |
