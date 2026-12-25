# maxandkara.com

A small website where Max & Kara share virtual cards — starting with our annual Christmas card.

Built with [Vite](https://vite.dev), [React](https://react.dev), [TypeScript](https://www.typescriptlang.org)
and [Tailwind CSS](https://tailwindcss.com).

## Getting started

Requires Node.js 22 or later.

```sh
npm install
npm run dev
```

Then open http://localhost:5173.

| Command           | What it does                                        |
| ----------------- | --------------------------------------------------- |
| `npm run dev`     | Start the dev server with live reload               |
| `npm run build`   | Type-check and build the production site to `dist/` |
| `npm run preview` | Serve the production build locally                  |
| `npm run lint`    | Lint the code with oxlint                           |

## Pages

| URL                       | Page                                                     |
| ------------------------- | -------------------------------------------------------- |
| `/`                       | Redirects to the newest card (`cards[0]`)                |
| `/cards`                  | A list of every card                                     |
| `/cards/<slug>`           | A card: opens on a sealed envelope, tap the seal to open |
| `/cards/<slug>?open`      | The same card, skipping the envelope animation           |
| `/analytics`              | Opens the private Vercel Web Analytics dashboard          |

### Visitor analytics

Open [Analytics](https://maxandkara.com/analytics) with a Vercel account that has access to the
project. Use the Visitors tab and Country panel for unique visitor counts by country.
The site uses the Vercel React component for page loads and client-side navigation.

For a state breakdown, select **Events → VisitorState → state**. The code combines country
and region, such as `US-FL` for Florida. Vercel estimates the region from the visitor’s network,
so VPNs and mobile networks can affect accuracy. Each full page load with a known region
sends one event. Use unique visitors for audience size, since refreshing also sends an event.
The lookup skips local development and requires no separate database.

To see page views grouped by anonymous visitor ID and country over the past 24 hours, run
`npm run analytics:visitors` from this linked project while signed in to the Vercel CLI.
The query requests up to 100 groups per time bucket. Vercel rotates IDs daily, so someone
visiting on two different days can appear twice. See [Vercel Web Analytics](https://vercel.com/docs/analytics).

## Editing a card

All card content lives in **`src/content/cards.ts`**. Each card has:

- **`envelope`** — the "To" line written on the envelope
- **`cover`** — greeting, subtitle and the main cover photo
- **`letter`** — salutation, paragraphs, sign-off and signatures
- **`highlights`** — short "This year" tiles (any number; remove them all to hide the section)
- **`gallery`** — Polaroid-style photos with captions (remove them all to hide the section)

The shape of a card is defined in `src/content/types.ts`.

### Adding photos

1. Put the image in `public/cards/<slug>/`, e.g. `public/cards/christmas-2026/cover.jpg`.
2. Set the photo's `src` to the path without `public`, e.g. `src: '/cards/christmas-2026/cover.jpg'`.
3. Give it a short `alt` description for screen readers.

A photo with no `src` shows a placeholder frame. Resize large photos before adding them
(around 2000px on the long edge is plenty).

### Adding a new card

Add a new entry to the top of the `cards` array (newest first) with a unique `slug`.
It appears on the home page and at `/cards/<slug>`.

Cards currently use the `christmas` theme (`src/components/ChristmasCard.tsx`). A card for a
different occasion needs a new theme added to `CardTheme` and a matching component.

## Project structure

```
public/
  cards/<slug>/          Photos for each card
src/
  content/
    cards.ts             All card content  ← edit this
    types.ts             Card data types
  components/
    ChristmasCard.tsx    The opened Christmas card layout
    Envelope.tsx         Sealed envelope with opening animation
    Photo.tsx            Photo, or a placeholder when no src is set
    Snowfall.tsx         Falling snow background
    SiteHeader.tsx       Header shown on every page
  pages/
    Home.tsx             Card list
    CardPage.tsx         A single card (envelope → card)
    NotFound.tsx         404 page
  index.css              Tailwind setup, theme colors/fonts, animations
```

Colors and fonts are defined in the `@theme` block in `src/index.css`.

## Deploying

Hosted on Vercel (project `maxandkara-com`, team Ruckus Workshop) at https://maxandkara.com.
The project is connected to this GitHub repo: every push to `main` deploys to production and
pushes to other branches get preview URLs.

The site uses client-side routing, so `vercel.json` rewrites every path to `index.html` —
that's what makes direct links like `/cards/christmas-2026` work.
