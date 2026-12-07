import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import SplitText from './bits/SplitText.jsx'
import BlurText from './bits/BlurText.jsx'
import { FadeContent, Magnet } from './bits/misc.jsx'
import { SparkField, SparkGlyph, StarBorder } from './bits/spark.jsx'
import { home, studio } from './data.js'

export const img = (name) => `${import.meta.env.BASE_URL}img/${name}`
export const ext = { target: '_blank', rel: 'noreferrer' }

/* ───────── Hash router ───────── */
export const getPath = () => {
  const h = window.location.hash.replace(/^#/, '') || '/'
  return h.split('?')[0] || '/'
}
export function useRoute() {
  const [path, setPath] = useState(getPath)
  useEffect(() => {
    const on = () => setPath(getPath())
    window.addEventListener('hashchange', on)
    return () => window.removeEventListener('hashchange', on)
  }, [])
  return path
}
export function Link({ to, children, className = '', onClick, ...rest }) {
  return (
    <a
      href={`#${to}`}
      className={className}
      onClick={(e) => {
        onClick?.(e)
        if (getPath() === to) {
          e.preventDefault()
          window.dispatchEvent(new CustomEvent('osf:top'))
        }
      }}
      {...rest}
    >
      {children}
    </a>
  )
}

/* ───────── Icons ───────── */
export const Arrow = ({ className = '' }) => (
  <svg className={`arrow ${className}`} viewBox="0 0 16 16" aria-hidden="true">
    <path d="M3 8h10M9 4l4 4-4 4" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
)
export const ArrowUpRight = () => (
  <svg className="arrow" viewBox="0 0 16 16" aria-hidden="true">
    <path d="M4.5 11.5 11.5 4.5M5.5 4.5h6v6" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
)
export const Instagram = () => (
  <svg viewBox="0 0 24 24" aria-hidden="true">
    <rect x="3" y="3" width="18" height="18" rx="5" fill="none" stroke="currentColor" strokeWidth="1.8" />
    <circle cx="12" cy="12" r="4.2" fill="none" stroke="currentColor" strokeWidth="1.8" />
    <circle cx="17.4" cy="6.6" r="1.2" fill="currentColor" />
  </svg>
)
export const Facebook = () => (
  <svg viewBox="0 0 24 24" aria-hidden="true">
    <path d="M13.5 21v-7.5h2.6l.4-3h-3V8.6c0-.9.3-1.5 1.6-1.5h1.6V4.4c-.3 0-1.2-.1-2.3-.1-2.3 0-3.9 1.4-3.9 4v2.2H8v3h2.5V21z" fill="currentColor" />
  </svg>
)
export const Check = () => (
  <svg viewBox="0 0 20 20" aria-hidden="true">
    <path d="M4.5 10.5l3.5 3.5 7.5-8" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
)
export function Icon({ name }) {
  const p = { fill: 'none', stroke: 'currentColor', strokeWidth: 1.8, strokeLinecap: 'round', strokeLinejoin: 'round' }
  const paths = {
    seed: <><path {...p} d="M12 21v-8" /><path {...p} d="M12 13c0-4 3-7 8-7 0 4-3 7-8 7z" /><path {...p} d="M12 15c0-3.3-2.5-6-6.5-6 0 3.3 2.5 6 6.5 6z" /></>,
    calendar: <><rect {...p} x="3.5" y="5" width="17" height="15" rx="2.5" /><path {...p} d="M3.5 10h17M8 3v4M16 3v4" /><path {...p} d="M8 14h2M14 14h2M8 17h2" /></>,
    chart: <><path {...p} d="M4 20V4" /><path {...p} d="M4 20h16" /><path {...p} d="M7 15l4-4 3 3 5-6" /><path {...p} d="M15 8h4v4" /></>,
    heart: <><path {...p} d="M12 20s-7.5-4.6-7.5-10.2A4.3 4.3 0 0 1 12 7.3a4.3 4.3 0 0 1 7.5 2.5C19.5 15.4 12 20 12 20z" /></>,
    bolt: <path {...p} d="M13 2 4.5 13.5H12L11 22l8.5-11.5H12z" />,
    leaf: <><path {...p} d="M5 19c0-8 5-14 15-14 0 10-6 15-14 15" /><path {...p} d="M5 19c3-4 6-6.5 10-8.5" /></>,
    hands: <><circle {...p} cx="8" cy="7" r="3" /><circle {...p} cx="16" cy="7" r="3" /><path {...p} d="M2.5 20c0-3.3 2.5-6 5.5-6s5.5 2.7 5.5 6" /><path {...p} d="M13 14.5c.9-.3 1.9-.5 3-.5 3 0 5.5 2.7 5.5 6" /></>,
    pin: <><path {...p} d="M12 21s-7-6.2-7-11.5a7 7 0 0 1 14 0C19 14.8 12 21 12 21z" /><circle {...p} cx="12" cy="9.5" r="2.5" /></>,
    phone: <path {...p} d="M5 4h3.5l1.7 4.3-2.2 1.4a11 11 0 0 0 6.3 6.3l1.4-2.2L20 15.5V19a1.5 1.5 0 0 1-1.6 1.5A16.5 16.5 0 0 1 3.5 5.6 1.5 1.5 0 0 1 5 4z" />,
    mail: <><rect {...p} x="3" y="5" width="18" height="14" rx="2.5" /><path {...p} d="m3.5 6.5 8.5 7 8.5-7" /></>,
    live: <><circle {...p} cx="12" cy="12" r="2.5" /><path {...p} d="M7.8 7.8a6 6 0 0 0 0 8.4M16.2 7.8a6 6 0 0 1 0 8.4M5 5a10 10 0 0 0 0 14M19 5a10 10 0 0 1 0 14" /></>,
    stream: <><rect {...p} x="3" y="4.5" width="18" height="12" rx="2" /><path {...p} d="M8 20h8M12 16.5V20" /><path {...p} d="m10.5 8 4 2.5-4 2.5z" /></>,
    play: <><circle {...p} cx="12" cy="12" r="9" /><path {...p} d="m10 8.5 5.5 3.5-5.5 3.5z" /></>,
  }
  return <svg className="icon" viewBox="0 0 24 24" aria-hidden="true">{paths[name]}</svg>
}

/* ───────── Shared blocks ───────── */
export function Eyebrow({ children, light = false }) {
  return (
    <p className={`eyebrow ${light ? 'is-light' : ''}`}>
      <SparkGlyph size={14} />
      <span>{children}</span>
    </p>
  )
}

export function Btn({ href, to, children, variant = 'orange', className = '', external, ...rest }) {
  const cls = `btn btn-${variant} ${className}`
  const inner = (
    <>
      <span className="btn-label">{children}</span>
      <span className="btn-icon">{external ? <ArrowUpRight /> : <Arrow />}</span>
    </>
  )
  if (to) return <Link to={to} className={cls} {...rest}>{inner}</Link>
  return <a href={href} className={cls} {...(external ? ext : {})} {...rest}>{inner}</a>
}

export function PageHero({ eyebrow, title, sub, tone = 'teal', image, children, align = 'left' }) {
  return (
    <header className={`page-hero tone-${tone} align-${align} ${image ? 'has-image' : ''}`}>
      <SparkField className="ph-sparks" count={45} />
      <div className="ph-blob ph-blob-a" aria-hidden="true" />
      <div className="ph-blob ph-blob-b" aria-hidden="true" />
      <div className="wrap ph-inner">
        <div className="ph-copy">
          {eyebrow && (
            <FadeContent delay={0.15}>
              <Eyebrow light>{eyebrow}</Eyebrow>
            </FadeContent>
          )}
          <SplitText text={title} as="h1" className="ph-title" scroll={false} delay={0.25} stagger={0.03} />
          {sub && <BlurText text={sub} className="ph-sub" delay={0.6} stagger={0.025} immediate />}
          {children && <FadeContent delay={0.9}>{children}</FadeContent>}
        </div>
        {image && (
          <motion.div
            className={`ph-media ${image?.cutout ? 'is-cutout' : ''}`}
            initial={{ opacity: 0, scale: 0.9, rotate: 3, clipPath: 'inset(12% 12% 12% 12% round 32px)' }}
            animate={{ opacity: 1, scale: 1, rotate: 0, clipPath: 'inset(0% 0% 0% 0% round 32px)' }}
            transition={{ duration: 1.3, delay: 0.35, ease: [0.22, 1, 0.36, 1] }}
          >
            <img src={img(image.src)} alt={image.alt} style={{ objectPosition: image.pos || 'center' }} />
          </motion.div>
        )}
      </div>
      <svg className="ph-wave" viewBox="0 0 1440 90" preserveAspectRatio="none" aria-hidden="true">
        <path d="M0 40 C 240 90 480 0 720 40 S 1200 80 1440 30 V90 H0Z" />
      </svg>
    </header>
  )
}

export function AppDownload({ compact = false }) {
  return (
    <section className={`app-dl ${compact ? 'is-compact' : ''}`} aria-labelledby="app-dl-title">
      <div className="wrap app-dl-inner">
        <FadeContent className="app-phone-wrap">
          <div className="app-phone">
            <div className="app-notch" />
            <div className="app-screen">
              <motion.img
                src={img('logo.webp')}
                alt="One Spark Fitness app"
                className="app-logo"
                animate={{ scale: [1, 1.04, 1] }}
                transition={{ repeat: Infinity, duration: 3.2, ease: 'easeInOut' }}
              />
              <span className="app-ripple" />
              <span className="app-ripple r2" />
            </div>
          </div>
          <SparkGlyph className="app-spark s1" size={46} color="#FC8C04" />
          <SparkGlyph className="app-spark s2" size={26} color="#5FC0B6" />
        </FadeContent>
        <div className="app-copy">
          <Eyebrow>One Spark Fitness App</Eyebrow>
          <SplitText id="app-dl-title" text={home.appTitle} as="h2" className="h2" />
          <FadeContent delay={0.15}>
            <p className="lead">{home.appText}</p>
          </FadeContent>
          <FadeContent delay={0.25} className="app-stores">
            <div className="store">
              <a href={studio.googlePlay} {...ext} className="store-badge" aria-label="Get it on Google Play">
                <img src={img('google-play.webp')} alt="" />
              </a>
              <img src={img('qr-android.webp')} alt="QR code for the Android app" className="qr" />
            </div>
            <div className="store">
              <a href={studio.appStore} {...ext} className="store-badge" aria-label="Download on the App Store">
                <img src={img('app-store.webp')} alt="" />
              </a>
              <img src={img('qr-iphone.webp')} alt="QR code for the iPhone app" className="qr" />
            </div>
          </FadeContent>
        </div>
      </div>
    </section>
  )
}

export function CtaBand({ title = 'Ready to Ignite Your Fire?', text = 'First time visiting? Enjoy your first class FREE.' }) {
  return (
    <section className="cta-band">
      <SparkField className="cta-sparks" count={55} />
      <div className="wrap cta-inner">
        <motion.div
          className="cta-spark"
          animate={{ rotate: 360 }}
          transition={{ repeat: Infinity, duration: 18, ease: 'linear' }}
          aria-hidden="true"
        >
          <SparkGlyph size={120} color="#FC8C04" />
        </motion.div>
        <SplitText text={title} as="h2" className="cta-title" />
        <FadeContent delay={0.2}>
          <p className="cta-text">{text}</p>
        </FadeContent>
        <FadeContent delay={0.3} className="cta-actions">
          <Magnet strength={5}>
            <StarBorder href={studio.firstClassFree} target="_blank" rel="noreferrer" className="sb-orange">
              First Class Free <ArrowUpRight />
            </StarBorder>
          </Magnet>
          <Btn to="/book-a-class" variant="ghost-light">See the Schedule</Btn>
        </FadeContent>
      </div>
    </section>
  )
}

export function Lightbox({ items, index, onClose, onNav }) {
  useEffect(() => {
    if (index == null) return
    const k = (e) => {
      if (e.key === 'Escape') onClose()
      if (e.key === 'ArrowRight') onNav(1)
      if (e.key === 'ArrowLeft') onNav(-1)
    }
    window.addEventListener('keydown', k)
    return () => window.removeEventListener('keydown', k)
  }, [index, onClose, onNav])
  return (
    <AnimatePresence>
      {index != null && (
        <motion.div
          className="lightbox"
          role="dialog"
          aria-modal="true"
          aria-label={items[index].alt}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          data-lenis-prevent
        >
          <motion.img
            key={index}
            src={items[index].src}
            alt={items[index].alt}
            initial={{ opacity: 0, scale: 0.92, filter: 'blur(10px)' }}
            animate={{ opacity: 1, scale: 1, filter: 'blur(0px)' }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
          />
          {items.length > 1 && (
            <>
              <button type="button" className="lb-nav lb-prev" onClick={(e) => (e.stopPropagation(), onNav(-1))} aria-label="Previous photo">
                <Arrow />
              </button>
              <button type="button" className="lb-nav lb-next" onClick={(e) => (e.stopPropagation(), onNav(1))} aria-label="Next photo">
                <Arrow />
              </button>
              <p className="lb-count">
                {index + 1} / {items.length}
              </p>
            </>
          )}
          <button type="button" className="lb-close" onClick={onClose} aria-label="Close">
            ✕
          </button>
        </motion.div>
      )}
    </AnimatePresence>
  )
}

/* Loads an external embed script once */
const loaded = {}
export function useScript(src) {
  const [ready, setReady] = useState(!!loaded[src]?.done)
  useEffect(() => {
    if (loaded[src]?.done) return setReady(true)
    if (!loaded[src]) {
      const s = document.createElement('script')
      s.src = src
      s.async = true
      loaded[src] = { el: s, done: false }
      s.onload = () => (loaded[src].done = true)
      document.body.appendChild(s)
    }
    const s = loaded[src].el
    const on = () => setReady(true)
    s.addEventListener('load', on)
    return () => s.removeEventListener('load', on)
  }, [src])
  return ready
}

/* Same-origin srcdoc frame that grows to fit its content (for the Mindbody schedule widget) */
export function AutoFrame({ html, title, minHeight = 700, className = '' }) {
  const ref = useRef(null)
  const [h, setH] = useState(minHeight)
  useEffect(() => {
    const f = ref.current
    let id
    const tick = () => {
      try {
        const d = f.contentDocument
        if (d?.body) setH(Math.max(minHeight, d.documentElement.scrollHeight))
      } catch {
        /* cross-origin: keep min height */
      }
    }
    id = setInterval(tick, 800)
    return () => clearInterval(id)
  }, [minHeight])
  return <iframe ref={ref} title={title} srcDoc={html} className={className} style={{ height: h }} loading="lazy" />
}
