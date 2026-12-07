import { useCallback, useEffect, useRef, useState } from 'react'
import Lenis from 'lenis'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { AnimatePresence, motion, useScroll, useSpring } from 'motion/react'
import { ClickSpark } from './bits/extra.jsx'
import { SparkGlyph, reduced } from './bits/spark.jsx'
import { nav, studio } from './data.js'
import { ArrowUpRight, Facebook, Icon, Instagram, Link, ext, img, useRoute } from './ui.jsx'
import Home from './pages/Home.jsx'
import About from './pages/About.jsx'
import Plans from './pages/Plans.jsx'
import Challenge from './pages/Challenge.jsx'
import BookClass from './pages/BookClass.jsx'
import Contact from './pages/Contact.jsx'
import Privacy from './pages/Privacy.jsx'

gsap.registerPlugin(ScrollTrigger)

const routes = {
  '/': { C: Home, title: 'One Spark Fitness · Group Fitness Classes in Phoenixville, PA' },
  '/about': { C: About, title: 'About · One Spark Fitness' },
  '/plans-pricing': { C: Plans, title: 'Plans & Pricing · One Spark Fitness' },
  '/challenge': { C: Challenge, title: '12 Week Challenge · One Spark Fitness' },
  '/book-a-class': { C: BookClass, title: 'Book A Class · One Spark Fitness' },
  '/contact': { C: Contact, title: 'Contact · One Spark Fitness' },
  '/privacy-policy': { C: Privacy, title: 'Privacy Policy · One Spark Fitness' },
}

let lenis = null

/* ───────── Preloader ───────── */
function Preloader({ onDone }) {
  const [n, setN] = useState(0)
  useEffect(() => {
    if (reduced()) return onDone()
    const start = performance.now()
    let raf
    const tick = (t) => {
      const p = Math.min((t - start) / 1600, 1)
      setN(Math.round((1 - Math.pow(1 - p, 3)) * 100))
      if (p < 1) raf = requestAnimationFrame(tick)
      else setTimeout(onDone, 300)
    }
    raf = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(raf)
  }, [onDone])
  return (
    <motion.div className="loader" exit={{ opacity: 1 }} transition={{ duration: 1 }}>
      <motion.div className="loader-panel lp-teal" exit={{ y: '-100%' }} transition={{ duration: 0.9, ease: [0.76, 0, 0.24, 1], delay: 0.08 }} />
      <motion.div className="loader-panel lp-cream" exit={{ y: '-100%' }} transition={{ duration: 0.9, ease: [0.76, 0, 0.24, 1] }}>
        <div className="loader-center">
          <motion.div
            className="loader-spark"
            initial={{ scale: 0, rotate: -90 }}
            animate={{ scale: 1, rotate: 0 }}
            transition={{ duration: 0.9, ease: [0.34, 1.56, 0.64, 1] }}
          >
            <SparkGlyph size={64} color="#FC8C04" />
          </motion.div>
          <motion.img
            src={img('logo.webp')}
            alt="One Spark Fitness"
            className="loader-logo"
            initial={{ opacity: 0, y: 20, filter: 'blur(12px)' }}
            animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
            transition={{ duration: 0.9, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
          />
          <div className="loader-bar">
            <span style={{ transform: `scaleX(${n / 100})` }} />
          </div>
          <p className="loader-count">Igniting · {n}%</p>
        </div>
      </motion.div>
    </motion.div>
  )
}

/* ───────── Cursor: a small spark that trails the pointer ───────── */
function Cursor() {
  const dot = useRef(null)
  const ring = useRef(null)
  useEffect(() => {
    if (window.matchMedia('(hover: none)').matches || reduced()) return
    document.documentElement.classList.add('has-cursor')
    let x = innerWidth / 2
    let y = innerHeight / 2
    let rx = x
    let ry = y
    let raf
    const move = (e) => {
      x = e.clientX
      y = e.clientY
      const hot = e.target.closest?.('a, button, [role="button"], input, textarea, select, .fm-item, .masonry-item')
      ring.current?.classList.toggle('is-hot', !!hot)
    }
    const loop = () => {
      rx += (x - rx) * 0.16
      ry += (y - ry) * 0.16
      if (dot.current) dot.current.style.transform = `translate3d(${x}px, ${y}px, 0)`
      if (ring.current) ring.current.style.transform = `translate3d(${rx}px, ${ry}px, 0)`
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
      <div ref={ring} className="cursor-ring" aria-hidden="true">
        <SparkGlyph size={18} color="#FC8C04" />
      </div>
      <div ref={dot} className="cursor-dot" aria-hidden="true" />
    </>
  )
}

function Progress() {
  const { scrollYProgress } = useScroll()
  const scaleX = useSpring(scrollYProgress, { stiffness: 140, damping: 30 })
  return <motion.div className="progress" style={{ scaleX }} aria-hidden="true" />
}

/* ───────── Navigation ───────── */
function Nav({ path }) {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const [hidden, setHidden] = useState(false)
  useEffect(() => {
    let last = 0
    const on = () => {
      const y = window.scrollY
      setScrolled(y > 30)
      setHidden(y > 400 && y > last + 4)
      if (y < last - 4) setHidden(false)
      last = y
    }
    on()
    window.addEventListener('scroll', on, { passive: true })
    return () => window.removeEventListener('scroll', on)
  }, [])
  useEffect(() => setOpen(false), [path])
  useEffect(() => {
    document.body.classList.toggle('menu-open', open)
    if (open) lenis?.stop()
    else lenis?.start()
    const k = (e) => e.key === 'Escape' && setOpen(false)
    window.addEventListener('keydown', k)
    return () => window.removeEventListener('keydown', k)
  }, [open])

  return (
    <>
      <a href="#main" className="skip" onClick={(e) => (e.preventDefault(), document.getElementById('main')?.focus())}>
        Skip to content
      </a>
      <header className={`nav ${scrolled ? 'is-scrolled' : ''} ${hidden && !open ? 'is-hidden' : ''} ${open ? 'is-open' : ''}`}>
        <div className="nav-bar">
          <Link to="/" className="nav-logo" aria-label="One Spark Fitness home">
            <img src={img('logo.webp')} alt="One Spark Fitness" />
          </Link>
          <nav className="nav-links" aria-label="Main">
            {nav.slice(1).map((n) => (
              <Link key={n.path} to={n.path} className={`nav-link ${path === n.path ? 'is-active' : ''}`} aria-current={path === n.path ? 'page' : undefined}>
                {path === n.path && <motion.span layoutId="nav-pill" className="nav-pill" transition={{ type: 'spring', stiffness: 380, damping: 32 }} />}
                <span className="nav-link-label">{n.label}</span>
              </Link>
            ))}
          </nav>
          <div className="nav-right">
            <a href={studio.firstClassFree} {...ext} className="nav-cta">
              <SparkGlyph size={14} />
              <span>First Class Free</span>
            </a>
            <button type="button" className="burger" aria-expanded={open} aria-controls="menu" aria-label={open ? 'Close menu' : 'Open menu'} onClick={() => setOpen((o) => !o)}>
              <span />
              <span />
            </button>
          </div>
        </div>
      </header>
      <AnimatePresence>
        {open && (
          <motion.div
            id="menu"
            className="menu"
            initial={{ clipPath: 'circle(0% at calc(100% - 48px) 44px)' }}
            animate={{ clipPath: 'circle(150% at calc(100% - 48px) 44px)' }}
            exit={{ clipPath: 'circle(0% at calc(100% - 48px) 44px)' }}
            transition={{ duration: 0.75, ease: [0.76, 0, 0.24, 1] }}
            data-lenis-prevent
          >
            <nav className="menu-links" aria-label="Menu">
              {nav.map((n, i) => (
                <motion.div key={n.path} initial={{ y: 60, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ delay: 0.25 + i * 0.06, duration: 0.7, ease: [0.22, 1, 0.36, 1] }}>
                  <Link to={n.path} className={`menu-link ${path === n.path ? 'is-active' : ''}`}>
                    <span className="ml-num">0{i + 1}</span>
                    <span className="ml-label">{n.label}</span>
                  </Link>
                </motion.div>
              ))}
            </nav>
            <motion.div className="menu-foot" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.7 }}>
              <a href={studio.firstClassFree} {...ext} className="btn btn-orange">
                <span className="btn-label">First Class Free</span>
                <span className="btn-icon"><ArrowUpRight /></span>
              </a>
              <p>
                {studio.address}, {studio.city}
                <br />
                <a href={studio.phoneHref}>{studio.phone}</a>
              </p>
              <div className="socials">
                <a href={studio.instagram} {...ext} aria-label="Instagram"><Instagram /></a>
                <a href={studio.facebook} {...ext} aria-label="Facebook"><Facebook /></a>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}

/* ───────── Footer ───────── */
function Footer() {
  return (
    <footer className="footer">
      <div className="footer-glow" aria-hidden="true" />
      <div className="wrap">
        <div className="footer-top">
          <div className="footer-brand">
            <img src={img('logo-light.webp')} alt="One Spark Fitness" className="footer-logo" />
            <p>High-energy, results-driven group classes for all fitness levels in Phoenixville, PA.</p>
            <div className="socials">
              <a href={studio.instagram} {...ext} aria-label="One Spark Fitness on Instagram"><Instagram /></a>
              <a href={studio.facebook} {...ext} aria-label="One Spark Fitness on Facebook"><Facebook /></a>
            </div>
          </div>
          <div className="footer-col">
            <h3>Explore</h3>
            <ul>
              {nav.map((n) => (
                <li key={n.path}><Link to={n.path}>{n.label}</Link></li>
              ))}
              <li><Link to="/privacy-policy">Privacy Policy</Link></li>
            </ul>
          </div>
          <div className="footer-col">
            <h3>Visit</h3>
            <ul className="footer-contact">
              <li><Icon name="pin" /><a href={studio.map} {...ext}>{studio.address}<br />{studio.city}</a></li>
              <li><Icon name="phone" /><a href={studio.phoneHref}>{studio.phone}</a></li>
              <li><Icon name="mail" /><a href={`mailto:${studio.email}`}>{studio.email}</a></li>
            </ul>
          </div>
          <div className="footer-col">
            <h3>Members</h3>
            <ul>
              <li><a href={studio.memberLogin} {...ext}>Member Login <ArrowUpRight /></a></li>
              <li><a href={studio.firstClassFree} {...ext}>First Class Free <ArrowUpRight /></a></li>
            </ul>
            <div className="footer-stores">
              <a href={studio.googlePlay} {...ext} aria-label="Get it on Google Play"><img src={img('google-play.webp')} alt="" /></a>
              <a href={studio.appStore} {...ext} aria-label="Download on the App Store"><img src={img('app-store.webp')} alt="" /></a>
            </div>
          </div>
        </div>
        <div className="footer-giant" aria-hidden="true">
          <span>Ignite</span>
          <SparkGlyph size={120} color="#FC8C04" className="fg-spark" />
          <span>Your Fire</span>
        </div>
        <div className="footer-bottom">
          <p>© {new Date().getFullYear()} By One Spark Fitness.</p>
          <p>
            <Link to="/privacy-policy">Privacy Policy</Link> · <a href={studio.memberLogin} {...ext}>Member Login</a>
          </p>
        </div>
      </div>
    </footer>
  )
}

/* ───────── Page transition curtain ───────── */
const EASE = [0.76, 0, 0.24, 1]
function Curtain({ cover }) {
  // Covering grows up from the bottom; revealing shrinks up toward the top
  const origin = cover ? 1 : 0
  return (
    <>
      <motion.div className="curtain c-orange" initial={{ scaleY: 0 }} animate={{ scaleY: cover ? 1 : 0 }} style={{ originY: origin }} transition={{ duration: 0.5, ease: EASE, delay: cover ? 0 : 0.08 }} aria-hidden="true" />
      <motion.div className="curtain c-teal" initial={{ scaleY: 0 }} animate={{ scaleY: cover ? 1 : 0 }} style={{ originY: origin }} transition={{ duration: 0.5, ease: EASE, delay: cover ? 0.08 : 0 }} aria-hidden="true" />
    </>
  )
}

export default function App() {
  const path = useRoute()
  const [shown, setShown] = useState(path)
  const [cover, setCover] = useState(false)
  const route = routes[shown] || routes['/']
  const Page = route.C
  const [ready, setReady] = useState(false)
  const done = useCallback(() => setReady(true), [])

  // Smooth scroll
  useEffect(() => {
    if (reduced()) return
    lenis = new Lenis({ duration: 1.15, smoothWheel: true })
    lenis.on('scroll', ScrollTrigger.update)
    const tick = (t) => lenis.raf(t * 1000)
    gsap.ticker.add(tick)
    gsap.ticker.lagSmoothing(0)
    const top = () => lenis.scrollTo(0, { duration: 1.2 })
    window.addEventListener('osf:top', top)
    return () => {
      gsap.ticker.remove(tick)
      window.removeEventListener('osf:top', top)
      lenis.destroy()
      lenis = null
    }
  }, [])

  useEffect(() => {
    if (!reduced()) return
    const top = () => window.scrollTo({ top: 0, behavior: 'auto' })
    window.addEventListener('osf:top', top)
    return () => window.removeEventListener('osf:top', top)
  }, [])

  // Route change: cover the screen, swap the page, jump to top, reveal
  useEffect(() => {
    if (path === shown) return
    const fast = reduced()
    setCover(!fast)
    const id = setTimeout(
      () => {
        ScrollTrigger.getAll().forEach((t) => t.kill())
        setShown(path)
        window.scrollTo(0, 0)
        lenis?.scrollTo(0, { immediate: true, force: true })
        requestAnimationFrame(() => setCover(false))
      },
      fast ? 0 : 620,
    )
    return () => clearTimeout(id)
  }, [path, shown])

  useEffect(() => {
    document.title = route.title
  }, [route.title])

  useEffect(() => {
    const id = setTimeout(() => ScrollTrigger.refresh(), 700)
    return () => clearTimeout(id)
  }, [shown, ready])

  // Hold scroll while preloading
  useEffect(() => {
    if (!ready) lenis?.stop()
    else lenis?.start()
  }, [ready])

  return (
    <ClickSpark color="#FC8C04">
      <AnimatePresence>{!ready && <Preloader key="loader" onDone={done} />}</AnimatePresence>
      <Cursor />
      <Progress />
      <Nav path={path} />
      <Curtain cover={cover} />
      <main key={shown} id="main" tabIndex={-1} className="page">
        <Page ready={ready} />
      </main>
      <Footer />
    </ClickSpark>
  )
}
