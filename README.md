# ART VAULT — Digital Art Gallery

An interactive gallery for the digital artwork of Phantom (Phantom Artz): browse, filter by
category, search, sort, collect favourites and view each piece fullscreen.

Built with React 19, TypeScript, Vite, Tailwind CSS v4 and Motion. Fonts are self-hosted
(`@fontsource`); the app makes no network requests at runtime.

## Run

```
npm ci
npm run dev
```

## Build

```
npm run build     # type-checks, then writes a static site to dist/
npm run preview
```

`vite.config.ts` uses `base: './'`, so `dist/` can be served from any sub-folder.

## Routes (hash based)

| Hash | View |
| --- | --- |
| `#/` | Index / cover |
| `#/gallery` | Gallery. Query: `cat=<slug>`, `q=<text>`, `sort=curated\|az\|za\|tall\|wide`, `fav=1` |
| `#/work/<id>` | Fullscreen viewer (← → to browse, Esc to close) |
| `#/artist` | About the artist |

## Structure

```
public/art/        artwork (<id>.webp, <id>-sm.webp) and the portrait
src/data/          typed content: artworks, artist, gallery query/filter logic
src/hooks/         hash router, collected store (localStorage), dialog, media query
src/components/    Header, Footer, ArtCard, ArtImage, Lightbox, shapes, reveals
src/views/         Home, Gallery, Artist, NotFound
```

To add a piece: drop `<id>.webp` and `<id>-sm.webp` into `public/art/` and add one line to
`src/data/artworks.ts`.
