# Phase 6: Motion (level chosen: SUBTLE)

Tool: plain CSS transitions (no animation library; GSAP skills opened? no, not needed at this level).
Rules applied: transform and opacity only (plus a short fill change on the garment), named properties (no `transition: all`), strong ease-out `cubic-bezier(0.23, 1, 0.32, 1)`, every UI animation under 300 ms, press scale 0.96, hover only on real pointers, nothing loops, text never moves while being read.

| Where | Library | Purpose | Duration | Reduced-motion fallback |
|---|---|---|---|---|
| Buttons, size keys, quantity buttons: press | CSS | Confirms the tap (`scale(0.96)`) | 140 ms | No movement |
| Chosen color swatch | CSS | Shows the selection (`scale(1.06)`) | 140 ms | No movement (ring and border still show it) |
| Garment drawing color | CSS | Smooth color change when picking a color | 200 ms | Instant |
| Product card art on hover | CSS | Small lift (`translateY(-3px)`), real pointers only | 180 ms | No movement |
| "Message ready" box | CSS (`@starting-style`) | Draws the eye to the result (fade + 6 px rise) | 220 ms | Fade only |
| Style panel open | CSS (`@starting-style`) | Soft appearance (fade + `scale(0.97)`) | 220 ms | Fade only |
| Home hero text and button | CSS (`@starting-style`) | Gentle entrance, 50 ms stagger | 220 ms | Fade only |

The animation setting (Off / Subtle / Balanced / Expressive) is in the style panel. Off removes all transitions. Balanced and Expressive only make the swatch selection larger; the full expressive pass (scroll reveals, filter reordering) is not built.

Not animated on purpose: page navigation, filter changes, keyboard actions, text.
