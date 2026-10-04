# Americanish — website prototype

A 6-page React prototype for [Americanish Berlin](https://www.instagram.com/american.ish.berlin) with a 90s theme
(Memphis patterns, Win95 windows, a scrolling ticker, a hit counter). All marketing content is framed in polaroids.

## Run it

```bash
npm install
npm run dev      # local dev server
npm run build    # static build in dist/ (works from any folder, uses hash routing)
```

## Pages

| Route         | Page          | What's on it                                         |
| ------------- | ------------- | ---------------------------------------------------- |
| `/`           | Home          | Polaroid hero stack, intro, highlights, hours, newsletter |
| `/story`      | Our Story     | Timeline told through polaroids, brand values        |
| `/goods`      | The Goods     | Filterable product/menu grid (Eats, Drinks, Merch)   |
| `/wall`       | Polaroid Wall | Corkboard gallery with lightbox (arrow keys, Esc)    |
| `/happenings` | Happenings    | Upcoming events with RSVP                            |
| `/contact`    | Holla         | Contact form, address, socials                       |

## Swapping in real content

All copy, products, events and photos live in **`src/content.js`**. Every polaroid accepts either:

- `photo: 'photos/opening-night.jpg'` — a real image (put files in `public/photos/`), or
- `scene: 'diner'` — one of the illustrated placeholders (`sunset`, `diner`, `cassette`, `skyline`,
  `palms`, `neon`, `boombox`, `roadtrip`, `tv`).

Photos "develop" from dark grey the first time they scroll into view.

## Structure

```
src/
  content.js          all site copy and data
  components/
    Polaroid.jsx      polaroid frame (tape, tilt, develop effect)
    Scene.jsx         SVG placeholder illustrations
    Window.jsx        Win95-style panel
    Layout.jsx        ticker, nav, footer, visitor counter
    PageTitle.jsx
  pages/              Home, Story, Goods, Gallery, Happenings, Contact
  styles.css          theme tokens and all styles
```

Forms are front-end only for now. Hook them up to a backend or form service before launch.
