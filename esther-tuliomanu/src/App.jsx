import { useEffect, useState } from 'react'
import Lenis from 'lenis'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import SplitText from './bits/SplitText.jsx'
import BlurText from './bits/BlurText.jsx'
import { CircularText, CountUp, FadeContent, Magnet, ScrollReveal, ScrollVelocity, SpotlightCard } from './bits/misc.jsx'
import { ClickSpark, RotatingText, TiltedCard } from './bits/extra.jsx'
import { BreathOrb, Stack, StarBorder, Waves } from './bits/more.jsx'
import { contact, crawl, gallery, glossary, links, pillars, services, stats, testimonials, timetable } from './data.js'

const img = (name) => `${import.meta.env.BASE_URL}img/${name}`
const ext = { target: '_blank', rel: 'noreferrer' }

function useSmoothScroll() {
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const lenis = new Lenis({ lerp: 0.1 })
    lenis.on('scroll', ScrollTrigger.update)
    const tick = (t) => lenis.raf(t * 1000)
    gsap.ticker.add(tick)
    gsap.ticker.lagSmoothing(0)
    const onClick = (e) => {
      const a = e.target.closest('a[href^="#"]')
      if (!a) return
      const target = document.querySelector(a.getAttribute('href'))
      if (!target) return
      e.preventDefault()
      lenis.scrollTo(target, { offset: -72 })
    }
    document.addEventListener('click', onClick)
    return () => {
      document.removeEventListener('click', onClick)
      gsap.ticker.remove(tick)
      lenis.destroy()
    }
  }, [])
}

function Mark({ className = '' }) {
  return <img className={`mark ${className}`} src={img('mark.png')} alt="" width="40" height="40" />
}

function Nav() {
  const [scrolled, setScrolled] = useState(false)
  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 40)
    on()
    window.addEventListener('scroll', on, { passive: true })
    return () => window.removeEventListener('scroll', on)
  }, [])
  return (
    <header className={`nav ${scrolled ? 'is-scrolled' : ''}`}>
      <a className="nav-brand" href="#top" aria-label="Esther Tuliomanu, back to top">
        <Mark />
        <span>
          Esther Tuliomanu
          <small>The Holistic PT</small>
        </span>
      </a>
      <nav aria-label="Sections">
        <a href="#about">About</a>
        <a href="#services">Services</a>
        <a href="#classes">Classes</a>
        <a href="#breathe">Breathe</a>
        <a href="#modalities">Modalities</a>
      </nav>
      <a className="btn btn-sand btn-small" href="#contact">
        Free initial chat
      </a>
    </header>
  )
}

function Hero() {
  return (
    <section className="hero" id="top">
      <Waves className="hero-waves" />
      <div className="hero-grid">
        <div className="hero-copy">
          <p className="eyebrow">
            <span className="dot" aria-hidden="true" /> Holistic personal training · Tutukaka, Aotearoa
          </p>
          <h1 className="hero-title">
            <SplitText as="span" className="ht-line" text="Move well." scroll={false} delay={0.15} stagger={0.03} />
            <SplitText as="span" className="ht-line ht-italic" text="Breathe deep." scroll={false} delay={0.5} stagger={0.03} />
            <SplitText as="span" className="ht-line" text="Navigate life." scroll={false} delay={0.85} stagger={0.03} />
          </h1>
          <BlurText
            className="hero-lede"
            immediate
            delay={1.3}
            stagger={0.025}
            text="Kia ora, I’m Esther. Thirty years a trainer, twenty-five an elite waka-ama paddler, and a lifelong student of the breath. I help you get stronger in body, calmer in mind and lighter in spirit."
          />
          <div className="hero-ctas">
            <Magnet strength={6}>
              <StarBorder href={links.bookNavigate} {...ext} className="btn-star">
                Book a Navigate session
              </StarBorder>
            </Magnet>
            <a className="btn btn-ghost" href="#services">
              See services &amp; prices
            </a>
          </div>
          <p className="hero-now">
            Now guiding: <RotatingText texts={['breathwork', 'functional fitness', 'BodyBalance', 'Fire & Ice', 'waka-ama', 'meditation']} />
          </p>
        </div>

        <div className="hero-visual">
          <div className="hero-arch">
            <img src={img('portrait.jpg')} alt="Esther Tuliomanu smiling in an emerald dress beneath native trees" fetchPriority="high" />
          </div>
          <CircularText className="hero-badge" text="THE HOLISTIC PT ✦ TUTUKAKA ✦ " duration={26}>
            <Mark className="badge-mark" />
          </CircularText>
          <FadeContent className="hero-note" delay={1.6} y={20}>
            <span className="hn-label">Next Just Breathe</span>
            <span className="hn-val">Tuesday · 6:00pm</span>
          </FadeContent>
        </div>
      </div>
      <div className="hero-crawl" aria-hidden="true">
        <ScrollVelocity items={crawl} baseVelocity={38} separator="✦" />
      </div>
    </section>
  )
}

function About() {
  return (
    <section className="about" id="about">
      <div className="wrap">
        <ScrollReveal
          className="about-lead"
          text="My goal is to empower you in navigating life’s challenges, physical, emotional, mental and spiritual, through holistic support."
        />
        <div className="about-grid">
          <div className="about-photos">
            <TiltedCard className="ap-main" src={img('ig-meet.jpg')} alt="Esther standing outside the CoreFitness Tutukaka shopfront" caption="Owner, CoreFitness Tutukaka" position="50% 100%" rotateAmplitude={8} />
            <TiltedCard className="ap-small" src={img('weave.jpg')} alt="Close-up of a woven harakeke panel with fibre tassels" caption="Woven with care" position="40% 50%" rotateAmplitude={8} />
          </div>
          <div className="about-copy">
            <p className="kicker">Kia ora, I’m Esther</p>
            <SplitText as="h2" className="section-title" text="Thirty years of helping people feel at home in their bodies." splitBy="words" stagger={0.05} />
            <p>
              I’m a personal trainer with over 30 years in the fitness industry as a{' '}
              <a href={links.lesMills} {...ext}>Les Mills</a> instructor and functional fitness coach, and 25 years
              competing at an elite level in <a href={links.wakaAma} {...ext}>waka-ama</a>. My speciality is working with
              groups and individuals.
            </p>
            <p>
              I’ve completed counselling, general, social and individual psychology papers to deepen how I support clients
              through my Navigate Services, and I’m studying part-time towards a{' '}
              <a href="#bachelorofappliedsciences">Bachelor of Applied Science in Psychology</a>. I’m available for E.A.P.
              services and offer compassionate support for people moving through grief and other life challenges.
            </p>
            <p>
              My approach considers the whole person: your goals, your lifestyle and how you’re feeling, physically and
              mentally. It starts with listening, and with finding an approach that feels achievable for you. Whether
              you’re new to the gym, coming back after a break, or reaching for your next goal, you’re welcome here.
            </p>
            <ul className="certs" aria-label="Certifications">
              <li><a href="#xpthighperformance">XPT High-Performance Breathwork Coach</a></li>
              <li><a href="#ayurvedichealthinstructor">Ayurvedic Health Instructor</a></li>
              <li><a href="#primordialsoundmeditationteacher">Primordial Sound Meditation Teacher</a></li>
              <li><a href="#choprawellbeingcoach">Chopra Well-Being Coach</a></li>
              <li><a href="#qhhtpractitioner">Level 2 QHHT Practitioner</a></li>
            </ul>
          </div>
        </div>

        <div className="stats" role="list" aria-label="By the numbers">
          {stats.map((s) => (
            <div className="stat" role="listitem" key={s.label}>
              <span className="stat-val">
                <CountUp to={s.value} suffix={s.suffix || ''} />
              </span>
              <span className="stat-label">{s.label}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

function Pillars() {
  return (
    <section className="pillars" aria-labelledby="pillars-title">
      <div className="pillars-bg" aria-hidden="true">
        <img src={img('bamboo.jpg')} alt="" loading="lazy" />
      </div>
      <div className="wrap">
        <div className="pillars-head">
          <p className="kicker">One practice, three parts</p>
          <SplitText as="h2" id="pillars-title" className="section-title" text="Tinana. Hinengaro. Wairua." splitBy="words" stagger={0.1} />
        </div>
        <ol className="pillar-list">
          {pillars.map((p, i) => (
            <li key={p.word}>
              <SpotlightCard className="pillar">
                <span className="pillar-num">0{i + 1}</span>
                <h3>
                  {p.word} <em>{p.reo}</em>
                </h3>
                <p>{p.body}</p>
              </SpotlightCard>
            </li>
          ))}
        </ol>
        <p className="pillars-foot">Contact me for a free initial chat. All welcome.</p>
      </div>
    </section>
  )
}

function Services() {
  return (
    <section className="services" id="services">
      <div className="wrap">
        <div className="services-head">
          <div>
            <p className="kicker">Holistic PT services</p>
            <SplitText as="h2" className="section-title" text="Ways to work with me" splitBy="words" stagger={0.08} />
          </div>
          <p className="services-intro">
            One-on-one sessions, group workshops, the sauna and the sea. Every session is shaped around you, and most
            people start with a free chat.
          </p>
        </div>
        <ol className="service-list">
          {services.map((s, i) => (
            <FadeContent as="li" key={s.name} className="service" delay={i * 0.06} y={30}>
              <span className="service-num">{String(i + 1).padStart(2, '0')}</span>
              <div className="service-main">
                <span className="service-kind">{s.kind}</span>
                <h3>{s.name}</h3>
                <p>{s.body}</p>
              </div>
              <dl className="service-prices">
                {s.prices.map(([k, v]) => (
                  <div key={k}>
                    <dt>{k}</dt>
                    <dd>{v}</dd>
                  </div>
                ))}
              </dl>
              <a className="service-cta" href={s.href} {...(s.href.startsWith('http') ? ext : {})}>
                {s.cta} <span aria-hidden="true">→</span>
              </a>
            </FadeContent>
          ))}
        </ol>
      </div>
    </section>
  )
}

function Breathe() {
  return (
    <section className="breathe" id="breathe">
      <div className="wrap breathe-grid">
        <div className="breathe-copy">
          <p className="kicker">Try it now</p>
          <SplitText as="h2" className="section-title" text="Take one minute with me." splitBy="words" stagger={0.08} />
          <p>
            Breath is the doorway to a calm, relaxed state. It can ease fear, anxiety, anger and stress, and help you
            sleep. Box breathing is one of the first tools I teach: four counts in, four held, four out, four resting.
          </p>
          <p>
            If you like how this feels, come to <strong>Just Breathe</strong> on Tuesday evenings, or join a full Breath
            Work Mechanics &amp; Journey workshop.
          </p>
          <figure className="breathe-photo">
            <img src={img('ig-breath.jpg')} alt="People resting on mats under fairy lights at a breathwork evening" loading="lazy" />
            <figcaption>Vā Breathwork with Esther at CoreFitness Tutukaka</figcaption>
          </figure>
        </div>
        <BreathOrb />
      </div>
    </section>
  )
}

function Classes() {
  const [today] = useState(() => (new Date().getDay() + 6) % 7)
  return (
    <section className="classes" id="classes">
      <div className="wrap">
        <div className="classes-head">
          <div>
            <p className="kicker">CoreFitness Tutukaka</p>
            <SplitText as="h2" className="section-title" text="The weekly rhythm" splitBy="words" stagger={0.08} />
          </div>
          <p>
            Esther started CoreFitness twenty years ago, renting a room for one Les Mills BodyBalance class a week. Today
            it’s a fully equipped gym open 7am–10pm daily, with classes for every body. Gold dots mark the classes Esther
            leads.
          </p>
        </div>
        <div className="week">
          {timetable.map((d, i) => (
            <FadeContent key={d.day} className={`day ${i === today ? 'is-today' : ''}`} delay={i * 0.05} y={24} blur={false}>
              <div>
                <p className="day-name">
                  {d.day}
                  {i === today && <span className="today-tag">Today</span>}
                </p>
                <ul>
                  {d.classes.map(([time, name, esther]) => (
                    <li key={time + name} className={esther ? 'is-esther' : ''}>
                      <span className="cl-time">{time}</span>
                      <span className="cl-name">
                        {name}
                        {esther && <span className="sr-only"> (with Esther)</span>}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            </FadeContent>
          ))}
        </div>
        <div className="classes-foot">
          <p>
            New here? Tell us a little about yourself and we’ll help you find a class that suits. Let your coach know
            it’s your first time and they’ll show you what you need. The timetable changes, so check{' '}
            <a href={links.instagram} {...ext}>Instagram</a> for the latest.
          </p>
          <a className="btn btn-cocoa" href={links.corefitness} {...ext}>
            Memberships &amp; passes
          </a>
        </div>
      </div>
    </section>
  )
}

function Words() {
  return (
    <section className="words" aria-labelledby="words-title">
      <div className="wrap words-grid">
        <div>
          <p className="kicker">Kind words</p>
          <SplitText as="h2" id="words-title" className="section-title" text="Grounding. Empowering. Highly recommended." splitBy="words" stagger={0.06} />
          <p className="words-note">From clients, and from the comments under Esther’s posts.</p>
        </div>
        <Stack
          items={testimonials}
          render={(t) => (
            <blockquote className="quote">
              <span className="quote-mark" aria-hidden="true">“</span>
              <p>{t.quote}</p>
              <footer>{t.who}</footer>
            </blockquote>
          )}
        />
      </div>
    </section>
  )
}

function Gallery() {
  return (
    <section className="gallery" aria-labelledby="gallery-title">
      <div className="wrap">
        <div className="gallery-head">
          <SplitText as="h2" id="gallery-title" className="section-title" text="Around the studio" splitBy="words" stagger={0.08} />
          <a className="text-link" href={links.instagram} {...ext}>
            Follow @the.holisticpt
          </a>
        </div>
        <div className="gallery-grid">
          {gallery.map((g, i) => (
            <TiltedCard key={g.src} className={`g g${i + 1}`} src={img(g.src)} alt={g.alt} caption={g.cap} position={g.pos || 'center'} rotateAmplitude={6} />
          ))}
        </div>
      </div>
    </section>
  )
}

function Modalities() {
  const [open, setOpen] = useState(null)
  useEffect(() => {
    const fromHash = () => {
      const id = window.location.hash.slice(1)
      if (glossary.some((g) => g.id === id)) setOpen(id)
    }
    fromHash()
    const onClick = (e) => {
      const a = e.target.closest('a[href^="#"]')
      if (!a) return
      const id = a.getAttribute('href').slice(1)
      if (glossary.some((g) => g.id === id)) setOpen(id)
    }
    document.addEventListener('click', onClick)
    window.addEventListener('hashchange', fromHash)
    return () => {
      document.removeEventListener('click', onClick)
      window.removeEventListener('hashchange', fromHash)
    }
  }, [])
  return (
    <section className="modalities" id="modalities">
      <div className="wrap modalities-grid">
        <div className="modalities-side">
          <p className="kicker">Modality glossary</p>
          <SplitText as="h2" className="section-title" text="What each practice means" splitBy="words" stagger={0.08} />
          <p>The training and traditions behind every session, in plain words.</p>
          <img className="modalities-photo" src={img('leaf.jpg')} alt="Sunlit banana leaves against a blue sky" loading="lazy" />
        </div>
        <ul className="accordion">
          {glossary.map((g) => {
            const isOpen = open === g.id
            return (
              <li key={g.id} id={g.id} className={`acc ${isOpen ? 'is-open' : ''}`}>
                <h3>
                  <button type="button" aria-expanded={isOpen} aria-controls={`${g.id}-panel`} onClick={() => setOpen(isOpen ? null : g.id)}>
                    <span>{g.title}</span>
                    <span className="acc-icon" aria-hidden="true" />
                  </button>
                </h3>
                <div id={`${g.id}-panel`} className="acc-panel" role="region" aria-label={g.title} hidden={!isOpen}>
                  {g.body.map((para, i) => (
                    <p key={i}>{para}</p>
                  ))}
                </div>
              </li>
            )
          })}
        </ul>
      </div>
    </section>
  )
}

function Stay() {
  return (
    <section className="stay" aria-labelledby="stay-title">
      <div className="stay-media">
        <img src={img('bush.jpg')} alt="Native bush and pōhutukawa canopy in afternoon light" loading="lazy" />
      </div>
      <div className="stay-card">
        <p className="kicker">Make a retreat of it</p>
        <h2 id="stay-title">Stay at The Little House</h2>
        <p>
          A private tiny home in a native garden, minutes from Tutukaka’s beaches, cafés and coastal walks. Sea views, a
          covered outdoor kitchen, a queen bed, and free access to the gym and classes at CoreFitness.
        </p>
        <a className="text-link" href={links.littleHouse} {...ext}>
          See The Little House
        </a>
      </div>
    </section>
  )
}

function Contact() {
  return (
    <footer className="contact" id="contact">
      <Waves className="contact-waves" lineColor="rgba(232, 203, 161, 0.1)" gap={22} />
      <div className="wrap">
        <div className="contact-grid">
          <div>
            <p className="kicker">I’d love to meet you</p>
            <SplitText as="h2" className="contact-title" text="Let’s have an initial chat." splitBy="words" stagger={0.08} />
            <p className="contact-lead">
              Call, message or come and say hello at CoreFitness Tutukaka. Tell me where you are and where you’d like to
              be, and we’ll find the first step together.
            </p>
            <div className="contact-ctas">
              <Magnet strength={6}>
                <StarBorder href={links.phone} className="btn-star">
                  Call {contact.phone}
                </StarBorder>
              </Magnet>
              <a className="btn btn-ghost" href={links.email}>
                Email Esther
              </a>
            </div>
          </div>
          <dl className="contact-list">
            <div>
              <dt>Phone</dt>
              <dd><a href={links.phone}>{contact.phone}</a></dd>
            </div>
            <div>
              <dt>Email</dt>
              <dd><a href={links.email}>{contact.email}</a></dd>
            </div>
            <div>
              <dt>Find me</dt>
              <dd>CoreFitness Tutukaka<br />{contact.address}</dd>
            </div>
            <div>
              <dt>Follow</dt>
              <dd className="socials">
                <a href={links.instagram} {...ext}>Instagram</a>
                <a href={links.facebook} {...ext}>Facebook</a>
              </dd>
            </div>
          </dl>
        </div>
        <p className="big-sign" aria-hidden="true">
          Just breathe.
        </p>
        <div className="fine">
          <span>
            <Mark className="fine-mark" /> © 2026 Esther Tuliomanu · The Holistic PT · Home Tutukaka
          </span>
          <a href="#top">Back to top ↑</a>
        </div>
      </div>
    </footer>
  )
}

export default function App() {
  useSmoothScroll()
  return (
    <ClickSpark>
      <a className="skip" href="#about">Skip to content</a>
      <Nav />
      <main>
        <Hero />
        <About />
        <Pillars />
        <Services />
        <Breathe />
        <Classes />
        <Words />
        <Gallery />
        <Modalities />
        <Stay />
      </main>
      <Contact />
    </ClickSpark>
  )
}
