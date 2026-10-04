# Americanish — website prototype

A 6-page React prototype for [Americanish Berlin](https://www.instagram.com/american.ish.berlin) with a restrained
90s look: paper tones, condensed poster type, a slow announcement ticker and film-style polaroids. All marketing
content is framed in polaroids.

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
| `/story`      | Story         | Timeline told through polaroids, brand values        |
| `/goods`      | The Goods     | Filterable product/menu grid (Eats, Drinks, Merch)   |
| `/wall`       | Polaroids     | Corkboard gallery with lightbox (arrow keys, Esc)    |
| `/happenings` | Events        | Upcoming events with RSVP                            |
| `/contact`    | Contact       | Contact form, address, socials                       |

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
    Window.jsx        labelled panel for info boxes and forms
    Layout.jsx        ticker, nav, footer
    PageTitle.jsx
  pages/              Home, Story, Goods, Gallery, Happenings, Contact
  styles.css          theme tokens and all styles
```

Forms are front-end only for now. Hook them up to a backend or form service before launch.
