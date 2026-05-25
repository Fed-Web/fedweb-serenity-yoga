# Serenity Yoga

A serene, modern landing page for a yoga studio — built with Vite + TypeScript and zero runtime dependencies.

## Features

- Plain TypeScript components (functions returning HTML strings)
- CSS custom properties for the entire design system
- Lavender / cream / coral palette inspired by wellness brands
- Animated SVG ribbons (curved running text), floating avatar bubbles, accordion FAQ
- Sticky nav with mobile drawer, keyboard accessible
- Reveal-on-scroll animations powered by IntersectionObserver
- Respects `prefers-reduced-motion`

## Stack

- Vite 5
- TypeScript 5 (strict)
- No frameworks, no UI libs

## Scripts

```bash
npm install
npm run dev      # start dev server on :5174
npm run build    # type-check + production build
npm run preview  # preview the build
```

## Structure

```
src/
├── behaviors/      # interactive logic (nav, reveal, faq)
├── components/     # pure HTML-string components
├── config/         # site-wide constants
├── data/           # content (faq, classes, trainers, ...)
├── styles/         # tokens, base, components, sections, effects
├── types/          # shared types
└── utils/          # dom helpers, icons
```

## Design tokens

Colors, type scale, spacing, radii, shadows, motion — all defined in `src/styles/tokens.css`. Tweak there and the entire UI follows.

Photography is loaded from Unsplash (CDN) for layout demos. Replace with your own assets in `src/data/*.ts`.
