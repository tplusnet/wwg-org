# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project

Marketing and informational website for **"The World with God"** — a book by Hyung Ho Lee. Drives book purchases, mission awareness, and donations. Available in English, Korean, and Spanish.

## Stack

- **Astro 5** — static site generator, i18n routing built-in
- **Tailwind CSS 3** — utility classes via `@astrojs/tailwind`
- **CSS custom properties** — Lumen theme tokens in `src/styles/tokens.css`
- **PayPal donate links** — no backend, pure URL-based

## Commands

```bash
npm install        # install deps (first time)
npm run dev        # dev server at localhost:4321
npm run build      # production build → dist/
npm run preview    # preview built site
```

## i18n Architecture

Three replicated pages: `/en/`, `/ko/`, `/es/`. Root `/` redirects to `/en/`.

- **Translations**: `src/i18n/en.ts`, `ko.ts`, `es.ts` — all keyed against the `Translations` type exported from `en.ts`
- **Helper**: `t(lang)` from `src/i18n/index.ts` returns the correct translation object
- Each page (`src/pages/en|ko|es/index.astro`) imports translations and passes them as props to components

## Configuration (update before launch)

All placeholder values live in **`src/config/links.ts`**:
- `bookLinks` — 5 book format purchase URLs
- `swagLinks` — 6 Threadless.com product URLs
- `paypalEmail` — PayPal account email for donation links
- `youtubeVideoId` — YouTube video ID for the theme song

## Site Sections

| Section | Component | Anchor |
|---|---|---|
| Nav (masthead + language switcher) | `Nav.astro` | — |
| Hero (quote-led, CSS book cover) | `Hero.astro` | — |
| Buy the Book (5 formats) | `BookVersions.astro` | `#book` |
| Mission | `MissionSection.astro` | `#mission` |
| Theme Song (YouTube embed) | `ThemeSong.astro` | `#song` |
| Swag (Threadless links) | `SwagSection.astro` | `#swag` |
| Donate ($10–$500 PayPal) | `DonateSection.astro` | `#donate` |
| Footer (mission statement) | `Footer.astro` | — |

## Design System

Hallmark / Lumen theme. All colors via `var(--color-*)`, spacing via `var(--space-*)`. No inline hex values.

- **Display font**: Instrument Serif (EN/ES), Noto Serif KR (KO)
- **Body font**: Noto Sans / Noto Sans KR (multilingual)
- **Accent**: warm amber `oklch(60% 0.130 52)`
- **Paper**: ivory `oklch(98% 0.008 85)`

## Assets

- Book cover image: `public/images/book-cover.jpg` (replace the CSS placeholder in `Hero.astro`)
- Swag images: `public/images/swag/{id}.jpg` for tee, hoodie, mug, tote, poster, cap
