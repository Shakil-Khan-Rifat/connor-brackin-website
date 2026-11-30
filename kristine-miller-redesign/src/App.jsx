import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import { AnimatePresence, motion, useScroll, useTransform } from 'motion/react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import Lenis from 'lenis'
import SplitText from './bits/SplitText'
import BlurText from './bits/BlurText'
import {
  ShinyText,
  CountUp,
  Magnet,
  SpotlightCard,
  CircularText,
  FadeContent,
  ScrollVelocity,
  ScrollReveal,
} from './bits/misc'
import {
  SITE,
  LOGO,
  HERO,
  PORTRAIT,
  REALTRENDS,
  POOL,
  NAV,
  MARQUEE,
  REVIEWS,
  WHY,
  PROPERTIES,
  SERVICES,
  HOODS,
  INSIGHTS,
} from './data'

gsap.registerPlugin(ScrollTrigger)

const EASE = [0.22, 1, 0.36, 1]
const INTRO = 2.6 // seconds the preloader holds before the hero plays

/* ───────────────────────── Shared bits ───────────────────────── */

function Eyebrow({ children, light }) {
  return (
    <p className={`eyebrow ${light ? 'eyebrow--light' : ''}`}>
      <span className="eyebrow__rule" />
      {children}
    </p>
  )
}

function Btn({ href, children, variant = 'solid', ...rest }) {
  return (
    <a href={href} className={`btn btn--${variant}`} {...rest}>
      <span className="btn__label">{children}</span>
      <span className="btn__fill" />
    </a>
  )
}

function ChristiesMark({ className = '' }) {
  return (
    <span className={`christies ${className}`}>
      <span className="christies__name">Christie’s</span>
      <span className="christies__sub">International Real Estate</span>
    </span>
  )
}

/* ───────────────────────── Preloader ───────────────────────── */

function Preloader({ onDone }) {
  useEffect(() => {
    const t = setTimeout(onDone, INTRO * 1000)
    return () => clearTimeout(t)
  }, [onDone])
  return (
    <motion.div
      className="preloader"
      initial={{ clipPath: 'inset(0 0 0 0)' }}
      exit={{ clipPath: 'inset(0 0 100% 0)' }}
      transition={{ duration: 1.1, ease: [0.76, 0, 0.24, 1] }}
    >
      <motion.img
        src={LOGO}
        alt=""
        className="preloader__logo"
        initial={{ opacity: 0, scale: 0.85, filter: 'blur(12px)' }}
        animate={{ opacity: 1, scale: 1, filter: 'blur(0px)' }}
        transition={{ duration: 1.4, ease: EASE }}
      />
      <motion.p
        className="preloader__name"
        initial={{ opacity: 0, letterSpacing: '0.1em' }}
        animate={{ opacity: 1, letterSpacing: '0.42em' }}
        transition={{ duration: 1.8, delay: 0.3, ease: EASE }}
      >
        Kristine Miller
      </motion.p>
      <motion.p
        className="preloader__sub"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1, delay: 0.9 }}
      >
        Estates · Los Angeles
      </motion.p>
      <div className="preloader__bar">
        <motion.span
          initial={{ scaleX: 0 }}
          animate={{ scaleX: 1 }}
          transition={{ duration: INTRO - 0.4, ease: [0.65, 0, 0.35, 1] }}
        />
      </div>
    </motion.div>
  )
}

/* ───────────────────────── Cursor ───────────────────────── */

function Cursor() {
  const dot = useRef(null)
  const ring = useRef(null)
  useEffect(() => {
    if (!window.matchMedia('(pointer: fine)').matches) return
    const xd = gsap.quickTo(dot.current, 'x', { duration: 0.1 })
    const yd = gsap.quickTo(dot.current, 'y', { duration: 0.1 })
    const xr = gsap.quickTo(ring.current, 'x', { duration: 0.5, ease: 'power3' })
    const yr = gsap.quickTo(ring.current, 'y', { duration: 0.5, ease: 'power3' })
    const move = (e) => {
      xd(e.clientX)
      yd(e.clientY)
      xr(e.clientX)
      yr(e.clientY)
      const hot = e.target.closest('a, button, input, select, textarea, label, .prop-card')
      ring.current.classList.toggle('is-hot', !!hot)
      ring.current.classList.toggle('is-view', !!e.target.closest('.prop-card'))
    }
    window.addEventListener('mousemove', move)
    document.documentElement.classList.add('has-cursor')
    return () => window.removeEventListener('mousemove', move)
  }, [])
  return (
    <>
      <div ref={dot} className="cursor-dot" />
      <div ref={ring} className="cursor-ring">
        <span>View</span>
      </div>
    </>
  )
}

/* ───────────────────────── Header ───────────────────────── */

function Header({ ready }) {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 60)
    on()
    window.addEventListener('scroll', on, { passive: true })
    return () => window.removeEventListener('scroll', on)
  }, [])
  useEffect(() => {
    document.documentElement.classList.toggle('menu-open', open)
    if (open) window.__lenis?.stop()
    else window.__lenis?.start()
  }, [open])
  return (
    <>
      <motion.header
        className={`header ${scrolled ? 'header--solid' : ''}`}
        initial={{ y: -40, opacity: 0 }}
        animate={ready ? { y: 0, opacity: 1 } : {}}
        transition={{ duration: 1.2, delay: 0.9, ease: EASE }}
      >
        <a href={SITE} className="brand" aria-label="Kristine Miller Estates home">
          <img src={LOGO} alt="Kristine Miller Estates monogram" className="brand__logo" />
          <span className="brand__text">
            <span className="brand__name">Kristine Miller</span>
            <span className="brand__sub">Estates · Los Angeles</span>
          </span>
          <ChristiesMark className="brand__christies" />
        </a>
        <nav className="nav" aria-label="Primary">
          {NAV.map((n) => (
            <a key={n.label} href={n.href} className="nav__link">
              <span data-text={n.label}>{n.label}</span>
            </a>
          ))}
        </nav>
        <div className="header__actions">
          <a href="tel:+13107483811" className="header__phone">
            (310) 748-3811
          </a>
          <a href={`${SITE}/contact`} className="header__inquire">
            Inquire
          </a>
          <button
            className={`burger ${open ? 'is-open' : ''}`}
            onClick={() => setOpen((o) => !o)}
            aria-label={open ? 'Close menu' : 'Open menu'}
            aria-expanded={open}
          >
            <span />
            <span />
          </button>
        </div>
      </motion.header>

      <AnimatePresence>
        {open && (
          <motion.div
            className="menu"
            initial={{ clipPath: 'circle(0% at 100% 0%)' }}
            animate={{ clipPath: 'circle(150% at 100% 0%)' }}
            exit={{ clipPath: 'circle(0% at 100% 0%)' }}
            transition={{ duration: 0.9, ease: [0.76, 0, 0.24, 1] }}
          >
            <nav className="menu__nav">
              {NAV.map((n, i) => (
                <motion.a
                  key={n.label}
                  href={n.href}
                  onClick={() => setOpen(false)}
                  initial={{ y: 60, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ delay: 0.3 + i * 0.07, duration: 0.9, ease: EASE }}
                >
                  <span className="menu__idx">0{i + 1}</span>
                  {n.label}
                </motion.a>
              ))}
            </nav>
            <motion.div
              className="menu__foot"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.8 }}
            >
              <a href="tel:+13107483811">(310) 748-3811</a>
              <a href="mailto:kristine@ciresocal.com">kristine@ciresocal.com</a>
              <ChristiesMark />
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}

/* ───────────────────────── Hero ───────────────────────── */

function Hero({ ready }) {
  const ref = useRef(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] })
  const imgY = useTransform(scrollYProgress, [0, 1], ['0%', '22%'])
  const contentY = useTransform(scrollYProgress, [0, 1], ['0%', '-35%'])
  const fade = useTransform(scrollYProgress, [0, 0.7], [1, 0])

  return (
    <section className="hero" ref={ref}>
      <motion.div className="hero__media" style={{ y: imgY }}>
        <motion.img
          src={HERO}
          alt="Los Angeles at dusk from the hills looking west to Santa Monica Bay"
          initial={{ scale: 1.25 }}
          animate={ready ? { scale: 1.05 } : {}}
          transition={{ duration: 3.2, ease: [0.16, 1, 0.3, 1] }}
        />
      </motion.div>
      <div className="hero__veil" />
      <div className="hero__grain" />

      <motion.div className="hero__content" style={{ y: contentY, opacity: fade }}>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={ready ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 1, delay: 0.2, ease: EASE }}
        >
          <ShinyText text="Los Angeles Luxury Real Estate" className="hero__eyebrow" />
        </motion.div>

        {ready && (
          <SplitText
            as="h1"
            text="Kristine Miller"
            className="hero__title"
            scroll={false}
            delay={0.35}
            stagger={0.055}
            duration={1.6}
          />
        )}

        {ready && <BlurText text="City to the Sea" as="p" className="hero__tagline" delay={0.8} stagger={0.14} immediate />}

        <motion.div
          className="hero__ctas"
          initial={{ opacity: 0, y: 24 }}
          animate={ready ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 1.1, delay: 1.6, ease: EASE }}
        >
          <Magnet strength={6}>
            <Btn href={`${SITE}/track-record`} variant="light">
              Sold &amp; Leased
            </Btn>
          </Magnet>
          <Magnet strength={6}>
            <Btn href={`${SITE}/contact`} variant="ghost">
              Connect with Kristine
            </Btn>
          </Magnet>
        </motion.div>

        <motion.div
          className="hero__creds"
          initial={{ opacity: 0 }}
          animate={ready ? { opacity: 1 } : {}}
          transition={{ duration: 1.2, delay: 2 }}
        >
          <ChristiesMark className="christies--hero" />
          <span className="hero__dre">CA DRE #02125575 · RealTrends Verified Agent</span>
        </motion.div>
      </motion.div>

      <motion.div
        className="hero__badge"
        initial={{ opacity: 0, scale: 0.6, rotate: -40 }}
        animate={ready ? { opacity: 1, scale: 1, rotate: 0 } : {}}
        transition={{ duration: 1.6, delay: 1.9, ease: EASE }}
      >
        <CircularText text=" REALTRENDS VERIFIED ◆ TOP 1.5% IN THE USA ◆" duration={28}>
          <img src={LOGO} alt="" />
        </CircularText>
      </motion.div>

      <motion.a
        href="#marquee"
        className="hero__scroll"
        initial={{ opacity: 0 }}
        animate={ready ? { opacity: 1 } : {}}
        transition={{ delay: 2.4, duration: 1 }}
      >
        <span>Scroll</span>
        <i />
      </motion.a>
    </section>
  )
}

/* ───────────────────────── Marquee ───────────────────────── */

function Marquee() {
  return (
    <section className="marquee" id="marquee" aria-label="Neighborhoods served">
      <ScrollVelocity items={MARQUEE} baseVelocity={45} />
      <ScrollVelocity items={[...MARQUEE].reverse()} baseVelocity={-28} className="scroll-velocity--outline" />
    </section>
  )
}

/* ───────────────────────── About ───────────────────────── */

function About() {
  const ref = useRef(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] })
  const imgY = useTransform(scrollYProgress, [0, 1], ['-8%', '8%'])
  const frameY = useTransform(scrollYProgress, [0, 1], ['6%', '-6%'])
  const clip = useTransform(scrollYProgress, [0.05, 0.35], ['inset(18% 12% 18% 12%)', 'inset(0% 0% 0% 0%)'])

  return (
    <section className="about section" ref={ref}>
      <div className="about__visual">
        <motion.div className="about__frame" style={{ y: frameY }} />
        <motion.div className="about__photo" style={{ clipPath: clip }}>
          <motion.img
            src={PORTRAIT}
            alt="Kristine Miller, Los Angeles luxury real estate agent"
            style={{ y: imgY }}
          />
        </motion.div>
        <div className="about__sig">
          <span>Kristine Miller</span>
          <small>Realtor · Christie’s International Real Estate</small>
        </div>
      </div>

      <div className="about__copy">
        <Eyebrow>Meet Kristine</Eyebrow>
        <ScrollReveal
          text="Local insight. Strategic representation. From the city to the sea."
          className="display about__headline"
        />
        <FadeContent>
          <p className="lead">
            Kristine Miller represents buyers and sellers across Brentwood, Beverly Hills, Santa Monica, Malibu, Century
            City, and greater Los Angeles.
          </p>
        </FadeContent>
        <FadeContent delay={0.1}>
          <p>
            She combines thoughtful property presentation with a clear strategy for pricing, marketing, and negotiation,
            informed by her background in fashion, branding, and lifestyle marketing.
          </p>
        </FadeContent>
        <FadeContent delay={0.2}>
          <p className="about__note">
            <span className="about__note-mark">◆</span>
            As a board member of <em>Save Iconic Architecture</em>, Kristine brings real respect for design and the
            architectural character of this city.
          </p>
        </FadeContent>
        <FadeContent delay={0.3}>
          <Btn href={`${SITE}/about`} variant="dark">
            Meet Kristine
          </Btn>
        </FadeContent>
      </div>
    </section>
  )
}

/* ───────────────────────── Reviews ───────────────────────── */

function Reviews() {
  const [i, setI] = useState(0)
  useEffect(() => {
    const t = setInterval(() => setI((x) => (x + 1) % REVIEWS.length), 9000)
    return () => clearInterval(t)
  }, [i])
  const r = REVIEWS[i]
  return (
    <section className="reviews section">
      <div className="reviews__head">
        <Eyebrow>Client Reviews</Eyebrow>
        <SplitText text="In their words." className="display" />
      </div>
      <div className="reviews__stage">
        <span className="reviews__mark" aria-hidden="true">
          “
        </span>
        <AnimatePresence mode="wait">
          <motion.figure
            key={i}
            className="reviews__quote"
            initial={{ opacity: 0, y: 30, filter: 'blur(10px)' }}
            animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
            exit={{ opacity: 0, y: -30, filter: 'blur(10px)' }}
            transition={{ duration: 0.9, ease: EASE }}
          >
            <div className="stars" aria-label="5 out of 5 stars">
              ★★★★★
            </div>
            <blockquote>“{r.quote}”</blockquote>
            <figcaption>— {r.name}</figcaption>
          </motion.figure>
        </AnimatePresence>
        <div className="reviews__nav">
          {REVIEWS.map((rv, k) => (
            <button
              key={rv.name}
              className={k === i ? 'is-active' : ''}
              onClick={() => setI(k)}
              aria-label={`Review from ${rv.name}`}
            >
              <span>0{k + 1}</span>
              {rv.name}
            </button>
          ))}
        </div>
      </div>
    </section>
  )
}

/* ───────────────────────── Why Kristine ───────────────────────── */

function Why() {
  return (
    <section className="why section section--dark">
      <div className="why__head">
        <Eyebrow light>Why Kristine</Eyebrow>
        <SplitText
          text="Local knowledge. Meaningful connections. Personal attention."
          className="display display--light"
          splitBy="words"
          stagger={0.06}
        />
      </div>
      <div className="why__grid">
        {WHY.map((w, i) => (
          <FadeContent key={w.n} delay={i * 0.12}>
            <SpotlightCard className="why__card">
              <span className="why__n">{w.n}</span>
              <h3>{w.title}</h3>
              <p>{w.body}</p>
              <span className="why__line" />
            </SpotlightCard>
          </FadeContent>
        ))}
      </div>
    </section>
  )
}

/* ───────────────────────── RealTrends ───────────────────────── */

function Recognition() {
  return (
    <section className="recog section section--dark">
      <div className="recog__inner">
        <FadeContent className="recog__badge">
          <div className="recog__badge-frame">
            <img
              src={REALTRENDS}
              alt="Kristine Miller — RealTrends Verified, ranked among the top 1.5% of agents in the USA"
            />
          </div>
        </FadeContent>
        <div className="recog__copy">
          <Eyebrow light>Independent Recognition</Eyebrow>
          <h2 className="display display--light">RealTrends Verified</h2>
          <div className="recog__stat">
            <span className="recog__top">Top</span>
            <CountUp to={1.5} from={100} decimals={1} suffix="%" className="recog__num" duration={3} />
            <span className="recog__of">of agents in the United States</span>
          </div>
          <FadeContent>
            <p>
              Kristine is a RealTrends Verified agent — ranked among the top 1.5% of agents in the United States,
              recognized for her 2025 sales performance and by sales volume in Los Angeles.
            </p>
          </FadeContent>
          <a
            className="link-arrow link-arrow--light"
            href="https://www.realtrends.com/agent-profile/kristine-miller-california/"
            target="_blank"
            rel="noreferrer"
          >
            View her RealTrends profile <span>↗</span>
          </a>
        </div>
      </div>
    </section>
  )
}

/* ───────────────────────── Sold & Leased (pinned horizontal) ───────────────────────── */

function Properties() {
  const section = useRef(null)
  const track = useRef(null)
  const bar = useRef(null)

  useLayoutEffect(() => {
    const mm = gsap.matchMedia()
    mm.add('(min-width: 900px)', () => {
      const distance = () => track.current.scrollWidth - window.innerWidth
      const tween = gsap.to(track.current, {
        x: () => -distance(),
        ease: 'none',
        scrollTrigger: {
          trigger: section.current,
          start: 'top top',
          end: () => `+=${distance()}`,
          pin: true,
          scrub: 1,
          invalidateOnRefresh: true,
          onUpdate: (self) => bar.current && (bar.current.style.transform = `scaleX(${self.progress})`),
        },
      })
      // subtle inner-image parallax as cards travel
      gsap.utils.toArray('.prop-card img').forEach((img) => {
        gsap.fromTo(
          img,
          { xPercent: -8 },
          {
            xPercent: 8,
            ease: 'none',
            scrollTrigger: {
              trigger: img.closest('.prop-card'),
              containerAnimation: tween,
              start: 'left right',
              end: 'right left',
              scrub: true,
            },
          },
        )
      })
    })
    return () => mm.revert()
  }, [])

  return (
    <section className="props" ref={section}>
      <div className="props__track" ref={track}>
        <div className="props__intro">
          <Eyebrow>Selected Transactions</Eyebrow>
          <SplitText text="Sold & Leased" className="display props__title" />
          <p className="props__lede">
            A selection of homes represented across the Westside — from Ocean Avenue to the canyons.
          </p>
          <Btn href={`${SITE}/track-record`} variant="dark">
            View all properties
          </Btn>
        </div>
        {PROPERTIES.map((p, i) => (
          <a key={p.street} href={`${SITE}/track-record`} className={`prop-card ${i % 2 ? 'prop-card--low' : ''}`}>
            <div className="prop-card__img">
              <img src={p.img} alt={`${p.street}, ${p.city}`} decoding="async" />
              <span className={`prop-card__tag ${p.tag.startsWith('Leased') ? 'is-leased' : ''}`}>{p.tag}</span>
            </div>
            <div className="prop-card__meta">
              <span className="prop-card__idx">{String(i + 1).padStart(2, '0')}</span>
              <div>
                <p className="prop-card__price">{p.price}</p>
                <p className="prop-card__addr">{p.street}</p>
                <p className="prop-card__city">{p.city}</p>
              </div>
              <span className="prop-card__cta">View details →</span>
            </div>
          </a>
        ))}
        <div className="props__end">
          <a href={`${SITE}/track-record`} className="props__end-link">
            <span>View All</span>
            <em>Properties</em>
            <i>→</i>
          </a>
        </div>
      </div>
      <div className="props__progress">
        <span ref={bar} />
      </div>
    </section>
  )
}

/* ───────────────────────── Services ───────────────────────── */

function Services() {
  const [active, setActive] = useState(0)
  const ref = useRef(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] })
  const y = useTransform(scrollYProgress, [0, 1], ['-10%', '10%'])
  return (
    <section className="services section" ref={ref}>
      <div className="services__head">
        <div>
          <Eyebrow>Services</Eyebrow>
          <SplitText text="A thoughtful strategy for your next move." className="display" splitBy="words" />
        </div>
        <FadeContent className="services__intro">
          <p>Buying, selling, leasing, and the decisions around them — guided with local insight and personal attention.</p>
          <a className="link-arrow" href={`${SITE}/services`}>
            Explore services <span>→</span>
          </a>
        </FadeContent>
      </div>
      <div className="services__body">
        <div className="services__visual">
          <motion.img src={POOL} alt="Poolside hillside estate overlooking Los Angeles at dusk" style={{ y }} />
          <div className="services__visual-cap">
            <AnimatePresence mode="wait">
              <motion.span
                key={active}
                initial={{ y: 20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                exit={{ y: -20, opacity: 0 }}
                transition={{ duration: 0.5, ease: EASE }}
              >
                0{active + 1} — {SERVICES[active].title}
              </motion.span>
            </AnimatePresence>
          </div>
        </div>
        <ul className="services__list">
          {SERVICES.map((s, i) => (
            <li
              key={s.title}
              className={`svc ${active === i ? 'is-active' : ''}`}
              onMouseEnter={() => setActive(i)}
              onClick={() => setActive(i)}
            >
              <span className="svc__n">0{i + 1}</span>
              <div className="svc__main">
                <h3>{s.title}</h3>
                <div className="svc__body">
                  <p>{s.body}</p>
                </div>
              </div>
              <span className="svc__plus" aria-hidden="true" />
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}

/* ───────────────────────── Where I Work ───────────────────────── */

function Neighborhoods() {
  const [hover, setHover] = useState(null)
  return (
    <section className="hoods section section--dark">
      <div className="hoods__bg" style={{ backgroundImage: `url(${HERO})` }} />
      <div className="hoods__head">
        <Eyebrow light>Where I Work</Eyebrow>
        <h2 className="display display--light hoods__title">
          <ShinyText text="City to the Sea" speed={6} />
        </h2>
      </div>
      <ul className={`hoods__list ${hover !== null ? 'has-hover' : ''}`}>
        {HOODS.map(([name, line], i) => (
          <FadeContent as="li" key={name} delay={i * 0.06} blur={false}>
            <a
              href={`${SITE}/neighborhoods`}
              className={`hood ${hover === i ? 'is-hover' : ''}`}
              onMouseEnter={() => setHover(i)}
              onMouseLeave={() => setHover(null)}
            >
              <span className="hood__n">0{i + 1}</span>
              <span className="hood__name">{name}</span>
              <span className="hood__line">{line}</span>
              <span className="hood__arrow">→</span>
            </a>
          </FadeContent>
        ))}
      </ul>
      <div className="hoods__foot">
        <Btn href={`${SITE}/neighborhoods`} variant="ghost">
          Explore neighborhoods
        </Btn>
      </div>
    </section>
  )
}

/* ───────────────────────── Insights ───────────────────────── */

function Insights() {
  return (
    <section className="insights section">
      <div className="insights__head">
        <div>
          <Eyebrow>The City to the Sea Edit</Eyebrow>
          <SplitText text="Real estate, architecture & life in Los Angeles." className="display" splitBy="words" />
        </div>
        <a className="link-arrow" href={`${SITE}/insights`}>
          View all insights <span>→</span>
        </a>
      </div>
      <div className="insights__grid">
        {INSIGHTS.map(([cat, title], i) => (
          <FadeContent key={title} delay={i * 0.1}>
            <a href={`${SITE}/insights`} className="insight">
              <span className="insight__n">No. {String(i + 1).padStart(2, '0')}</span>
              <span className="insight__cat">{cat}</span>
              <h3 className="insight__title">{title}</h3>
              <span className="insight__read">
                Read the story <i>→</i>
              </span>
            </a>
          </FadeContent>
        ))}
      </div>
    </section>
  )
}

/* ───────────────────────── Contact ───────────────────────── */

function Contact() {
  const [sent, setSent] = useState(false)
  const interests = ['Buying', 'Selling', 'Leasing', "Christie's Art & Jewelry Consignment"]
  return (
    <section className="contact section section--dark" id="contact">
      <div className="contact__info">
        <Eyebrow light>Connect with Kristine</Eyebrow>
        <SplitText text="Let's talk about your next move." className="display display--light" splitBy="words" />
        <FadeContent>
          <p className="contact__lede">
            Buying, selling, leasing, or consigning — reach out directly. Kristine responds personally.
          </p>
        </FadeContent>
        <dl className="contact__lines">
          <div>
            <dt>Direct</dt>
            <dd>
              <a href="tel:+13107483811">(310) 748-3811</a>
            </dd>
          </div>
          <div>
            <dt>Office</dt>
            <dd>
              <a href="tel:+13108938300">(310) 893-8300</a>
            </dd>
          </div>
          <div>
            <dt>Email</dt>
            <dd>
              <a href="mailto:kristine@ciresocal.com">kristine@ciresocal.com</a>
            </dd>
          </div>
        </dl>
        <address className="contact__addr">
          Christie's International Real Estate Southern California
          <br />
          11911 San Vicente Blvd, Suite 390
          <br />
          Brentwood, Los Angeles, CA 90049
        </address>
        <div className="contact__social">
          <a href="https://www.instagram.com/kristinemillerestates/" target="_blank" rel="noreferrer">
            Instagram
          </a>
          <a href="https://www.linkedin.com/in/kristine-miller-marks/" target="_blank" rel="noreferrer">
            LinkedIn
          </a>
        </div>
      </div>

      <FadeContent className="contact__card">
        {sent ? (
          <div className="contact__thanks">
            <img src={LOGO} alt="" />
            <h3>Thank you.</h3>
            <p>Kristine will be in touch personally.</p>
          </div>
        ) : (
          <form
            className="form"
            onSubmit={(e) => {
              e.preventDefault()
              setSent(true)
            }}
          >
            <p className="form__title">Connect with Kristine</p>
            <input type="text" name="website" className="form__hp" tabIndex={-1} autoComplete="off" aria-hidden="true" />
            <div className="form__row">
              <label className="field">
                <input required name="name" placeholder=" " autoComplete="name" />
                <span>Full name (required)</span>
              </label>
              <label className="field">
                <input required type="email" name="email" placeholder=" " autoComplete="email" />
                <span>Email (required)</span>
              </label>
            </div>
            <label className="field">
              <input type="tel" name="phone" placeholder=" " autoComplete="tel" />
              <span>Phone</span>
            </label>
            <fieldset className="chips">
              <legend>I'm interested in</legend>
              {interests.map((x) => (
                <label key={x} className="chip">
                  <input type="checkbox" name="interest" value={x} />
                  <span>{x}</span>
                </label>
              ))}
            </fieldset>
            <div className="form__row">
              <label className="field field--select">
                <select name="type" defaultValue="">
                  <option value="" disabled>
                    Select
                  </option>
                  <option>Single-family home</option>
                  <option>Condo / townhome</option>
                  <option>Land / development</option>
                  <option>Multi-family</option>
                  <option>Other</option>
                </select>
                <span>Property type</span>
              </label>
              <label className="field field--select">
                <select name="timeline" defaultValue="">
                  <option value="" disabled>
                    Select
                  </option>
                  <option>Immediately</option>
                  <option>Within 3 months</option>
                  <option>3–6 months</option>
                  <option>6+ months</option>
                  <option>Just exploring</option>
                </select>
                <span>Timeline</span>
              </label>
            </div>
            <label className="field">
              <input name="budget" placeholder=" " />
              <span>Budget / price range</span>
            </label>
            <label className="field">
              <textarea name="message" rows={3} placeholder=" " />
              <span>Message</span>
            </label>
            <p className="form__legal">
              By sending, you agree to our <a href={`${SITE}/privacy`}>Privacy Policy</a>. Your details are used only to
              respond to your inquiry.
            </p>
            <button type="submit" className="btn btn--gold">
              <span className="btn__label">Send Inquiry</span>
              <span className="btn__fill" />
            </button>
          </form>
        )}
      </FadeContent>
    </section>
  )
}

/* ───────────────────────── Footer ───────────────────────── */

function Footer() {
  return (
    <footer className="footer">
      <div className="footer__top">
        <div className="footer__brand">
          <img src={LOGO} alt="Kristine Miller Estates monogram" />
          <div>
            <p className="footer__name">Kristine Miller</p>
            <p className="footer__sub">Estates · From the City to the Sea</p>
          </div>
        </div>
        <nav className="footer__nav" aria-label="Footer">
          {NAV.map((n) => (
            <a key={n.label} href={n.href}>
              {n.label}
            </a>
          ))}
        </nav>
        <ChristiesMark />
      </div>

      <p className="footer__word" aria-hidden="true">
        City to the Sea
      </p>

      <div className="footer__legal">
        <div className="footer__eho">
          <svg viewBox="0 0 40 40" width="34" height="34" aria-hidden="true">
            <path d="M20 4 3 17h4v18h26V17h4L20 4Z" fill="none" stroke="currentColor" strokeWidth="2" />
            <path d="M13 21h14M13 27h14" stroke="currentColor" strokeWidth="2.4" />
          </svg>
          <span>
            Equal Housing
            <br />
            Opportunity
          </span>
        </div>
        <div className="footer__text">
          <p>
            <strong>Equal Housing Opportunity.</strong> We are pledged to the letter and spirit of U.S. policy for the
            achievement of equal housing opportunity throughout the Nation. We encourage and support an affirmative
            advertising and marketing program in which there are no barriers to obtaining housing because of race, color,
            religion, sex, handicap, familial status, or national origin.
          </p>
          <p>
            <strong>Fair Housing.</strong> Kristine Miller does not discriminate on the basis of race, color, religion,
            sex, disability, familial status, national origin, or any class protected under California law, including
            ancestry, sexual orientation, gender identity, gender expression, marital status, source of income, age,
            veteran or military status, genetic information, citizenship, primary language, and immigration status.{' '}
            <a href={`${SITE}/fair-housing`}>Read the full statement.</a>
          </p>
          <p>
            © 2026 Kristine Miller Estates. Kristine D. Miller, Realtor — California DRE License #02125575 (licensed in
            California).
            <br />
            Brokerage: Christie's International Real Estate Southern California, 11911 San Vicente Blvd, Suite 390, Los
            Angeles, CA 90049.
          </p>
          <p className="footer__fine">
            Information deemed reliable but not guaranteed. Square footage and details should be independently verified.
          </p>
        </div>
      </div>
      <div className="footer__bottom">
        <div>
          <a href={`${SITE}/fair-housing`}>Fair Housing</a>
          <a href={`${SITE}/privacy`}>Privacy Policy</a>
          <a href={`${SITE}/terms`}>Terms of Use</a>
          <a href={`${SITE}/accessibility`}>Accessibility</a>
        </div>
        <a href="#top" className="footer__top-link" onClick={(e) => { e.preventDefault(); window.__lenis?.scrollTo(0, { duration: 2.2 }) }}>
          Back to top ↑
        </a>
      </div>
    </footer>
  )
}

/* ───────────────────────── App ───────────────────────── */

export default function App() {
  const [loading, setLoading] = useState(true)
  const [ready, setReady] = useState(false)

  useEffect(() => {
    const lenis = new Lenis({ duration: 1.25, smoothWheel: true })
    window.__lenis = lenis
    lenis.on('scroll', ScrollTrigger.update)
    const raf = (t) => lenis.raf(t * 1000)
    gsap.ticker.add(raf)
    gsap.ticker.lagSmoothing(0)
    if (loading) lenis.stop()
    return () => {
      gsap.ticker.remove(raf)
      lenis.destroy()
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  useEffect(() => {
    if (!loading) {
      window.__lenis?.start()
      const t = setTimeout(() => ScrollTrigger.refresh(), 400)
      return () => clearTimeout(t)
    }
  }, [loading])

  return (
    <>
      <Cursor />
      <AnimatePresence onExitComplete={() => setReady(true)}>
        {loading && (
          <Preloader
            onDone={() => {
              setLoading(false)
              setTimeout(() => setReady(true), 350)
            }}
          />
        )}
      </AnimatePresence>
      <Header ready={ready} />
      <main id="top">
        <Hero ready={ready} />
        <Marquee />
        <About />
        <Recognition />
        <Why />
        <Properties />
        <Reviews />
        <Services />
        <Neighborhoods />
        <Insights />
        <Contact />
      </main>
      <Footer />
    </>
  )
}
