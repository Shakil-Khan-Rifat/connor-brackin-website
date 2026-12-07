import { useLayoutEffect, useRef } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { motion, useMotionValue, useScroll, useSpring, useTransform } from 'motion/react'
import SplitText from '../bits/SplitText.jsx'
import BlurText from '../bits/BlurText.jsx'
import { CircularText, CountUp, FadeContent, Magnet, ScrollReveal, ScrollVelocity, SpotlightCard } from '../bits/misc.jsx'
import { RotatingText, TiltedCard } from '../bits/extra.jsx'
import { CurvedLoop, SparkField, SparkGlyph, StarBorder, reduced } from '../bits/spark.jsx'
import { about, challenge, classes, home, marquee, owners, plans, studio } from '../data.js'
import { AppDownload, ArrowUpRight, Btn, Check, CtaBand, Eyebrow, Icon, Link, ext, img } from '../ui.jsx'

gsap.registerPlugin(ScrollTrigger)

function Hero({ ready }) {
  const mx = useMotionValue(0)
  const my = useMotionValue(0)
  const sx = useSpring(mx, { stiffness: 60, damping: 18 })
  const sy = useSpring(my, { stiffness: 60, damping: 18 })
  const px = useTransform(sx, (v) => v * 18)
  const py = useTransform(sy, (v) => v * 12)
  const bx = useTransform(sx, (v) => v * -26)
  const by = useTransform(sy, (v) => v * -16)
  const { scrollY } = useScroll()
  const fade = useTransform(scrollY, [0, 600], [1, 0.2])
  const lift = useTransform(scrollY, [0, 700], [0, -120])
  const onMove = (e) => {
    mx.set(e.clientX / window.innerWidth - 0.5)
    my.set(e.clientY / window.innerHeight - 0.5)
  }
  const go = ready ? 'show' : 'hide'
  const line = {
    hide: { y: '110%', rotate: 6 },
    show: (i) => ({ y: '0%', rotate: 0, transition: { duration: 1.1, delay: 0.15 + i * 0.12, ease: [0.22, 1, 0.36, 1] } }),
  }
  return (
    <section className="hero" onMouseMove={onMove} aria-labelledby="hero-title">
      <SparkField className="hero-sparks" count={70} />
      <div className="hero-grid wrap">
        <motion.div className="hero-copy" style={{ opacity: fade, y: lift }}>
          <motion.p className="hero-kicker" initial={{ opacity: 0, x: -20 }} animate={ready ? { opacity: 1, x: 0 } : {}} transition={{ delay: 0.1, duration: 0.8 }}>
            <span className="dot-live" /> Group fitness · Phoenixville, PA
          </motion.p>
          <h1 id="hero-title" className="hero-title" aria-label="Ignite Your Fire">
            {home.heroTitle.map((w, i) => (
              <span className="ht-mask" key={w} aria-hidden="true">
                <motion.span className={`ht-line ht-${i}`} custom={i} variants={line} initial="hide" animate={go}>
                  {w}
                  {i === 2 && (
                    <motion.span className="ht-spark" initial={{ scale: 0, rotate: -180 }} animate={ready ? { scale: 1, rotate: 0 } : {}} transition={{ delay: 0.9, duration: 1, ease: [0.34, 1.56, 0.64, 1] }}>
                      <SparkGlyph size={64} color="#FC8C04" />
                    </motion.span>
                  )}
                </motion.span>
              </span>
            ))}
          </h1>
          {ready && <BlurText text={home.heroSub} className="hero-sub" delay={0.6} stagger={0.03} immediate />}
          <motion.div className="hero-actions" initial={{ opacity: 0, y: 24 }} animate={ready ? { opacity: 1, y: 0 } : {}} transition={{ delay: 1, duration: 0.9, ease: [0.22, 1, 0.36, 1] }}>
            <Magnet strength={5}>
              <StarBorder href={studio.firstClassFree} target="_blank" rel="noreferrer" className="sb-orange sb-lg">
                First Class Free <ArrowUpRight />
              </StarBorder>
            </Magnet>
            <Btn to="/book-a-class" variant="ghost">Explore Classes</Btn>
          </motion.div>
          <motion.ul className="hero-trust" initial={{ opacity: 0 }} animate={ready ? { opacity: 1 } : {}} transition={{ delay: 1.3, duration: 1 }}>
            <li><Check /> Suitable for beginners</li>
            <li><Check /> Live, streamed & on demand</li>
          </motion.ul>
        </motion.div>

        <div className="hero-visual">
          <motion.div className="hv-panel" style={{ x: bx, y: by }} initial={{ clipPath: 'inset(100% 0 0 0 round 40px)' }} animate={ready ? { clipPath: 'inset(0% 0 0 0 round 40px)' } : {}} transition={{ duration: 1.2, delay: 0.1, ease: [0.76, 0, 0.24, 1] }}>
            <span className="hv-teal" />
            <span className="hv-orange" />
            <span className="hv-stripes" />
          </motion.div>
          <motion.img
            src={img('sisters.webp')}
            alt="Rae and Jolie, the sisters who own One Spark Fitness"
            className="hv-sisters"
            style={{ x: px, y: py }}
            initial={{ opacity: 0, y: 80, scale: 0.94 }}
            animate={ready ? { opacity: 1, y: 0, scale: 1 } : {}}
            transition={{ duration: 1.3, delay: 0.45, ease: [0.22, 1, 0.36, 1] }}
          />
          <motion.div className="hv-badge" initial={{ scale: 0, rotate: -40 }} animate={ready ? { scale: 1, rotate: 0 } : {}} transition={{ delay: 1.1, duration: 1, ease: [0.34, 1.56, 0.64, 1] }}>
            <a href={studio.firstClassFree} {...ext} aria-label="Claim your first class free">
              <CircularText text="FIRST CLASS FREE ✦ ONE SPARK FITNESS ✦ " duration={18}>
                <SparkGlyph size={38} color="#FC8C04" />
              </CircularText>
            </a>
          </motion.div>
          {['Zumba', 'Barre', 'HIIT', 'Pilates'].map((c, i) => (
            <motion.span
              key={c}
              className={`hv-chip chip-${i}`}
              initial={{ opacity: 0, scale: 0.6 }}
              animate={ready ? { opacity: 1, scale: 1, y: [0, -10, 0] } : {}}
              transition={{ opacity: { delay: 1.2 + i * 0.12 }, scale: { delay: 1.2 + i * 0.12, type: 'spring' }, y: { repeat: Infinity, duration: 3 + i * 0.6, ease: 'easeInOut', delay: i * 0.4 } }}
            >
              {c}
            </motion.span>
          ))}
        </div>
      </div>
      <a href="#philosophy" className="scroll-cue" onClick={(e) => (e.preventDefault(), document.getElementById('philosophy')?.scrollIntoView({ behavior: 'smooth' }))}>
        <span>Scroll</span>
        <i />
      </a>
    </section>
  )
}

function Marquee() {
  return (
    <section className="marquee-band" aria-label="Classes at One Spark Fitness">
      <ScrollVelocity items={marquee} baseVelocity={55} className="mv-a" separator="✦" />
      <ScrollVelocity items={[...marquee].reverse()} baseVelocity={-40} className="mv-b" separator="✦" />
    </section>
  )
}

function Philosophy() {
  return (
    <section className="philosophy" id="philosophy">
      <div className="wrap phil-grid">
        <div className="phil-copy">
          <Eyebrow>{home.philosophyLabel}</Eyebrow>
          <ScrollReveal text={home.philosophy} as="p" className="phil-text" />
          <FadeContent className="phil-stats">
            <div className="stat">
              <strong><CountUp to={30} suffix="+" /></strong>
              <span>groups have completed our challenge program</span>
            </div>
            <div className="stat">
              <strong><CountUp to={100} suffix="%" /></strong>
              <span>seeing improvement</span>
            </div>
            <div className="stat">
              <strong>1<sup>st</sup></strong>
              <span>class is on us. It's free</span>
            </div>
          </FadeContent>
        </div>
        <div className="phil-media">
          <FadeContent className="pm-main">
            <TiltedCard src={img('philosophy.webp')} alt="A One Spark Fitness class posing together after a workout" caption="The OSF family" rotateAmplitude={8} />
          </FadeContent>
          <FadeContent delay={0.2} className="pm-float">
            <TiltedCard src={img('sparkle.webp')} alt="Letter board at the studio reading: Welcome, get ready to sparkle" caption="Get ready to sparkle" rotateAmplitude={12} />
          </FadeContent>
          <motion.div className="pm-spark" animate={{ rotate: 360 }} transition={{ repeat: Infinity, duration: 22, ease: 'linear' }} aria-hidden="true">
            <SparkGlyph size={90} color="#5FC0B6" />
          </motion.div>
        </div>
      </div>
    </section>
  )
}

function Embrace() {
  return (
    <section className="embrace">
      <SparkField className="embrace-sparks" count={40} />
      <div className="wrap">
        <div className="embrace-head">
          <Eyebrow light>{home.embraceLabel}</Eyebrow>
          <h2 className="h2 on-dark">
            <SplitText text="Embrace the" as="span" className="inline-split" />{' '}
            <span className="rt-wrap">
              <RotatingText texts={['Spark', 'Energy', 'Community', 'Results']} className="rt-orange" />
            </span>
          </h2>
        </div>
        <div className="embrace-grid">
          {home.embrace.map((f, i) => (
            <FadeContent key={f.title} delay={i * 0.1}>
              <SpotlightCard className="embrace-card" color={i % 2 ? 'rgba(252, 140, 4, 0.25)' : 'rgba(95, 192, 182, 0.28)'}>
                <span className="ec-num">0{i + 1}</span>
                <span className={`ec-icon ${i % 2 ? 'is-orange' : ''}`}>
                  <Icon name={f.icon} />
                </span>
                <h3>{f.title}</h3>
              </SpotlightCard>
            </FadeContent>
          ))}
        </div>
      </div>
    </section>
  )
}

function ClassScroller() {
  const section = useRef(null)
  const track = useRef(null)
  const picks = classes.filter((c) => ['Zumba', 'Barre', 'Ignite', 'Inferno', 'TNT', 'STRONG', 'Erupt', 'Fan the Flames'].includes(c.name))
  useLayoutEffect(() => {
    if (reduced() || window.innerWidth < 900) return
    const ctx = gsap.context(() => {
      const dist = () => track.current.scrollWidth - window.innerWidth + 80
      gsap.to(track.current, {
        x: () => -dist(),
        ease: 'none',
        scrollTrigger: { trigger: section.current, start: 'top top', end: () => `+=${dist()}`, scrub: 0.8, pin: true, invalidateOnRefresh: true, anticipatePin: 1 },
      })
    }, section)
    return () => ctx.revert()
  }, [])
  return (
    <section className="class-scroller" ref={section} aria-labelledby="cs-title">
      <div className="cs-head wrap">
        <div>
          <Eyebrow>Explore Classes</Eyebrow>
          <SplitText id="cs-title" text="Find the class that lights you up" as="h2" className="h2" />
        </div>
        <Btn to="/book-a-class" variant="teal">See All Classes</Btn>
      </div>
      <div className="cs-viewport">
        <div className="cs-track" ref={track}>
          {picks.map((c, i) => (
            <article className={`cs-card tone-${i % 4}`} key={c.name}>
              <div className="csc-top">
                <span className="csc-num">{String(i + 1).padStart(2, '0')}</span>
                <span className="csc-tag">{c.tag}</span>
              </div>
              <SparkGlyph className="csc-spark" size={160} />
              <div className="csc-body">
                <h3>{c.name}</h3>
                <p className="csc-sub">{c.sub}</p>
                <p className="csc-d">{c.d}</p>
              </div>
            </article>
          ))}
          <Link to="/book-a-class" className="cs-card cs-end">
            <span>View the full schedule</span>
            <span className="cse-arrow"><ArrowUpRight /></span>
          </Link>
        </div>
      </div>
    </section>
  )
}

function TakeALook() {
  const ref = useRef(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] })
  const inset = useTransform(scrollYProgress, [0, 0.45], [14, 0])
  const radius = useTransform(scrollYProgress, [0, 0.45], [48, 0])
  const clip = useTransform([inset, radius], ([i, r]) => `inset(${i}% ${i}% ${i}% ${i}% round ${r}px)`)
  const scale = useTransform(scrollYProgress, [0, 1], [1.25, 1])
  const tx = useTransform(scrollYProgress, [0, 1], ['10%', '-18%'])
  return (
    <section className="take-look" ref={ref} aria-labelledby="tl-title">
      <motion.div className="tl-media" style={{ clipPath: clip }}>
        <motion.img src={img('take-a-look.webp')} alt="Rae leading a strength class at One Spark Fitness" style={{ scale }} />
        <div className="tl-shade" />
      </motion.div>
      <div className="tl-content">
        <motion.h2 id="tl-title" className="tl-title" style={{ x: tx }}>
          Take A Look <SparkGlyph size={90} color="#FC8C04" /> Take A Look
        </motion.h2>
        <FadeContent className="tl-actions">
          <a href={studio.memberLogin} {...ext} className="tl-play" aria-label="Play video: Trim & Tone with Rae (on demand library)">
            <span className="tl-play-ring" />
            <Icon name="play" />
          </a>
          <div>
            <p className="tl-label">Play Video</p>
            <p className="tl-sub">Trim &amp; Tone w/ Rae and the full Video On Demand library</p>
            <a href={studio.memberLogin} {...ext} className="tl-all">All Videos <ArrowUpRight /></a>
          </div>
        </FadeContent>
      </div>
    </section>
  )
}

export function Memberships({ heading = true }) {
  return (
    <section className="memberships" aria-labelledby={heading ? 'mem-title' : undefined}>
      <div className="wrap">
        {heading && (
          <div className="mem-head">
            <Eyebrow>Membership Options</Eyebrow>
            <SplitText id="mem-title" text="Pick your path to the spark" as="h2" className="h2" />
          </div>
        )}
        <div className="mem-grid">
          {plans.map((p, i) => (
            <FadeContent key={p.name.join()} delay={i * 0.12}>
              <article className={`plan glare-hover ${p.featured ? 'is-featured' : ''}`}>
                {p.featured && <span className="plan-flag"><SparkGlyph size={12} /> Most complete</span>}
                <h3 className="plan-name">
                  {p.name[0]}
                  <br />
                  <span>{p.name[1]}</span>
                </h3>
                <ul className="plan-perks">
                  {p.perks.map((k) => (
                    <li key={k}><Check /> {k}</li>
                  ))}
                </ul>
                <div className="plan-price">
                  {p.price ? (
                    <>
                      <strong>{p.price}</strong>
                      <span>{p.unit}</span>
                    </>
                  ) : (
                    <span className="plan-varies">{p.unit}</span>
                  )}
                </div>
                <p className="plan-note">{p.note}</p>
                <a href={p.href} {...ext} className={`btn ${p.featured ? 'btn-orange' : 'btn-dark'} plan-btn`}>
                  <span className="btn-label">Purchase Now</span>
                  <span className="btn-icon"><ArrowUpRight /></span>
                </a>
              </article>
            </FadeContent>
          ))}
        </div>
        {heading && (
          <FadeContent className="mem-more">
            <Btn to="/plans-pricing" variant="teal">See Plans &amp; Pricing</Btn>
          </FadeContent>
        )}
      </div>
    </section>
  )
}

function ChallengeTeaser() {
  return (
    <section className="ch-teaser">
      <div className="wrap cht-grid">
        <FadeContent className="cht-media">
          <img src={img('challenge.webp')} alt="Rae and Jolie sitting on the studio floor" loading="lazy" />
          <div className="cht-sticker">
            <strong><CountUp to={30} suffix="+" /></strong>
            <span>groups completed</span>
          </div>
        </FadeContent>
        <div className="cht-copy">
          <Eyebrow>12 Week Challenge</Eyebrow>
          <SplitText text={challenge.title} as="h2" className="h2" />
          <FadeContent delay={0.1}>
            <p className="lead">{challenge.back} {challenge.groups}</p>
          </FadeContent>
          <FadeContent delay={0.2} className="cht-pillars">
            {challenge.pillars.map((p) => (
              <span key={p.t} className="pill-chip"><Icon name={p.i} /> {p.t}</span>
            ))}
          </FadeContent>
          <FadeContent delay={0.3}>
            <Btn to="/challenge" variant="orange">Take the Challenge</Btn>
          </FadeContent>
        </div>
      </div>
    </section>
  )
}

function OwnersTeaser() {
  return (
    <section className="owners-teaser">
      <div className="wrap ot-grid">
        <div className="ot-copy">
          <Eyebrow>Meet the Owners</Eyebrow>
          <SplitText text={about.sistersTitle} as="h2" className="h2" />
          <FadeContent delay={0.1}>
            <p className="lead">{about.why}</p>
          </FadeContent>
          <FadeContent delay={0.2}>
            <Btn to="/about" variant="dark">Our Story</Btn>
          </FadeContent>
        </div>
        <div className="ot-cards">
          {owners.map((o, i) => (
            <FadeContent key={o.id} delay={i * 0.15} className={`ot-card ot-${i}`}>
              <TiltedCard src={img(o.img)} alt={o.name} caption={o.name} position={o.id === 'jolie' ? '50% 30%' : '50% 20%'} />
              <p className="ot-name">{o.name}</p>
            </FadeContent>
          ))}
        </div>
      </div>
    </section>
  )
}

export default function Home({ ready }) {
  return (
    <>
      <Hero ready={ready} />
      <Marquee />
      <Philosophy />
      <Embrace />
      <ClassScroller />
      <TakeALook />
      <Memberships />
      <ChallengeTeaser />
      <OwnersTeaser />
      <CurvedLoop text=" Ignite Your Fire ✦ One Spark Fitness ✦" className="home-loop" />
      <AppDownload />
      <CtaBand />
    </>
  )
}
