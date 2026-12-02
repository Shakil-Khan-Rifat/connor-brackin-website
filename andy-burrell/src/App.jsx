import { useEffect } from 'react'
import Lenis from 'lenis'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import SplitText from './bits/SplitText.jsx'
import BlurText from './bits/BlurText.jsx'
import { CircularText, CountUp, Magnet, ScrollReveal, ScrollVelocity, SpotlightCard } from './bits/misc.jsx'
import { ClickSpark, RotatingText, TiltedCard } from './bits/extra.jsx'
import { career, crawl, episodes, links, menu, stats } from './data.js'

const img = (name) => `${import.meta.env.BASE_URL}ig/${name}`

function useSmoothScroll() {
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const lenis = new Lenis({ lerp: 0.11 })
    lenis.on('scroll', ScrollTrigger.update)
    const tick = (t) => lenis.raf(t * 1000)
    gsap.ticker.add(tick)
    gsap.ticker.lagSmoothing(0)
    return () => {
      gsap.ticker.remove(tick)
      lenis.destroy()
    }
  }, [])
}

function Nav() {
  return (
    <header className="nav">
      <a className="nav-mark" href="#top" aria-label="Andy Burrell, back to top">
        <img src={img('avatar.jpg')} alt="" width="36" height="36" />
        <span>Andy Burrell</span>
      </a>
      <nav aria-label="Sections">
        <a href="#story">Story</a>
        <a href="#kitchen">Kitchen</a>
        <a href="#rel8table">Rel8table</a>
        <a href="#training">Training</a>
      </nav>
      <a className="btn btn-small btn-gold" href={links.dm} target="_blank" rel="noreferrer">
        Message Andy
      </a>
    </header>
  )
}

function Hero() {
  return (
    <section className="hero" id="top">
      <div className="hero-grid">
        <div className="hero-copy">
          <p className="on-air">
            <span className="on-air-dot" aria-hidden="true" />
            On air from Austin, Texas
          </p>
          <h1 className="hero-title">
            <SplitText as="span" className="ht-line" text="Sportscaster" scroll={false} delay={0.15} stagger={0.035} />
            <SplitText as="span" className="ht-line ht-gold" text="turned chef." scroll={false} delay={0.55} stagger={0.035} />
          </h1>
          <BlurText
            className="hero-lede"
            immediate
            delay={1.1}
            stagger={0.03}
            text="Andy Burrell played college football, called games from the booth, and then took over his own kitchen. Now he cooks his mom's classics and other killer dishes, hosts the Rel8table podcast, and trains clients as a personal trainer and nutritionist."
          />
          <div className="hero-ctas">
            <Magnet strength={6}>
              <a className="btn btn-gold" href={links.youtube} target="_blank" rel="noreferrer">
                Watch Rel8table
              </a>
            </Magnet>
            <a className="btn btn-ghost" href={links.instagram} target="_blank" rel="noreferrer">
              Cook along on Instagram
            </a>
          </div>
        </div>

        <div className="hero-frame">
          <div className="monitor">
            <img src={img('p2023.jpg')} alt="Andy Burrell in a canvas apron, serving sweet potato fries with tongs" />
            <div className="chyron" role="presentation">
              <span className="chyron-name">ANDY BURRELL</span>
              <span className="chyron-sub">
                Now cooking: <RotatingText texts={['mom’s classics', 'steak and potato', 'queso', 'game-day eats']} />
              </span>
            </div>
          </div>
          <CircularText className="netflix-badge" text="NETFLIX’S EASY-BAKE BATTLE ✦ SEASON ONE ✦ " duration={22}>
            <span className="badge-core">S1</span>
          </CircularText>
        </div>
      </div>
      <div className="crawl" aria-label="Headlines">
        <span className="crawl-tag">Latest</span>
        <ScrollVelocity items={crawl} baseVelocity={55} separator="✦" />
      </div>
    </section>
  )
}

function Story() {
  return (
    <section className="story" id="story">
      <div className="wrap">
        <ScrollReveal
          className="story-lead"
          text="From the press box to the stovetop, Andy has always been telling stories. These days they come with seconds."
        />
        <div className="story-grid">
          <div className="story-photo">
            <TiltedCard src={img('p2024.jpg')} alt="Andy carving brisket in a floral shirt" caption="Brisket night" position="50% 30%" />
          </div>
          <ol className="quarters">
            {career.map((c) => (
              <li key={c.q} className="quarter">
                <span className="q-num">{c.q}</span>
                <div>
                  <h3>{c.title}</h3>
                  <p>{c.body}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>

        <div className="scoreboard" role="list" aria-label="By the numbers">
          {stats.map((s) => (
            <div className="score" role="listitem" key={s.label}>
              <span className="score-val">
                {s.text ? s.text : <CountUp to={s.value} decimals={s.decimals || 0} suffix={s.suffix || ''} />}
              </span>
              <span className="score-label">{s.label}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

function Kitchen() {
  return (
    <section className="kitchen" id="kitchen">
      <div className="wrap">
        <div className="kitchen-head">
          <SplitText as="h2" className="section-title" text="Tonight’s menu" splitBy="words" stagger={0.08} />
          <p className="kitchen-intro">
            Andy learned to cook standing next to his mom. His kitchen still runs on her rules: big flavors, generous
            plates, and nobody leaves hungry.
          </p>
        </div>

        <div className="kitchen-grid">
          <div className="menu-card">
            <p className="menu-house">The B Real Foodie kitchen</p>
            <ul className="menu-list">
              {menu.map((m) => (
                <li key={m.name}>
                  <div className="menu-line">
                    <span className="menu-name">{m.name}</span>
                    <span className="menu-dots" aria-hidden="true" />
                    <span className="menu-tag">{m.tag}</span>
                  </div>
                  <p>{m.note}</p>
                </li>
              ))}
            </ul>
            <a className="text-link" href={links.instagram} target="_blank" rel="noreferrer">
              See the full recipes on Instagram
            </a>
          </div>

          <div className="kitchen-photos">
            <TiltedCard className="kp-a" src={img('r-food.jpg')} alt="Andy wearing a shirt that reads My Queso is Off the Chain, chopping onions" caption="Queso prep" position="50% 40%" />
            <TiltedCard className="kp-b" src={img('r-fritter.jpg')} alt="Golden rolls frying in a cast-iron skillet with a thermometer" caption="Cast iron, 350°" position="50% 70%" />
            <TiltedCard className="kp-c" src={img('p2022.jpg')} alt="Andy laughing while slicing an avocado over a cutting board" caption="Avocado on everything" position="50% 25%" />
          </div>
        </div>
      </div>
    </section>
  )
}

function Rel8table() {
  return (
    <section className="rel8" id="rel8table">
      <div className="wrap rel8-grid">
        <div className="rel8-side">
          <div className="rel8-photo">
            <img src={img('r-mic.jpg')} alt="Andy waving behind a studio microphone" />
          </div>
          <h2 className="rel8-title">Rel8table</h2>
          <p className="rel8-intro">
            Andy’s podcast. Long conversations with athletes, coaches, doctors and travelers about the moments that
            shaped them, told the way you’d tell them over dinner.
          </p>
          <Magnet strength={7}>
            <a className="btn btn-gold" href={links.youtube} target="_blank" rel="noreferrer">
              Watch episodes on YouTube
            </a>
          </Magnet>
        </div>

        <ul className="episodes">
          {episodes.map((e) => (
            <li key={e.guest}>
              <SpotlightCard className="episode">
                <a href={e.href || links.youtube} target="_blank" rel="noreferrer">
                  <span className="ep-guest">{e.guest}</span>
                  <span className="ep-note">{e.note}</span>
                </a>
              </SpotlightCard>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}

function Training() {
  return (
    <section className="training" id="training">
      <div className="wrap training-grid">
        <div className="training-copy">
          <SplitText as="h2" className="section-title" text="Cook it. Then earn it." splitBy="words" stagger={0.08} />
          <p>
            Andy is a personal trainer and nutritionist, and he never treated the kitchen and the gym as
            opposites. He eats the queso, then he goes to leg day. His coaching is built the same way: food you
            actually want to eat, and training you can stick with.
          </p>
          <ul className="training-points">
            <li>One-on-one personal training</li>
            <li>Nutrition plans built around real meals</li>
            <li>Athlete habits for people with day jobs</li>
          </ul>
          <a className="btn btn-navy" href={links.dm} target="_blank" rel="noreferrer">
            Ask Andy about training
          </a>
        </div>
        <TiltedCard className="training-photo" src={img('r-treadmill.jpg')} alt="Andy on a leg press machine at the gym" caption="Leg day" position="50% 55%" rotateAmplitude={7} />
      </div>
    </section>
  )
}

function Finale() {
  return (
    <footer className="finale">
      <div className="wrap">
        <div className="merch">
          <div>
            <h2 className="merch-title">Wear the kitchen.</h2>
            <p>B Real Foodie tees and hats, straight from Austin.</p>
          </div>
          <Magnet strength={5}>
            <a className="btn btn-gold" href={links.store} target="_blank" rel="noreferrer">
              Shop the merch
            </a>
          </Magnet>
        </div>

        <p className="big-sign" aria-hidden="true">
          B Real.
        </p>

        <div className="contact">
          <p className="contact-lead">
            Booking a host, a chef, or a guest for your show? Andy reads his DMs.
          </p>
          <ul className="socials">
            <li><a href={links.instagram} target="_blank" rel="noreferrer">Instagram</a></li>
            <li><a href={links.x} target="_blank" rel="noreferrer">X</a></li>
            <li><a href={links.youtube} target="_blank" rel="noreferrer">YouTube</a></li>
            <li><a href={links.tiktok} target="_blank" rel="noreferrer">TikTok</a></li>
            <li><a href={links.linkedin} target="_blank" rel="noreferrer">LinkedIn</a></li>
          </ul>
        </div>
        <p className="fine">© 2026 Andy Burrell. Austin, Texas.</p>
      </div>
    </footer>
  )
}

export default function App() {
  useSmoothScroll()
  return (
    <ClickSpark>
      <a className="skip" href="#story">Skip to content</a>
      <Nav />
      <main>
        <Hero />
        <Story />
        <Kitchen />
        <Rel8table />
        <Training />
      </main>
      <Finale />
    </ClickSpark>
  )
}
