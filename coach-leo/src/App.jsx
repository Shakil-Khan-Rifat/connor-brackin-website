import { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react'
import Lenis from 'lenis'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { AnimatePresence, motion, useScroll, useSpring, useTransform } from 'motion/react'
import SplitText from './bits/SplitText.jsx'
import BlurText from './bits/BlurText.jsx'
import { CircularText, CountUp, FadeContent, Magnet, ScrollReveal, ScrollVelocity, SpotlightCard } from './bits/misc.jsx'
import { ClickSpark, RotatingText, TiltedCard } from './bits/extra.jsx'
import { DecryptedText, Embers, GlareHover, Squares, StarBorder } from './bits/more.jsx'
import {
  about,
  benefits,
  certifications,
  contact,
  experience,
  goals,
  hero,
  marquee,
  reviews,
  services,
  servicesIntro,
  steps,
  why,
  whyFitness,
  whyTrainer,
} from './data.js'

gsap.registerPlugin(ScrollTrigger)

const img = (name) => `${import.meta.env.BASE_URL}img/${name}`
const ext = { target: '_blank', rel: 'noreferrer' }
const reduced = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches
let lenis = null

const Arrow = () => (
  <svg className="arrow" viewBox="0 0 16 16" aria-hidden="true">
    <path d="M4 12 12 4M5.5 4H12v6.5" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="square" />
  </svg>
)
const Star = () => (
  <svg viewBox="0 0 20 20" aria-hidden="true">
    <path d="M10 1.5l2.6 5.6 6.1.7-4.5 4.2 1.2 6-5.4-3-5.4 3 1.2-6L1.3 7.8l6.1-.7z" />
  </svg>
)

/* ───────── Preloader ───────── */
function Preloader({ onDone }) {
  const [n, setN] = useState(0)
  useEffect(() => {
    if (reduced()) {
      onDone()
      return
    }
    const start = performance.now()
    let raf
    const tick = (t) => {
      const p = Math.min((t - start) / 1700, 1)
      setN(Math.round((1 - Math.pow(1 - p, 3)) * 25))
      if (p < 1) raf = requestAnimationFrame(tick)
      else setTimeout(onDone, 350)
    }
    raf = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(raf)
  }, [onDone])
  return (
    <motion.div
      className="loader"
      initial={{ clipPath: 'inset(0 0 0% 0)' }}
      exit={{ clipPath: 'inset(0 0 100% 0)' }}
      transition={{ duration: 0.9, ease: [0.76, 0, 0.24, 1] }}
    >
      <motion.img
        src={img('logo.webp')}
        alt=""
        className="loader-logo"
        initial={{ opacity: 0, scale: 0.86, filter: 'blur(12px)' }}
        animate={{ opacity: 1, scale: 1, filter: 'blur(0px)' }}
        transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
      />
      <div className="loader-count">
        <span>{String(n).padStart(2, '0')}</span>+ <small>years making Chicago stronger</small>
      </div>
      <div className="loader-bar">
        <motion.i initial={{ scaleX: 0 }} animate={{ scaleX: 1 }} transition={{ duration: 1.7, ease: [0.33, 1, 0.68, 1] }} />
      </div>
    </motion.div>
  )
}

/* ───────── Cursor + progress ───────── */
function Cursor() {
  const dot = useRef(null)
  const ring = useRef(null)
  useEffect(() => {
    if (!window.matchMedia('(hover: hover) and (pointer: fine)').matches) return
    document.documentElement.classList.add('has-cursor')
    const pos = { x: innerWidth / 2, y: innerHeight / 2 }
    const r = { x: pos.x, y: pos.y }
    let raf
    const move = (e) => {
      pos.x = e.clientX
      pos.y = e.clientY
      const hot = e.target.closest('a, button, select, input, textarea, [data-cursor]')
      ring.current?.classList.toggle('is-hot', !!hot)
      const label = e.target.closest('[data-cursor]')?.dataset.cursor || ''
      if (ring.current) ring.current.dataset.label = label
    }
    const loop = () => {
      r.x += (pos.x - r.x) * 0.18
      r.y += (pos.y - r.y) * 0.18
      if (dot.current) dot.current.style.transform = `translate3d(${pos.x}px, ${pos.y}px, 0)`
      if (ring.current) ring.current.style.transform = `translate3d(${r.x}px, ${r.y}px, 0)`
      raf = requestAnimationFrame(loop)
    }
    window.addEventListener('pointermove', move)
    raf = requestAnimationFrame(loop)
    return () => {
      cancelAnimationFrame(raf)
      window.removeEventListener('pointermove', move)
      document.documentElement.classList.remove('has-cursor')
    }
  }, [])
  return (
    <>
      <div ref={ring} className="cursor-ring" aria-hidden="true" />
      <div ref={dot} className="cursor-dot" aria-hidden="true" />
    </>
  )
}

function Progress() {
  const { scrollYProgress } = useScroll()
  const scaleX = useSpring(scrollYProgress, { stiffness: 120, damping: 30 })
  return <motion.div className="progress" style={{ scaleX }} aria-hidden="true" />
}

/* ───────── Nav ───────── */
const navLinks = [
  ['#about', 'About Me'],
  ['#services', 'Services'],
  ['#method', 'Method'],
  ['#benefits', 'Benefits'],
  ['#reviews', 'Reviews'],
  ['#contact', 'Contact Me'],
]
function Nav() {
  const [scrolled, setScrolled] = useState(false)
  const [hidden, setHidden] = useState(false)
  const [open, setOpen] = useState(false)
  useEffect(() => {
    let last = 0
    const on = () => {
      const y = window.scrollY
      setScrolled(y > 40)
      setHidden(y > 400 && y > last)
      last = y
    }
    on()
    window.addEventListener('scroll', on, { passive: true })
    return () => window.removeEventListener('scroll', on)
  }, [])
  useEffect(() => {
    if (open) lenis?.stop()
    else lenis?.start()
  }, [open])
  return (
    <>
      <header className={`nav ${scrolled ? 'is-scrolled' : ''} ${hidden && !open ? 'is-hidden' : ''}`}>
        <a href="#top" className="nav-logo" aria-label="Body by Coach Leo, home">
          <img src={img('logo.webp')} alt="Body by Coach Leo" />
        </a>
        <nav className="nav-links" aria-label="Main">
          {navLinks.map(([h, l]) => (
            <a key={h} href={h} className="nav-link">
              <span data-text={l}>{l}</span>
            </a>
          ))}
        </nav>
        <a href="#contact" className="btn btn-red nav-cta">
          Book Free Assessment <Arrow />
        </a>
        <button
          type="button"
          className={`burger ${open ? 'is-open' : ''}`}
          aria-expanded={open}
          aria-controls="mobile-menu"
          aria-label={open ? 'Close menu' : 'Open menu'}
          onClick={() => setOpen((o) => !o)}
        >
          <i />
          <i />
        </button>
      </header>
      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-menu"
            className="menu"
            initial={{ clipPath: 'circle(0% at calc(100% - 44px) 44px)' }}
            animate={{ clipPath: 'circle(150% at calc(100% - 44px) 44px)' }}
            exit={{ clipPath: 'circle(0% at calc(100% - 44px) 44px)' }}
            transition={{ duration: 0.7, ease: [0.76, 0, 0.24, 1] }}
          >
            <nav aria-label="Mobile">
              {navLinks.map(([h, l], i) => (
                <motion.a
                  key={h}
                  href={h}
                  onClick={() => setOpen(false)}
                  initial={{ y: 40, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ delay: 0.25 + i * 0.06, duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
                >
                  <small>0{i + 1}</small>
                  {l}
                </motion.a>
              ))}
            </nav>
            <div className="menu-foot">
              <a href={`tel:${contact.tel}`}>{contact.phone}</a>
              <a href={`mailto:${contact.email}`}>{contact.email}</a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}

/* ───────── Hero ───────── */
function Hero({ ready }) {
  const ref = useRef(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] })
  const imgY = useTransform(scrollYProgress, [0, 1], ['0%', '18%'])
  const imgScale = useTransform(scrollYProgress, [0, 1], [1.08, 1.22])
  const ghostX = useTransform(scrollYProgress, [0, 1], ['0%', '-22%'])
  const copyY = useTransform(scrollYProgress, [0, 1], ['0%', '30%'])
  const [wide] = useState(() => window.matchMedia('(min-width: 960px)').matches)
  return (
    <section className="hero" id="top" ref={ref}>
      <Squares className="hero-grid" />
      <motion.div className="hero-ghost" style={{ x: ghostX }} aria-hidden="true">
        YOUNGER FOREVER
      </motion.div>
      <div className="wrap hero-inner">
        <motion.div className="hero-copy" style={{ y: wide ? copyY : 0 }}>
          {ready && (
            <>
              <motion.p
                className="eyebrow"
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.8, delay: 0.1 }}
              >
                <span className="eyebrow-line" />
                {hero.eyebrow}
              </motion.p>
              <h1 className="hero-title" aria-label="Younger Forever Professional Fitness Trainer Master Trainer Leo">
                <SplitText as="span" text="Younger" className="ht-line ht-big" scroll={false} delay={0.15} />
                <SplitText as="span" text="Forever" className="ht-line ht-big ht-outline" scroll={false} delay={0.3} />
                <SplitText
                  as="span"
                  text="Professional Fitness Trainer"
                  className="ht-line ht-mid"
                  splitBy="words"
                  scroll={false}
                  delay={0.6}
                  stagger={0.08}
                />
                <SplitText as="span" text="Master Trainer Leo" className="ht-line ht-red" scroll={false} delay={0.75} stagger={0.03} />
              </h1>
              <BlurText text={hero.lede} className="hero-lede" delay={1} stagger={0.012} immediate />
              <motion.div
                className="hero-ctas"
                initial={{ opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.9, delay: 1.3, ease: [0.22, 1, 0.36, 1] }}
              >
                <Magnet strength={5}>
                  <StarBorder href="#contact" color="#ffffff">
                    Book Free Assessment <Arrow />
                  </StarBorder>
                </Magnet>
                <a href="#about" className="btn btn-ghost">
                  Meet Your Coach
                </a>
              </motion.div>
              <motion.ul
                className="hero-stats"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 1, delay: 1.5 }}
              >
                <li className="hs-years">
                  <CountUp to={25} suffix="+" className="hs-num" />
                  <span>
                    Years
                    <br />
                    Experience
                  </span>
                </li>
                {hero.tags.map((t) => (
                  <li key={t} className="hs-tag">
                    <span className="spark">✦</span> {t}
                  </li>
                ))}
              </motion.ul>
            </>
          )}
        </motion.div>
        <div className="hero-visual">
          <motion.div
            className="hero-frame"
            initial={{ clipPath: 'polygon(30% 0, 30% 0, 0 100%, 0 100%)' }}
            animate={ready ? { clipPath: 'polygon(18% 0, 100% 0, 82% 100%, 0 100%)' } : {}}
            transition={{ duration: 1.5, delay: 0.2, ease: [0.76, 0, 0.24, 1] }}
          >
            <motion.img src={img('hero.webp')} alt="Senior athlete squatting with a barbell in a Chicago gym" style={{ y: imgY, scale: imgScale }} />
            <div className="hero-frame-shade" />
          </motion.div>
          <motion.i
            className="hero-slash"
            initial={{ scaleY: 0 }}
            animate={ready ? { scaleY: 1 } : {}}
            transition={{ duration: 1.1, delay: 1, ease: [0.76, 0, 0.24, 1] }}
            aria-hidden="true"
          />
          <motion.div
            className="hero-badge-wrap"
            initial={{ scale: 0, rotate: -90 }}
            animate={ready ? { scale: 1, rotate: 0 } : {}}
            transition={{ type: 'spring', stiffness: 120, damping: 14, delay: 1.4 }}
          >
            <CircularText text="YOUNGER FOREVER ✦ 25+ YEARS ✦ CHICAGO ✦ " className="hero-badge" duration={18}>
              <img src={img('favicon-src.webp')} alt="" className="badge-mark" />
            </CircularText>
          </motion.div>
          <motion.div
            className="hero-chip"
            initial={{ opacity: 0, y: 30 }}
            animate={ready ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.9, delay: 1.7, ease: [0.22, 1, 0.36, 1] }}
          >
            <span className="chip-dot" />
            Now training:{' '}
            <RotatingText texts={['Personal Training', 'Strength & Mobility', 'Online Coaching', 'Pickleball Players']} interval={2200} />
          </motion.div>
        </div>
      </div>
      <a href="#services" className="scroll-cue" aria-label="Scroll to services">
        <span />
      </a>
    </section>
  )
}

/* ───────── Services (pinned horizontal) ───────── */
function Services({ onOpen }) {
  const section = useRef(null)
  const track = useRef(null)
  useLayoutEffect(() => {
    const mm = gsap.matchMedia()
    mm.add('(min-width: 960px) and (prefers-reduced-motion: no-preference)', () => {
      const el = track.current
      const dist = () => el.scrollWidth - window.innerWidth
      const tween = gsap.to(el, {
        x: () => -dist(),
        ease: 'none',
        scrollTrigger: {
          trigger: section.current,
          start: 'top top',
          end: () => `+=${dist()}`,
          pin: true,
          scrub: 0.8,
          invalidateOnRefresh: true,
          anticipatePin: 1,
        },
      })
      el.querySelectorAll('.svc-img img').forEach((im) => {
        gsap.fromTo(
          im,
          { xPercent: -8 },
          {
            xPercent: 8,
            ease: 'none',
            scrollTrigger: { trigger: im.closest('.svc'), containerAnimation: tween, start: 'left right', end: 'right left', scrub: true },
          },
        )
      })
    })
    return () => mm.revert()
  }, [])
  return (
    <section className="services" id="services" ref={section}>
      <div className="services-track" ref={track}>
        <div className="svc-intro">
          <p className="eyebrow">
            <span className="eyebrow-line" />
            Services
          </p>
          <SplitText text="Fitness Coaching without Disrupting Busy Schedule" className="h2" splitBy="words" stagger={0.06} />
          <p className="svc-lede">
            Start from today and develop endurance, strength, and power with personal coaching in Chicago without compromising on your schedule
          </p>
          <p className="svc-sub">{servicesIntro.body}</p>
          <div className="svc-hint" aria-hidden="true">
            <span>Scroll</span>
            <i />
          </div>
        </div>
        {services.map((s, i) => (
          <article className="svc" key={s.id} data-cursor="Explore">
            <button type="button" className="svc-hit" onClick={() => onOpen(i)} aria-label={`Explore ${s.name}`} />
            <div className="svc-img">
              <img src={img(s.card)} alt="" loading="lazy" />
            </div>
            <div className="svc-num">0{i + 1}</div>
            <div className="svc-body">
              <h3>{s.name}</h3>
              <p>{s.short}</p>
              <span className="svc-more">
                Get Started <Arrow />
              </span>
            </div>
          </article>
        ))}
        <div className="svc-end">
          <p>Not sure where to start?</p>
          <a href="#contact" className="btn btn-red">
            Book Free Assessment <Arrow />
          </a>
        </div>
      </div>
    </section>
  )
}

function ServiceSheet({ index, onClose, onNav }) {
  const s = services[index]
  const ref = useRef(null)
  useEffect(() => {
    lenis?.stop()
    const onKey = (e) => e.key === 'Escape' && onClose()
    window.addEventListener('keydown', onKey)
    ref.current?.focus()
    return () => {
      lenis?.start()
      window.removeEventListener('keydown', onKey)
    }
  }, [onClose])
  useEffect(() => {
    ref.current?.scrollTo({ top: 0 })
  }, [index])
  const next = (index + 1) % services.length
  return (
    <motion.div className="sheet-wrap" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
      <div className="sheet-backdrop" onClick={onClose} />
      <motion.aside
        ref={ref}
        tabIndex={-1}
        role="dialog"
        aria-modal="true"
        aria-label={s.name}
        className="sheet"
        data-lenis-prevent
        initial={{ x: '100%' }}
        animate={{ x: 0 }}
        exit={{ x: '100%' }}
        transition={{ duration: 0.8, ease: [0.76, 0, 0.24, 1] }}
      >
        <button type="button" className="sheet-close" onClick={onClose} aria-label="Close">
          <i />
          <i />
        </button>
        <AnimatePresence mode="wait">
          <motion.div
            key={s.id}
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="sheet-hero">
              <motion.img
                src={img(s.photo)}
                alt=""
                initial={{ scale: 1.25 }}
                animate={{ scale: 1 }}
                transition={{ duration: 1.4, ease: [0.22, 1, 0.36, 1] }}
              />
              <div className="sheet-hero-text">
                <span className="sheet-kicker">0{index + 1} / Service</span>
                <h2>{s.title}</h2>
              </div>
            </div>
            <div className="sheet-body">
              <p className="sheet-intro">{s.intro}</p>
              {s.body.map((p) => (
                <p key={p.slice(0, 20)}>{p}</p>
              ))}
              <h3>{s.featuresTitle}</h3>
              <div className="sheet-features">
                {s.features.map(([t, d], i) => (
                  <motion.div
                    className="sf"
                    key={t}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.3 + i * 0.08, duration: 0.6 }}
                  >
                    <span className="sf-num">0{i + 1}</span>
                    <h4>{t}</h4>
                    <p>{d}</p>
                  </motion.div>
                ))}
              </div>
              <div className="sheet-actions">
                <a href="#contact" className="btn btn-red" onClick={onClose}>
                  Book Free Assessment <Arrow />
                </a>
                <button type="button" className="btn btn-ghost-dark" onClick={() => onNav(next)}>
                  Next: {services[next].name} →
                </button>
              </div>
            </div>
          </motion.div>
        </AnimatePresence>
      </motion.aside>
    </motion.div>
  )
}

/* ───────── About ───────── */
function About() {
  const ref = useRef(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] })
  const y = useTransform(scrollYProgress, [0, 1], ['10%', '-10%'])
  const rot = useTransform(scrollYProgress, [0, 1], [-6, 6])
  return (
    <section className="about" id="about" ref={ref}>
      <div className="about-bg-word" aria-hidden="true">
        LEO
      </div>
      <div className="wrap about-grid">
        <div className="about-visual">
          <motion.div className="about-photo" style={{ y }}>
            <img src={img('about-banner.webp')} alt="Coach guiding a senior client through a dumbbell raise" loading="lazy" />
          </motion.div>
          <motion.div className="about-flyer" style={{ rotate: rot }}>
            <TiltedCard src={img('leo-portrait.webp')} alt="Leo's personal trainer profile: certifications, experience and training philosophy" caption="Coach Leo" />
          </motion.div>
          <div className="about-years">
            <CountUp to={25} suffix="+" className="ay-num" />
            <span>Years of Experience</span>
          </div>
        </div>
        <div className="about-copy">
          <p className="eyebrow">
            <span className="eyebrow-line" />
            Healthy and Active Lifestyle with Coach Leo
          </p>
          <SplitText text={about.title} className="h2" splitBy="words" stagger={0.05} />
          <ScrollReveal text={about.hello} as="p" className="about-hello" />
          {about.paras.map((p, i) => (
            <FadeContent key={i} delay={i * 0.08}>
              <p>{p}</p>
            </FadeContent>
          ))}
          <FadeContent delay={0.25}>
            <p>{about.more}</p>
          </FadeContent>
          <FadeContent delay={0.3} className="about-ctas">
            <a href="#credentials" className="btn btn-red">
              Learn More <Arrow />
            </a>
            <a href="#contact" className="btn btn-ghost">
              Get in touch
            </a>
          </FadeContent>
        </div>
      </div>
    </section>
  )
}

/* ───────── Credentials ───────── */
function Credentials({ onZoom }) {
  return (
    <section className="creds" id="credentials">
      <div className="wrap creds-grid">
        <div>
          <p className="eyebrow">
            <span className="eyebrow-line" />
            Certified Fitness Coach in Chicago
          </p>
          <h2 className="h2">
            <DecryptedText text="Certifications" />
            <br />
            <span className="red">&amp; Experience</span>
          </h2>
          <ul className="cert-list">
            {certifications.map((c, i) => (
              <FadeContent as="li" key={c} delay={i * 0.06} y={20} blur={false}>
                <span className="cert-idx">{String(i + 1).padStart(2, '0')}</span>
                <span>{c}</span>
              </FadeContent>
            ))}
          </ul>
          <div className="exp">
            {experience.map((e) => (
              <span key={e} className="exp-pill">
                {e}
              </span>
            ))}
          </div>
          <blockquote className="philosophy">
            <span className="q">“</span>
            {about.philosophy}
            <cite>Training philosophy, Coach Leo</cite>
          </blockquote>
        </div>
        <div className="docs">
          <motion.button
            type="button"
            className="doc doc-a"
            onClick={() => onZoom('leo-portrait.webp', 'Leo, personal trainer profile')}
            initial={{ rotate: -14, y: 80, opacity: 0 }}
            whileInView={{ rotate: -6, y: 0, opacity: 1 }}
            whileHover={{ rotate: -2, y: -10, scale: 1.03 }}
            viewport={{ once: true, margin: '-15%' }}
            transition={{ type: 'spring', stiffness: 90, damping: 16 }}
            data-cursor="View"
          >
            <img src={img('leo-portrait.webp')} alt="Leo, personal trainer profile sheet" loading="lazy" />
          </motion.button>
          <motion.button
            type="button"
            className="doc doc-b"
            onClick={() => onZoom('leo-portrait-2.webp', '2009 Perform Better Functional Training Series certificate')}
            initial={{ rotate: 16, y: 120, opacity: 0 }}
            whileInView={{ rotate: 7, y: 0, opacity: 1 }}
            whileHover={{ rotate: 2, y: -10, scale: 1.03 }}
            viewport={{ once: true, margin: '-15%' }}
            transition={{ type: 'spring', stiffness: 90, damping: 16, delay: 0.15 }}
            data-cursor="View"
          >
            <img src={img('leo-portrait-2.webp')} alt="2009 Perform Better Functional Training Series certificate of completion" loading="lazy" />
          </motion.button>
          <span className="docs-hint">Tap a document to view it</span>
        </div>
      </div>
    </section>
  )
}

/* ───────── Method (3 steps) ───────── */
function Method() {
  const ref = useRef(null)
  useLayoutEffect(() => {
    if (reduced()) return
    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.method-line path',
        { strokeDashoffset: 1 },
        { strokeDashoffset: 0, ease: 'none', scrollTrigger: { trigger: '.method-steps', start: 'top 75%', end: 'bottom 55%', scrub: true } },
      )
      gsap.utils.toArray('.step').forEach((el, i) => {
        gsap.from(el, {
          y: 80,
          opacity: 0,
          rotateX: -25,
          duration: 1,
          ease: 'expo.out',
          scrollTrigger: { trigger: '.method-steps', start: `top ${75 - i * 10}%`, once: true },
        })
      })
    }, ref)
    return () => ctx.revert()
  }, [])
  return (
    <section className="method" id="method" ref={ref}>
      <div className="wrap">
        <div className="method-head">
          <p className="eyebrow">
            <span className="eyebrow-line" />
            How it works
          </p>
          <SplitText text="Getting in Shape Takes only 3 Steps" className="h2" splitBy="words" stagger={0.06} />
        </div>
        <div className="method-steps">
          <svg className="method-line" viewBox="0 0 1200 160" preserveAspectRatio="none" aria-hidden="true">
            <path d="M0 120 C 200 120, 250 30, 420 40 S 700 140, 820 110 S 1050 20, 1200 40" pathLength="1" strokeDasharray="1" />
          </svg>
          {steps.map(([t, d], i) => (
            <div className="step" key={t}>
              <span className="step-num">0{i + 1}.</span>
              <h3>{t}</h3>
              <p>{d}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

/* ───────── Benefits ───────── */
function Benefits({ onZoom }) {
  const [open, setOpen] = useState(0)
  return (
    <section className="benefits" id="benefits">
      <div className="wrap benefits-grid">
        <div className="benefits-side">
          <p className="eyebrow">
            <span className="eyebrow-line" />
            10 Benefits of Working With a Trainer
          </p>
          <SplitText text="Not an Ordinary Fitness Coaching, But a Life-Long Health Plan" className="h2" splitBy="words" stagger={0.05} />
          <p className="benefits-lede">
            Personal training and fitness sessions with coach Leo isn’t just about shaping your body, but a difference that helps you transform your bad
            habits into life-long discipline
          </p>
          <p className="benefits-note">{whyTrainer}</p>
          <div className="reads">
            <button type="button" className="read" onClick={() => onZoom('benefits.webp', '10 Benefits of Working With a Trainer')} data-cursor="Read">
              <img src={img('benefits.webp')} alt="" loading="lazy" />
              <span>
                <small>Read</small>10 Benefits of Working With a Trainer
              </span>
            </button>
            <button type="button" className="read" onClick={() => onZoom('what-a-trainer.webp', 'What a Trainer Can Do for You')} data-cursor="Read">
              <img src={img('what-a-trainer.webp')} alt="" loading="lazy" />
              <span>
                <small>Read</small>What a Trainer Can Do for You
              </span>
            </button>
          </div>
        </div>
        <ol className="acc">
          {benefits.map(([t, d, long], i) => {
            const isOpen = open === i
            return (
              <li key={t} className={`acc-item ${isOpen ? 'is-open' : ''}`}>
                <button type="button" className="acc-head" aria-expanded={isOpen} onClick={() => setOpen(isOpen ? -1 : i)}>
                  <span className="acc-num">{String(i + 1).padStart(2, '0')}</span>
                  <span className="acc-title">{t}</span>
                  <span className="acc-plus" aria-hidden="true" />
                </button>
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      className="acc-panel"
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                    >
                      <div className="acc-inner">
                        <p className="acc-short">{d}</p>
                        <p>{long}</p>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </li>
            )
          })}
        </ol>
      </div>
    </section>
  )
}

/* ───────── Why ───────── */
const whyTabs = ['Why Choose Coach Leo?', 'Why Coach Leo for Fitness?']
function Why() {
  const [tab, setTab] = useState(0)
  const ref = useRef(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] })
  const y = useTransform(scrollYProgress, [0, 1], ['-12%', '12%'])
  const list = tab === 0 ? why : whyFitness
  return (
    <section className="why" ref={ref}>
      <div className="why-photo">
        <motion.img src={img('senior-dumbbells.webp')} alt="Senior man doing dumbbell curls in the gym" style={{ y }} loading="lazy" />
      </div>
      <div className="wrap why-inner">
        <div className="why-head">
          <div className="tabs" role="tablist" aria-label="Why Coach Leo">
            {whyTabs.map((l, i) => (
              <button key={l} role="tab" type="button" aria-selected={tab === i} className={tab === i ? 'is-on' : ''} onClick={() => setTab(i)}>
                {tab === i && <motion.span layoutId="tab-pill" className="tab-pill" transition={{ type: 'spring', stiffness: 380, damping: 30 }} />}
                <span className="tab-label">{l}</span>
              </button>
            ))}
          </div>
          <SplitText key={tab} text={whyTabs[tab]} className="h2" splitBy="words" stagger={0.06} />
          <p>
            Achieving your fitness goals requires more than workouts. It takes the right coach, a personalized plan, and consistent support every step of the
            way.
          </p>
        </div>
        <div className="why-cards">
          <AnimatePresence mode="popLayout">
            {list.map(([t, d], i) => (
              <motion.div
                key={t}
                layout
                initial={{ opacity: 0, y: 40, rotateX: -30 }}
                animate={{ opacity: 1, y: 0, rotateX: 0 }}
                exit={{ opacity: 0, y: -30 }}
                transition={{ duration: 0.6, delay: i * 0.07, ease: [0.22, 1, 0.36, 1] }}
              >
                <SpotlightCard className="why-card">
                  <GlareHover className="why-card-in">
                    <span className="why-idx">0{i + 1}</span>
                    <h3>{t}</h3>
                    <p>{d}</p>
                  </GlareHover>
                </SpotlightCard>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      </div>
    </section>
  )
}

/* ───────── Gallery (Younger forever) ───────── */
const galleryImgs = [
  ['hero.webp', 'Barbell squats at the gym'],
  ['personal-training.webp', 'Coached barbell curl'],
  ['pickleball.webp', 'Pickleball forehand'],
  ['strength-mobility.webp', 'Seated strength class with wrist weights'],
  ['online-coaching.webp', 'Plank in front of a laptop'],
  ['online-card.webp', 'At-home dumbbell work on a stability ball'],
  ['senior-dumbbells.webp', 'Dumbbell curl'],
  ['personal-training-card.jpg', 'Stretching before a session'],
  ['strength-card.webp', 'Light dumbbell punches'],
  ['about-banner.webp', 'Assisted dumbbell raise'],
]
function Gallery() {
  const ref = useRef(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] })
  const x1 = useTransform(scrollYProgress, [0, 1], ['0%', '-30%'])
  const x2 = useTransform(scrollYProgress, [0, 1], ['-30%', '0%'])
  const rowA = galleryImgs.slice(0, 5)
  const rowB = galleryImgs.slice(5)
  return (
    <section className="gallery" ref={ref}>
      <div className="wrap gallery-head">
        <SplitText text="Younger Forever" className="gallery-title" stagger={0.04} />
        <FadeContent>
          <p>{about.over40}</p>
        </FadeContent>
      </div>
      <motion.div className="g-row" style={{ x: x1 }}>
        {[...rowA, ...rowA].map(([s, a], i) => (
          <figure key={i} className="g-item">
            <img src={img(s)} alt={i < rowA.length ? a : ''} loading="lazy" />
          </figure>
        ))}
      </motion.div>
      <motion.div className="g-row g-row-b" style={{ x: x2 }}>
        {[...rowB, ...rowB].map(([s, a], i) => (
          <figure key={i} className="g-item">
            <img src={img(s)} alt={i < rowB.length ? a : ''} loading="lazy" />
          </figure>
        ))}
      </motion.div>
    </section>
  )
}

/* ───────── Reviews ───────── */
function Reviews() {
  const [i, setI] = useState(0)
  const [paused, setPaused] = useState(false)
  useEffect(() => {
    if (paused || reduced()) return
    const id = setTimeout(() => setI((n) => (n + 1) % reviews.length), 9000)
    return () => clearTimeout(id)
  }, [i, paused])
  const r = reviews[i]
  return (
    <section className="reviews" id="reviews">
      <div className="wrap">
        <div className="reviews-head">
          <p className="eyebrow">
            <span className="eyebrow-line" />
            Posted on Google
          </p>
          <SplitText text="What Clients Say" className="h2" splitBy="words" />
          <div className="g-rating" aria-label="Five star reviews on Google">
            <span className="g-logo" aria-hidden="true">
              <b style={{ color: '#4285F4' }}>G</b>
              <b style={{ color: '#EA4335' }}>o</b>
              <b style={{ color: '#FBBC05' }}>o</b>
              <b style={{ color: '#4285F4' }}>g</b>
              <b style={{ color: '#34A853' }}>l</b>
              <b style={{ color: '#EA4335' }}>e</b>
            </span>
            <span className="stars">
              {[0, 1, 2, 3, 4].map((k) => (
                <Star key={k} />
              ))}
            </span>
          </div>
        </div>
        <div className="rv" onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)}>
          <div className="rv-quote-mark" aria-hidden="true">
            “
          </div>
          <AnimatePresence mode="wait">
            <motion.figure
              key={r.name}
              className="rv-card"
              initial={{ opacity: 0, y: 40, filter: 'blur(10px)' }}
              animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
              exit={{ opacity: 0, y: -30, filter: 'blur(10px)' }}
              transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            >
              <blockquote className={r.text.length > 400 ? 'is-long' : ''}>{r.text}</blockquote>
              <figcaption>
                <span className="rv-avatar">{r.name.split(' ').map((p) => p[0]).join('')}</span>
                <span>
                  <strong>{r.name}</strong>
                  <span className="stars sm">
                    {[0, 1, 2, 3, 4].map((k) => (
                      <Star key={k} />
                    ))}
                  </span>
                </span>
              </figcaption>
            </motion.figure>
          </AnimatePresence>
          <div className="rv-nav">
            {reviews.map((x, k) => (
              <button
                key={x.name}
                type="button"
                className={`rv-dot ${k === i ? 'is-on' : ''}`}
                onClick={() => setI(k)}
                aria-label={`Review by ${x.name}`}
                aria-current={k === i}
              >
                <span>{x.name}</span>
                <i>{k === i && !paused && <motion.b initial={{ scaleX: 0 }} animate={{ scaleX: 1 }} transition={{ duration: 9, ease: 'linear' }} />}</i>
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

/* ───────── CTA ───────── */
function Cta() {
  return (
    <section className="cta">
      <Embers className="cta-embers" count={60} />
      <div className="wrap cta-inner">
        <SplitText text="Let’s Transform Health without Delay" className="cta-title" splitBy="words" stagger={0.07} />
        <FadeContent>
          <p>Start your transformation today with a personalized fitness plan designed for you to shape your body, achieve strength, and live a healthy life.</p>
        </FadeContent>
        <Magnet strength={4}>
          <a href="#contact" className="btn btn-white btn-xl">
            Book Your Assessment <Arrow />
          </a>
        </Magnet>
      </div>
      <div className="cta-marquee">
        <ScrollVelocity items={['Build strength', 'Improve flexibility', 'General fitness', 'Virtual training']} baseVelocity={50} separator="✦" />
      </div>
    </section>
  )
}

/* ───────── Contact ───────── */
function Contact() {
  const [sent, setSent] = useState(false)
  const submit = (e) => {
    e.preventDefault()
    const f = new FormData(e.currentTarget)
    const body = `Name: ${f.get('name')}\nEmail: ${f.get('email')}\nPhone: ${f.get('phone')}\nMain goal: ${f.get('goal')}\n\n${f.get('more')}`
    window.location.href = `mailto:${contact.email}?subject=${encodeURIComponent('Free Assessment Request')}&body=${encodeURIComponent(body)}`
    setSent(true)
  }
  const info = [
    ['Email Address', contact.email, `mailto:${contact.email}`],
    ['Call Coach Leo', contact.phone, `tel:${contact.tel}`],
    ['Training Location', `${contact.gym}, ${contact.street}, ${contact.city}`, contact.maps],
  ]
  return (
    <section className="contact" id="contact">
      <div className="wrap">
        <div className="contact-head">
          <p className="eyebrow">
            <span className="eyebrow-line" />
            Personalized Fitness Goals Just a Call Away
          </p>
          <SplitText text="Healthy Lifestyle, Just a Form Away" className="h2" splitBy="words" />
          <p>Fill out the form today to start your personalized coaching journey with Coach Leo in Chicago</p>
        </div>
        <div className="contact-grid">
          <div className="contact-info">
            {info.map(([l, v, h], i) => (
              <FadeContent key={l} delay={i * 0.08}>
                <a href={h} className="ci" {...(h.startsWith('http') ? ext : {})}>
                  <span className="ci-label">{l}</span>
                  <span className="ci-val">{v}</span>
                  <Arrow />
                </a>
              </FadeContent>
            ))}
            <div className="map">
              <iframe title="Map: SPORT Fitness Chicago, 2525 N Elston Ave" src={contact.mapEmbed} loading="lazy" referrerPolicy="no-referrer-when-downgrade" />
            </div>
          </div>
          <form className="form" onSubmit={submit} id="book-free-assessment">
            <h3>Book Free Assessment</h3>
            <p className="form-sub">Bring your body in shape and live life to the fullest with Coach Leo offering expert guidance, customized workouts, and friendly support</p>
            <div className="field">
              <input id="f-name" name="name" required placeholder=" " autoComplete="name" />
              <label htmlFor="f-name">Your Name</label>
            </div>
            <div className="field-row">
              <div className="field">
                <input id="f-email" name="email" type="email" required placeholder=" " autoComplete="email" />
                <label htmlFor="f-email">Email Address</label>
              </div>
              <div className="field">
                <input id="f-phone" name="phone" type="tel" placeholder=" " autoComplete="tel" />
                <label htmlFor="f-phone">Phone Number</label>
              </div>
            </div>
            <fieldset className="goals">
              <legend>Your Main Goal</legend>
              {goals.map((g, k) => (
                <label key={g} className="goal">
                  <input type="radio" name="goal" value={g} defaultChecked={k === 0} />
                  <span>{g}</span>
                </label>
              ))}
            </fieldset>
            <div className="field">
              <textarea id="f-more" name="more" rows="4" placeholder=" " />
              <label htmlFor="f-more">Tell Us More</label>
            </div>
            <button type="submit" className="btn btn-red btn-block">
              {sent ? 'Opening your email app…' : 'Submit'} <Arrow />
            </button>
          </form>
        </div>
      </div>
    </section>
  )
}

/* ───────── Footer ───────── */
function Footer() {
  return (
    <footer className="footer">
      <div className="wrap footer-grid">
        <div className="f-brand">
          <div className="f-logo">
            <img src={img('logo.webp')} alt="Body by Coach Leo" loading="lazy" />
          </div>
          <div className="f-social">
            <a href={contact.instagram} {...ext} aria-label="Instagram">
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <rect x="3" y="3" width="18" height="18" rx="5" fill="none" stroke="currentColor" strokeWidth="1.8" />
                <circle cx="12" cy="12" r="4" fill="none" stroke="currentColor" strokeWidth="1.8" />
                <circle cx="17.5" cy="6.5" r="1.2" fill="currentColor" />
              </svg>
            </a>
            <a href={contact.facebook} {...ext} aria-label="Facebook">
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d="M14 8.5V6.8c0-.8.5-1.3 1.3-1.3H17V2.5h-2.6C11.7 2.5 10.5 4 10.5 6.5v2H8v3h2.5v10H14v-10h2.6l.4-3z" fill="currentColor" />
              </svg>
            </a>
          </div>
        </div>
        <div>
          <h4>Quick Links</h4>
          <a href="#top">Home</a>
          <a href="#about">About Me</a>
          <a href="#services">Services</a>
          <a href="#contact">Contact Me</a>
        </div>
        <div>
          <h4>Services</h4>
          {services.map((s) => (
            <a key={s.id} href="#services">
              {s.name}
            </a>
          ))}
        </div>
        <div>
          <h4>Contact Information</h4>
          <a href={`mailto:${contact.email}`}>{contact.email}</a>
          <a href={`tel:${contact.tel}`}>{contact.phone}</a>
          <a href={contact.maps} {...ext}>
            {contact.gym}, {contact.street}, {contact.city}
          </a>
        </div>
      </div>
      <div className="f-giant" aria-hidden="true">
        <span>Body by</span> Coach Leo
      </div>
      <div className="wrap f-bottom">
        <span>© 2026 Body by Coach Leo. All rights reserved.</span>
        <a href="#top">Back to top ↑</a>
      </div>
    </footer>
  )
}

/* ───────── Lightbox ───────── */
function Lightbox({ item, onClose }) {
  useEffect(() => {
    if (!item) return
    lenis?.stop()
    const onKey = (e) => e.key === 'Escape' && onClose()
    window.addEventListener('keydown', onKey)
    return () => {
      lenis?.start()
      window.removeEventListener('keydown', onKey)
    }
  }, [item, onClose])
  return (
    <AnimatePresence>
      {item && (
        <motion.div
          className="lightbox"
          role="dialog"
          aria-modal="true"
          aria-label={item.alt}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          data-lenis-prevent
        >
          <motion.img
            src={img(item.src)}
            alt={item.alt}
            initial={{ scale: 0.85, y: 40, rotate: -3 }}
            animate={{ scale: 1, y: 0, rotate: 0 }}
            exit={{ scale: 0.9, y: 30, opacity: 0 }}
            transition={{ type: 'spring', stiffness: 160, damping: 20 }}
          />
          <button type="button" className="sheet-close lb-close" aria-label="Close" onClick={onClose}>
            <i />
            <i />
          </button>
        </motion.div>
      )}
    </AnimatePresence>
  )
}

/* ───────── App ───────── */
export default function App() {
  const [loading, setLoading] = useState(true)
  const [sheet, setSheet] = useState(-1)
  const [zoom, setZoom] = useState(null)

  useEffect(() => {
    if (reduced()) return
    lenis = new Lenis({ lerp: 0.09 })
    lenis.on('scroll', ScrollTrigger.update)
    const tick = (t) => lenis.raf(t * 1000)
    gsap.ticker.add(tick)
    gsap.ticker.lagSmoothing(0)
    const onClick = (e) => {
      const a = e.target.closest('a[href^="#"]')
      if (!a) return
      const id = a.getAttribute('href')
      const target = id === '#top' ? 0 : document.querySelector(id)
      if (target === null) return
      e.preventDefault()
      lenis.scrollTo(target, { offset: 0, duration: 1.6 })
    }
    document.addEventListener('click', onClick)
    return () => {
      gsap.ticker.remove(tick)
      document.removeEventListener('click', onClick)
      lenis.destroy()
      lenis = null
    }
  }, [])

  useEffect(() => {
    if (loading) lenis?.stop()
    else {
      lenis?.start()
      ScrollTrigger.refresh()
    }
  }, [loading])

  const closeSheet = useCallback(() => setSheet(-1), [])
  const closeZoom = useCallback(() => setZoom(null), [])
  const doneLoading = useCallback(() => setLoading(false), [])
  const onZoom = (src, alt) => setZoom({ src, alt })

  return (
    <ClickSpark color="#CF091A">
      <a href="#main" className="skip">
        Skip to content
      </a>
      <AnimatePresence>{loading && <Preloader onDone={doneLoading} />}</AnimatePresence>
      <Cursor />
      <Progress />
      <Nav />
      <main id="main">
        <Hero ready={!loading} />
        <div className="marquee-band">
          <ScrollVelocity items={marquee} baseVelocity={45} separator="✦" />
        </div>
        <Services onOpen={setSheet} />
        <About />
        <Credentials onZoom={onZoom} />
        <Method />
        <Benefits onZoom={onZoom} />
        <Why />
        <Gallery />
        <Reviews />
        <Cta />
        <Contact />
      </main>
      <Footer />
      <AnimatePresence>{sheet >= 0 && <ServiceSheet index={sheet} onClose={closeSheet} onNav={setSheet} />}</AnimatePresence>
      <Lightbox item={zoom} onClose={closeZoom} />
    </ClickSpark>
  )
}
