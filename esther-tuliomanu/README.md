# Esther Tuliomanu, The Holistic PT

Redesign concept for Esther Tuliomanu's page on Home Tutukaka. Esther is a holistic personal trainer, breathwork coach and long-time waka-ama paddler who owns CoreFitness Tutukaka in Northland, New Zealand.

Built with React and Vite. The animations are adapted from [React Bits](https://reactbits.dev): SplitText, BlurText, ScrollReveal, ScrollVelocity, CountUp, Magnet, SpotlightCard, CircularText, TiltedCard, RotatingText, ClickSpark, FadeContent, Waves, Stack and StarBorder. Lenis handles smooth scrolling.

## Sections

Hero, About, Body / Mind / Spirit, Services and prices, an interactive box-breathing guide, the CoreFitness weekly class timetable, testimonials, a studio gallery, the modality glossary, The Little House stay, and contact.

## Content

- Copy, prices, timetable, testimonials and glossary: `src/data.js`
- Photos: `public/img/`, from hometutukaka.nz and Esther's Instagram (@the.holisticpt)
- The weekly timetable comes from the studio's class board and recent Instagram posts. Check it with Esther before going live.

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
