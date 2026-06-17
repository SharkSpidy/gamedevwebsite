# PixelForge Studios — Website

A multi-page React + TypeScript + Vite site for a fictional indie game
studio, styled with a strict 8-bit/16-bit retro aesthetic: sharp pixel
edges everywhere, no rounded corners, a CRT scanline overlay, and hard
offset "pixel shadows" instead of soft drop shadows.

## Tech stack

- React 18 + TypeScript + Vite
- react-router-dom for routing
- Tailwind CSS v4 (CSS-first config via `@theme` in `src/index.css`)
- Fonts: "Press Start 2P" (display/headings) and "VT323" (body/UI text),
  loaded from Google Fonts in `index.html`

## Getting started

```bash
# 1. Install dependencies
npm install

# 2. Start the dev server
npm run dev

# 3. Build for production
npm run build

# 4. Preview the production build locally
npm run preview
```

The dev server prints a local URL (typically http://localhost:5173).

## Design system

All design tokens live in `src/index.css` under the `@theme` block:

- Colors: `--color-void` (background black), `--color-crt` (phosphor
  green), `--color-purple` / `--color-purple-bright`, `--color-magenta`,
  `--color-amber`, `--color-paper` (off-white text). Tailwind
  automatically generates `bg-crt`, `text-crt`, `border-crt`, etc. from
  these.
- Fonts: `font-display` (Press Start 2P) for headings/UI labels,
  `font-body` (VT323) for paragraphs and form text.
- Global rules enforce `border-radius: 0`, `image-rendering: pixelated`
  on every image/SVG/canvas, and a fixed CRT scanline + vignette overlay
  (`src/components/ScanlineOverlay.tsx`).

## Signature feature: procedural pixel sprites

Since there's no shipped game art yet, every game cover, shop item, and
gallery frame is illustrated by a deterministic generated pixel sprite
(`src/utils/sprite.ts` + `src/components/PixelSprite.tsx`). Each sprite
is hashed from its own seed string (a game title, SKU, etc.), so the
same item always renders the same sprite, with no external images and
no copyright concerns. Swap in real artwork later by replacing
`<PixelSprite seed="..." />` with an `<img>` tag.

## Project structure

```
src/
  components/   Navbar, Footer, Logo, PixelButton, PixelPanel,
                 PixelSprite, ScanlineOverlay
  pages/         Home, Store, Gallery, Careers, Contact, NotFound
  data/          Mock data for games, shop items, jobs, gallery
  utils/         sprite.ts — procedural sprite generator
  index.css      Tailwind import + design tokens + global rules
  App.tsx        Route definitions + persistent layout
  main.tsx       Entry point, wraps App in BrowserRouter
```

## Notes for going further

- The Contact form and Careers "Apply" buttons are mocked: Contact sets
  local state instead of calling a real API, and Apply opens a
  `mailto:` link. Wire up a real backend or form service when ready.
- The Store cart is in-memory only (component state); there's no
  checkout flow or payment processing.
- Replace `PixelSprite` placeholders with real sprite sheets/screenshots
  as art comes in; the rest of the layout doesn't need to change.
