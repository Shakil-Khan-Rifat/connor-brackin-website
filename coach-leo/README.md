# Body by Coach Leo, redesign

Redesign concept for [bodybycoachleo.com](https://bodybycoachleo.com/), the site of Master Trainer Leo, a Chicago personal trainer with 25+ years of experience. It keeps the live site's content, logo, photos, colours (gym black `#101410`, Leo red `#CF091A`, white) and type (Oswald + DM Sans), on a single animated page.

Built with React and Vite. GSAP ScrollTrigger runs the pinned horizontal service scroller and the scroll-drawn step line; Motion handles the rest. Animations are adapted from [React Bits](https://reactbits.dev): SplitText, BlurText, ScrollReveal, ScrollVelocity, CountUp, Magnet, SpotlightCard, CircularText, TiltedCard, RotatingText, DecryptedText, GlareHover, StarBorder, Squares, Embers and ClickSpark. Lenis handles smooth scrolling.

## Sections

Preloader, hero, marquee, services (pinned horizontal scroll; each card opens a full detail sheet with that service page's copy), about, certifications & experience (with Leo's trainer flyer and 2009 certificate in a viewer), 3 steps, the 10-point life-long health plan (each point expands into the "What a Trainer Can Do for You" text, with both benefit flyers viewable), why choose Coach Leo (two tabs), "Younger Forever" photo rows, Google reviews, call to action, contact form with an embedded map, and footer.

## Content

- All copy: `src/data.js`, taken from the ten pages of the live site and the text on Leo's flyer and certificate
- Logo and photos: `public/img/`, downloaded from the live site
- The form opens the visitor's email app addressed to mastertrainerleo@gmail.com. Connect it to a form service before going live.

## Run locally

```
npm install
npm run dev
```

## Build

```
npm run build
```

The build goes to `dist/` and uses a relative base, so it can be served from any subpath. The page is marked `noindex` while it is a concept.
