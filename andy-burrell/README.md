# Andy Burrell, B Real Foodie

Website for Andy Burrell, an Austin sportscaster turned chef. He was on Season 1 of Netflix's Easy-Bake Battle, hosts the Rel8table podcast, and works as a personal trainer and nutritionist.

Built with React and Vite. The animations are adapted from [React Bits](https://reactbits.dev): SplitText, BlurText, ScrollVelocity, ScrollReveal, CountUp, Magnet, SpotlightCard, CircularText, TiltedCard, RotatingText and ClickSpark. Lenis handles smooth scrolling.

## Content

- Site copy, links, career timeline, menu and podcast guests: `src/data.js`
- Photos: `public/ig/`, taken from Andy's Instagram (@brealfoodie)

## Run locally

```
npm install
npm run dev
```

## Build

```
npm run build
```

The build goes to `dist/` and uses a relative base, so it can be served from any subpath. GitHub Pages serves it from the `gh-pages` branch.
