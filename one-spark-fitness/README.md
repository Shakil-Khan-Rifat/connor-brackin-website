# One Spark Fitness, redesign

Redesign concept for [onesparkfitness.com](https://www.onesparkfitness.com/), the group fitness studio of sisters Rae Leap and Jolie Martinez in Phoenixville, PA. It keeps the live site's content, logo, photos and colours (teal `#5FC0B6`, orange `#FC8C04`, navy `#20455E`) and a DIN-style condensed display face (Barlow Condensed, with Barlow and Fahkwang).

Built with React and Vite. GSAP ScrollTrigger runs the pinned horizontal class scroller and scroll-scrubbed text; Motion handles the rest. Animations are adapted from [React Bits](https://reactbits.dev): SplitText, BlurText, ScrollReveal, ScrollVelocity, RotatingText, CountUp, Magnet, SpotlightCard, TiltedCard, CircularText, StarBorder, GlareHover, ClickSpark, DecryptedText, CurvedLoop, FlowingMenu, Masonry and Particles (as a spark field). Lenis handles smooth scrolling.

## Pages

Hash-routed, with an orange and teal curtain between pages:

- **Home**: spark hero with the sisters, class marquee, philosophy, Embrace the Spark, pinned class scroller, Take A Look video panel, memberships, challenge and owners teasers, app download, call to action
- **About**: welcome, Two Sisters One Passion, Why OSF timeline, Rae and Jolie, instructors (bio drawers), group classes
- **Plans & Pricing**: the three memberships with their MindBody purchase links, plus the rates from the printed schedule
- **12 Week Challenge**: stats, the three pillars as stacking cards, how it works, client transformations gallery with a lightbox
- **Book A Class**: first class free, the studio's live MindBody schedule widget, the weekly lineup, every class description
- **Contact**: the studio's LeadConnector form, contact details, map, searchable FAQ
- **Privacy Policy**

## Content

- All copy: `src/data.js`, taken from the live site's pages and from the studio's printed schedule and class-description sheets shown on its Contact page
- Logo and photos: `public/img/`, downloaded from the live site (the logo is cut from the schedule sheet, the sharpest copy on the site)
- Booking, purchases, the contact form, the member video library and the app links all point to the studio's existing MindBody, LeadConnector and app store accounts
- The weekly lineup comes from the printed schedule and may be out of date; the live MindBody widget above it is the source of truth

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
