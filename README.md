# Maktabi

A warm, minimal bookstore **inventory & search** app. Customers search the shelves
by title, author, SKU, or ISBN, open a book to see where it lives in the store
(aisle + section), its rating, price, stock, and a link to Goodreads; staff sign in
to add, edit, and remove titles — pulling details straight from Goodreads/ISBN.

Built from a Claude Design handoff as a single **responsive** React app: a phone
layout with a floating bottom search + scan dock, and a desktop layout with a top
search header.

## Features

- **Live search** across title, author, SKU, and ISBN — results filter as you type.
- **Book detail** — cover, metadata line, in-store location pill (`Aisle N, Section`),
  star rating + Goodreads link, price, live stock count, synopsis, and ISBN/SKU.
- **Barcode scan (phone)** — live camera viewfinder with a "Simulate scan" fallback
  that jumps to a random title.
- **Staff mode** — PIN sign-in (`1234`) unlocks edit/remove controls on every cover,
  plus an add-book flow.
- **Add from Goodreads / ISBN** — paste a Goodreads link, an ISBN, or a title and the
  form auto-fills via the [Open Library](https://openlibrary.org) API.
- **Real cover art** from Open Library by ISBN, with a generated gradient cover as a
  graceful fallback.
- **Responsive** — phone layout below 720px (bottom docks), desktop above.

## Design system

| Token | Value |
| --- | --- |
| Brand green | `#14503C` (dark `#0F3C2D`) |
| Paper / surface | `#FAFAF7` · header `#FAFAF8` |
| Ink / muted | `#141412` / `#8A867B` |
| Rating gold | `#B98544` |
| UI type | Schibsted Grotesk |
| Codes | IBM Plex Mono |

## Getting started

```bash
npm install
npm run dev      # start the dev server
npm run build    # type-check + production build to dist/
npm run preview  # preview the production build
```

Requires Node 18+.

## Tech stack

- [React 18](https://react.dev) + [TypeScript](https://www.typescriptlang.org)
- [Vite](https://vitejs.dev)
- Open Library API for cover art and book lookups (no key required)

## Project structure

```
src/
  App.tsx              # top-level state machine (home / detail / scan / staff)
  data.ts              # seed inventory, sections, aisles, blurbs, page counts
  theme.ts             # design tokens + cover/style helpers
  openLibrary.ts       # cover preloading + Goodreads/ISBN lookup
  useIsPhone.ts        # responsive breakpoint hook
  types.ts
  components/
    Header.tsx         # logo + desktop search + staff button
    BookGrid.tsx       # shelf grid (with staff edit/remove overlays)
    BookCover.tsx      # image cover with gradient fallback
    Detail.tsx         # book detail page
    Scan.tsx           # camera scan (phone)
    StaffPin.tsx       # PIN keypad
    BookForm.tsx       # add / edit form with Goodreads fetch
    StaffDone.tsx      # confirmation
    SearchDock.tsx     # phone bottom dock (search + scan + add)
    StaffDock.tsx      # desktop staff dock (add book / sign out)
    icons.tsx
```

## Notes

- The staff PIN (`1234`) and add-book flow are a front-end demo — inventory lives in
  React state and resets on reload. Wire up a backend to persist.
- Cover images and book lookups call Open Library over the network; the gradient
  fallback covers display when a request is blocked or a title has no ISBN.
