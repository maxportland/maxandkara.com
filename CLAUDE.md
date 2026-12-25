# CLAUDE.md

Personal site for Max & Kara to share virtual cards (starting with an annual Christmas card).
See `README.md` for the user-facing guide.

## Stack

Vite 8 + React 19 + TypeScript + Tailwind CSS v4 (via `@tailwindcss/vite`, no `tailwind.config`),
React Router 7 (`BrowserRouter`), linted with oxlint. Static SPA — no backend.

## Commands

- `npm run dev` — dev server on http://localhost:5173
- `npm run build` — `tsc -b && vite build`; run this to type-check after changes
- `npm run lint` — oxlint; keep it at zero warnings

## Architecture

- **Content is data, not markup.** All card text and photo paths live in `src/content/cards.ts`,
  typed by `src/content/types.ts`. Components render whatever is there. When asked to change card
  wording or photos, edit `cards.ts` — don't hardcode content in components.
- Card photos live in `public/cards/<slug>/` and are referenced as `/cards/<slug>/<file>`.
  A `CardPhoto` without `src` renders a placeholder (`src/components/Photo.tsx`).
- Routes (`src/App.tsx`): `/` redirects to the newest card (`cards[0]`), `/cards` → `Home` (card list),
  `/cards/:slug` → `CardPage`, `*` → `NotFound`.
- `CardPage` shows `Envelope` until opened, then the themed card. `?open` skips the envelope.
- Gallery Polaroids are buttons that open `Lightbox.tsx` (native `<dialog>`: Esc/backdrop close,
  ←/→ keys, arrow buttons, swipe). Gallery images lazy-load; the cover does not.
- Each card has a `theme`; only `christmas` exists (`ChristmasCard.tsx`). A new occasion means
  adding to `CardTheme` and a new component, then choosing it by theme in `CardPage`.

## Conventions

- Style with Tailwind utilities. Design tokens (colors `cream`, `paper`, `ink`, `berry`, `pine`,
  `gold`; fonts `font-serif` Fraunces, `font-sans` Inter, `font-script` Caveat) are in the
  `@theme` block of `src/index.css`. Use those instead of new arbitrary colors.
- Keyframe animations and envelope transitions live in `src/index.css`; anything animated must
  be disabled under `prefers-reduced-motion`.
- Relative imports include the `.tsx`/`.ts` extension; type-only imports use `import type`.
- Must work at phone width (~390px) with no horizontal scroll.
- Avoid impure calls (`Math.random`, `Date.now`) during render — oxlint flags them; use a lazy
  `useState` initializer instead (see `Snowfall.tsx`).

## Current state

The Christmas 2026 card (`christmas-2026`) has placeholder text and no photos. Max will supply
real content to replace it.
