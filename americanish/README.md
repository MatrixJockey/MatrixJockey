# Americanish — website prototype

A 6-page React prototype for [Americanish Berlin](https://www.instagram.com/american.ish.berlin) with a restrained
90s look: paper tones, condensed poster type, a slow announcement ticker and film-style polaroids. All marketing
content is framed in polaroids, with a 3D layer built on three.js (react-three-fiber).

## Run it

```bash
npm install
npm run dev      # local dev server
npm run build    # static build in dist/ (works from any folder, uses hash routing)
```

## Brand

The look follows the American-ish brand guide (colours, type, wordmark rules). What the site takes from it, and
what is still a stand-in (the typeface, the logo files, the illustrations), is listed in [BRAND.md](BRAND.md).

## 3D

- **Home**: three polaroids floating in 3D. Drag to turn them, hover to lift one, click to open its page.
- **Polaroids**: a 3D carousel. Drag, swipe or use the arrows to spin it; click a photo to open it.
- **Everywhere**: flat polaroids tilt towards the mouse.

The 3D code is loaded only on those pages, and falls back to the flat layout when WebGL is
unavailable or the visitor has turned on reduced motion.

## Shop

Merch is sold through Stripe Checkout (`/shop`). The cart is kept in the visitor's browser;
payment happens on Stripe's hosted page. A small Node API in `server/` lists the products
from Stripe, creates checkout sessions and records paid orders (Stripe webhook). It runs in
demo mode, with sample products and checkout disabled, until `STRIPE_SECRET_KEY` is set.
Tests (`cd server && npm test`) run against Stripe's `stripe-mock`.
Setup is in [deploy/README.md](deploy/README.md).

## Deploy

The site ships as a Docker image (nginx) behind Caddy for HTTPS, and runs on its own
DigitalOcean droplet. See [deploy/README.md](deploy/README.md).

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
  three/              3D scenes: hero, carousel, 3D polaroid, textures
  styles.css          theme tokens and all styles
deploy/               nginx and Caddy config, droplet cloud-init, doctl script
Dockerfile, docker-compose.yml
```

Forms are front-end only for now. Hook them up to a backend or form service before launch.
