# Phase 7: Accessibility and resilience

Skills used: audit-as-a11y-eng (checklist and report format), break-ui (worst-case data method). Automated checker: axe-core 4.x (WCAG 2.0/2.1/2.2 A and AA rules plus best practices).

| Check | Result | Notes / fix applied |
|---|---|---|
| axe-core, 150 runs: 12 pages x 2 languages x 6 styles, plus style panel open and the "message ready" state | PASS (0 violations after fixes) | First run found 4 issues, all fixed: demo banner outside a landmark (moved into header); language link name did not contain its visible text (removed aria-label); heading order on Shop (cards now h2 there); pink accent text 4.2:1 in Violet Pop (hero kicker now uses the button color) |
| Contrast, all 6 styles (text and button pairs) | PASS | Measured by script when the tokens were set, and by axe on rendered pages. Violet Pop's pink accent is decorative only |
| Keyboard only: full order flow | PASS | Size, color, quantity, prepare and "message ready" all work without a mouse |
| Tab order | PASS | Skip link first, then header, then page content, then footer; every stop shows a focus ring |
| Missing size/color | PASS | Error is announced (role=alert) and focus moves to the first missing group |
| Style panel focus | PASS | Focus moves in when opened; Escape closes and returns focus to the button |
| Live announcements | PASS | "Message ready", result counts and copy status are in polite live regions |
| Reduced motion | PASS | Movement removed, fades only (verified computed styles) |
| Reflow: 320 px width, text sizes 100/112/125 percent, 3 widths, 5 data states, 2 languages | PASS after fixes | Fixed: header buttons now wrap; fieldsets no longer force the product column wider (min-width:0); hero art scales with its container; size-guide table padding |
| Worst-case data (dev-only `?data=worst`) | PASS after fixes | 62-character Arabic and 83-character English names wrap or clamp with a title; emoji, quotes and markup render as plain text; 1-letter name and $12,999.50 price fit; fully unavailable product disables every option and the order button (fix added) |
| Empty, one, and 200 items | PASS | Empty state with a clear button; "1 product" wording; 200 cards render without errors (no virtualization or pagination: a decision for you if a real catalog is that large) |
| Missing images | N/A | Art is inline SVG, there are no image files yet; revisit when real photos are added |

## Not verified
- No real screen reader (NVDA, VoiceOver, TalkBack) was used. axe finds only part of WCAG issues.
- "200 percent zoom" was approximated with 320 px width and 125 percent text, not a real browser zoom.
- Contrast was not re-measured for text over photos (there are none yet).
- Only Chromium was tested.
