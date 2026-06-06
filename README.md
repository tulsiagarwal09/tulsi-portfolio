# Tulsi Agarwal — Portfolio

A single-page portfolio for a Strategic Program Manager. Dark navy theme with a
bioluminescent glowing-orange accent, bold sans-serif type, and smooth
scroll-reveal animations.

## Stack

- **Next.js 14** (App Router)
- **Tailwind CSS 3**
- **Framer Motion** — scroll reveals, count-up stats, expandable cards, animated timeline
- **Plus Jakarta Sans** via `next/font`

## Sections

1. Sticky navigation (avatar + name, links, glowing "Download Resume" CTA)
2. Hero — "I scale organizations and build the narratives that drive them."
3. Numbers That Matter — animated count-up stat grid
4. Core Contributions — 4 cards that expand into a modal
5. My Story — animated vertical scroll timeline
6. The Toolkit — grouped skill pills
7. Footer — "Let's build something scalable." + social links

## Getting started

```bash
npm install
npm run dev
```

Open http://localhost:3000

## Customize

- **Resume download:** drop your PDF at `public/Tulsi_Agarwal_CV.pdf`
  (the nav button links to `/Tulsi_Agarwal_CV.pdf`).
- **Profile photo:** the nav avatar currently shows the initials "TA".
  To use a photo, replace the inner `<span>` in `components/Navbar.jsx`
  with a `next/image` pointing at a file in `public/`.
- **Contact links:** edit `EMAIL` and `LINKEDIN` in `components/Footer.jsx`.
- **Colors:** tweak the `navy` / `ember` palettes in `tailwind.config.js`.

## Build

```bash
npm run build
npm start
```
