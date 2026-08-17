---
name: Tsai Travel production site
description: Key decisions and gotchas for the Tsai Travel Co. website at artifacts/tsai-travel
---

## Structure
- Six-page SPA: Home `/`, About `/about`, Gallery `/gallery`, Packages `/packages`, FAQ `/faq`, Contact `/contact`
- Router: wouter, mounted at BASE_URL root
- Shared layout: `src/components/AppLayout.tsx` — uses `<Link>` from wouter, active state via `useLocation()`
- Pages: `src/pages/{home,about,gallery,packages,faq,contact}.tsx`

## Brand
- Navy `#092544`, coral `#f26430`, peach `#f7a27f`, cream `#f8f6f1`
- Fonts: Playfair Display (headings, via Google Fonts in index.html), Inter (body), DM Sans (logo)
- Social: Instagram tsaitravelco, TikTok @saitravelco, Facebook share link

## Images
- Local images at `public/images/` (NOT `public/` root) — paths referenced as `/images/filename`
- Files: tsai-home-hero.jpg, tsai-about-portrait.png, tsai-travel-logo.png, tsai-africa.jpg, tsai-asia.jpg, tsai-europe.jpg, tsai-north-america.jpg, tsai-gallery-{amalfi,kyoto,serengeti,patagonia}.jpg

**Why:** Vite serves `public/` as root, so `/images/file` requires `public/images/file`. Placing images directly in `public/` and referencing `/images/` breaks them silently.

## Gotcha: mismatched JSX tags
Design subagent produced `<Link to="...">...</a>` mismatches when porting from anchor tags. Always grep for `</a>` after any Link conversion and fix opening/closing tag pairs.
