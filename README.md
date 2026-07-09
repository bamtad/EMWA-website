# EMWA Website

The new digital platform for the **Ethiopian Media Women Association** (የኢትዮጵያ መገናኛ ብዙሃን ባለሙያ ሴቶች ማህበር) — built on the EMWA Brand Guidelines (Vol 01 · 2026).

## Run it

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # production build → dist/
```

## Stack

- **React 18 + Vite 5 + React Router 6** — no CSS framework; the design system is hand-built from the brand guidelines in `src/styles/tokens.css`.
- **Fonts:** Archivo (display) · Public Sans (body/UI) · Newsreader (editorial pull-quotes) · Noto Sans Ethiopic (Amharic).

## Where things live

| Path | What |
|---|---|
| `src/data/site.js` | **The information architecture.** Single source of truth: sections, sub-pages, descriptions. Drives nav, footer, breadcrumbs, search and every route. |
| `docs/INFORMATION-ARCHITECTURE.md` | Full IA & navigation document: sitemap, page specs, user journeys, URL rules, scalability plan. |
| `src/styles/tokens.css` | Brand design tokens — colors, type scale, motion curves, burgundy-tinted shadows. |
| `src/components/` | Header (dropdown nav, mobile drawer, search overlay), Footer, Logo, Icon system, Wave motif, Breadcrumbs. |
| `src/pages/` | Home (bespoke), SectionPage + SubPage (template-driven from the IA data). |

## Imagery

Every image slot renders **bespoke, generated brand artwork** (`src/components/Art.jsx`) drawn from the EMWA emblem's vocabulary — broadcast waves, microphone, the standing woman figure, quill, and an Ethiopian-geometric diamond field — in the burgundy/gold/blush palette. Same `seed` → same artwork, so slots are stable, always on-topic, and load instantly (no stock-photo dependency).

**To use real EMWA photography:** pass a `photo` URL to any `<Figure>` — it's rendered through the burgundy duotone treatment so photos and artwork read as one system. Example: `<Figure photo="/img/newsroom.jpg" seed="news" tone="burgundy" />`.

## Section layout archetypes

Each section declares a `layout` in `src/data/site.js`, and the section page renders a visually distinct body for it over a shared cinematic image hero — so no two sections look the same:

`editorial` (About, timeline) · `gallery` (Programs, alternating image rows) · `magazine` (News, featured + card grid) · `library` (Publications/Resources, filter rail + rows) · `agenda` (Events, date list) · `action` (Membership/Get Involved, benefits + steps) · `contact` (form + routed desks).

## Brand rules encoded in the code

- Heritage Blue `#1D5BA6` appears **only** inside the logo artwork — never as a UI color.
- Every shadow is tinted Burgundy-900, never neutral black.
- Motion: Standard 240ms `cubic-bezier(0.2,0,0,1)`; list staggers at 40ms capped at 5; `prefers-reduced-motion` collapses everything to 120ms opacity fades.
- Dark plum surfaces are reserved for *moments* (footer, quote band, section CTAs) — never whole pages.
