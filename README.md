<div align="center">

# Rent a Baby

**A babysitting request board where families post sitting requests and sitters browse, swipe and save the ones that fit.**

[![CI](https://github.com/RainulHakim/SitABaby/actions/workflows/ci.yml/badge.svg)](https://github.com/RainulHakim/SitABaby/actions/workflows/ci.yml)
[![Live](https://img.shields.io/badge/live-rentababy.vercel.app-e8644a)](https://rentababy.vercel.app)
![React](https://img.shields.io/badge/React-19-61DAFB?logo=react&logoColor=black)
![TypeScript](https://img.shields.io/badge/TypeScript-5.9-3178C6?logo=typescript&logoColor=white)
![Supabase](https://img.shields.io/badge/Supabase-Postgres%20%2B%20RLS-3ECF8E?logo=supabase&logoColor=white)
[![License: MIT](https://img.shields.io/badge/license-MIT-blue)](LICENSE)

[**Live demo**](https://rentababy.vercel.app)

<img src="docs/screenshot-desktop.png" alt="Rent a Baby desktop browse view" width="640">
&nbsp;
<img src="docs/screenshot-mobile.png" alt="Rent a Baby mobile browse view" width="190">

</div>

## Features

- **Two ways to browse.** A filterable grid, or a swipe deck with spring physics. Drag on touch, use buttons, or press ← / → on a keyboard. Right saves, left skips.
- **Search and filters** by city, maximum age, hourly rate, availability and personality tags.
- **Post a request in a guided flow.** Includes an in-browser photo crop (960 × 1200) and WebP compression, with an optional full-photo blur.
- **No accounts.** Each post gets a random ownership token stored in the browser, and the database only allows edits and deletes from that token.
- **Saved requests, shareable detail pages, reporting**, and a tuned light/dark theme that respects reduced-motion settings.

## How it works

### One data interface, two backends

`src/lib/data.ts` defines a single `DataAdapter` interface with two implementations:

| Mode            | When                                     | Storage                                         |
| --------------- | ---------------------------------------- | ----------------------------------------------- |
| **Demo mode**   | No `VITE_SUPABASE_*` variables are set   | `localStorage` in this browser only             |
| **Shared mode** | Supabase URL and anon key are configured | Postgres table + public `listing-photos` bucket |

The UI never knows which one it's using. If Supabase is configured but unreachable, the app shows an error with a retry. It never silently falls back to a separate local dataset.

### Ownership without accounts

```mermaid
sequenceDiagram
  participant B as Browser
  participant S as Supabase (RLS)
  B->>B: crypto.randomUUID() → owner token (kept in localStorage)
  B->>S: INSERT listing, header x-owner-token
  B->>S: UPDATE/DELETE listing, header x-owner-token
  S-->>S: RLS policy: token header must match row
  S-->>B: allowed only for the original browser
```

Column-level grants stop anonymous clients from ever **reading** `owner_token`, and row-level security limits update and delete to the matching token.

### Honest about limits

- Revealing contact details is a UX privacy step, **not access control**. Listings are public and unverified.
- Losing browser data means losing edit access. There is no account recovery.
- Reports are private rows for project admins to review in Supabase. There is no moderation UI yet.

## Tech stack

**Frontend:** React 19, React Router 7 (route-level code splitting), Tailwind CSS v4, Framer Motion, Lucide<br/>
**Backend:** Supabase (Postgres, row-level security, Storage) via `@supabase/supabase-js`<br/>
**Quality:** TypeScript (strict), ESLint, Prettier, Vitest, Playwright (desktop + 360px mobile flows), GitHub Actions<br/>
**Hosting:** Vercel or Netlify, with SPA fallbacks configured for both

## Getting started

Requires **Node 20.19+ or 22.12+**.

```bash
npm install
npm run dev
```

With no environment variables, the app runs in **demo mode**: everything you post is stored in your browser.

### Connect Supabase (optional)

1. Create a Supabase project and run [`supabase/schema.sql`](supabase/schema.sql) in the SQL editor. It creates the listings and reports tables, indexes, the photo bucket and the access policies.
2. Copy `.env.example` to `.env` and set:

   ```bash
   VITE_SUPABASE_URL=https://<project>.supabase.co
   VITE_SUPABASE_ANON_KEY=<public anon key>   # never the service-role key
   ```

3. Restart the dev server. On a host like Vercel, set both variables **before building**.

## Scripts

| Command             | Purpose                                                              |
| ------------------- | -------------------------------------------------------------------- |
| `npm run dev`       | Vite development server                                              |
| `npm run build`     | Strict TypeScript check and production bundle                        |
| `npm run preview`   | Serve the production build locally                                   |
| `npm test`          | Unit tests: persistence, ownership, filtering and privacy validation |
| `npm run test:e2e`  | Playwright flows on desktop and 360px mobile (uses installed Chrome) |
| `npm run lint`      | ESLint (TypeScript + React Hooks rules)                              |
| `npm run format`    | Prettier                                                             |
| `npm run og:render` | Regenerate the social card PNG from its SVG source                   |

## Project structure

```
src/
  main.tsx              entry point: router, motion config, store provider
  App.tsx               app shell: theme, routes, lazy-loaded pages
  components/
    layout/             SiteHeader, SiteFooter, BottomNav
    Card.tsx, Dialog.tsx
  lib/
    data.ts             DataAdapter interface + localStorage and Supabase adapters
    image.ts            in-browser crop, WebP compression and blur
    store.ts            store context + useStore hook
    StoreProvider.tsx   listings, saved items, toasts
  pages/                Browse, Post, Detail, Collection, Info (route-split)
supabase/
  schema.sql      tables, indexes, storage bucket, RLS + column grants
tests/            Playwright flows and fixtures
public/           favicon, social card, photo fallback
```

## License

[MIT](LICENSE) © Rainul Hakim
