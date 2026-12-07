import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import SplitText from '../bits/SplitText.jsx'
import { FadeContent, ScrollReveal, SpotlightCard } from '../bits/misc.jsx'
import { TiltedCard } from '../bits/extra.jsx'
import { DecryptedText, SparkField, SparkGlyph } from '../bits/spark.jsx'
import { about, instructors, owners } from '../data.js'
import { Btn, CtaBand, Eyebrow, Facebook, Icon, Instagram, PageHero, ext, img } from '../ui.jsx'

const timeline = [
  { k: 'Chester County, PA', t: 'Rae and Jolie grew up in Chester County and graduated from Owen J Roberts High School.' },
  { k: '28 years', t: 'Rae worked as a nurse, most of it in the ICU, then built and managed an opioid addiction program.' },
  { k: '19 years', t: 'Jolie taught secondary mathematics before retiring from teaching in June 2022.' },
  { k: 'The One Spark', t: 'Twelve years ago, a day together at a Zumba training ignited the journey to their own studio.' },
  { k: 'Opening Day', t: 'One Spark Fitness opens its doors at 285 Schuylkill Rd in Phoenixville.' },
]

function Welcome() {
  return (
    <section className="ab-welcome">
      <div className="wrap abw-grid">
        <div>
          <Eyebrow>All sizes fit</Eyebrow>
          <ScrollReveal text={about.pullQuote} as="h2" className="abw-quote" />
        </div>
        <FadeContent className="abw-body">
          <p className="lead">{about.welcomeBody.replace(/\s{2,}/g, ' ')}</p>
          <Btn to="/book-a-class" variant="orange">Find Your Class</Btn>
        </FadeContent>
      </div>
    </section>
  )
}

function Sisters() {
  return (
    <section className="sisters">
      <div className="wrap sis-grid">
        <FadeContent className="sis-photo">
          <figure className="polaroid">
            <img src={img('childhood.webp')} alt="Rae and Jolie as young children" loading="lazy" />
            <figcaption>Where it all started</figcaption>
            <span className="tape" />
          </figure>
          <motion.div className="sis-spark" animate={{ rotate: 360 }} transition={{ repeat: Infinity, duration: 20, ease: 'linear' }} aria-hidden="true">
            <SparkGlyph size={80} color="#FC8C04" />
          </motion.div>
        </FadeContent>
        <div className="sis-copy">
          <Eyebrow>Our Story</Eyebrow>
          <SplitText text={about.sistersTitle} as="h2" className="h2" />
          {about.sisters.map((p, i) => (
            <FadeContent key={i} delay={0.1 + i * 0.1}>
              <p>{p.replace(/\s{2,}/g, ' ')}</p>
            </FadeContent>
          ))}
        </div>
      </div>
    </section>
  )
}

function Why() {
  return (
    <section className="why">
      <SparkField className="why-sparks" count={60} />
      <div className="wrap">
        <div className="why-head">
          <Eyebrow light>{about.whyTitle}</Eyebrow>
          <ScrollReveal text={about.why.replace(/\s{2,}/g, ' ')} as="p" className="why-text" />
        </div>
        <ol className="timeline">
          {timeline.map((t, i) => (
            <FadeContent as="li" key={t.k} delay={i * 0.08} className={i === 3 ? 'is-spark' : ''}>
              <span className="tl-dot">{i === 3 ? <SparkGlyph size={22} color="#FC8C04" /> : null}</span>
              <DecryptedText text={t.k} className="tl-k" />
              <p>{t.t}</p>
            </FadeContent>
          ))}
        </ol>
      </div>
    </section>
  )
}

function Owners() {
  return (
    <section className="owners">
      <div className="wrap">
        <div className="sec-head center">
          <Eyebrow>Meet the Owners</Eyebrow>
          <SplitText text="Rae & Jolie" as="h2" className="h2" />
        </div>
        {owners.map((o, i) => (
          <article className={`owner ${i % 2 ? 'is-flip' : ''}`} key={o.id}>
            <FadeContent className="owner-media">
              <TiltedCard src={img(o.img)} alt={o.name} caption={o.role} position={o.id === 'jolie' ? '50% 25%' : '50% 15%'} rotateAmplitude={7} />
              <span className="owner-bg" aria-hidden="true" />
            </FadeContent>
            <div className="owner-copy">
              <p className="owner-role">{o.role}</p>
              <SplitText text={o.name} as="h3" className="owner-name" />
              <FadeContent delay={0.1}>
                <p className="owner-lead">“{o.lead}”</p>
              </FadeContent>
              {o.bio.map((p, k) => (
                <FadeContent key={k} delay={0.15 + k * 0.05}>
                  <p>{p.replace(/\s{2,}/g, ' ')}</p>
                </FadeContent>
              ))}
              <FadeContent delay={0.3} className="certs">
                {o.certs.map((c) => (
                  <span key={c} className="cert"><SparkGlyph size={12} /> {c}</span>
                ))}
              </FadeContent>
              <div className="socials dark">
                <a href={o.instagram} {...ext} aria-label={`${o.name} on Instagram`}><Instagram /></a>
                <a href={o.facebook} {...ext} aria-label={`${o.name} on Facebook`}><Facebook /></a>
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  )
}

function Instructors() {
  const [open, setOpen] = useState(null)
  const person = instructors.find((p) => p.id === open)
  useEffect(() => {
    if (!open) return
    const k = (e) => e.key === 'Escape' && setOpen(null)
    window.addEventListener('keydown', k)
    return () => window.removeEventListener('keydown', k)
  }, [open])
  return (
    <section className="instructors">
      <div className="wrap">
        <div className="sec-head">
          <Eyebrow>Our Instructors</Eyebrow>
          <SplitText text="The crew that keeps the fire lit" as="h2" className="h2" />
        </div>
        <div className="ins-grid">
          {instructors.map((p, i) => (
            <FadeContent key={p.id} delay={i * 0.12}>
              <motion.button type="button" className="ins-card" onClick={() => setOpen(p.id)} whileHover={{ y: -8 }}>
                <span className="ins-img">
                  <img src={img(p.img)} alt="" loading="lazy" style={{ objectPosition: p.id === 'amanda' ? '50% 30%' : '50% 20%' }} />
                </span>
                <span className="ins-info">
                  <span className="ins-name">{p.name}</span>
                  <span className="ins-lead">{p.lead}</span>
                  <span className="ins-certs">{p.certs.join(' · ')}</span>
                  <span className="ins-more">Read bio <Icon name="play" /></span>
                </span>
              </motion.button>
            </FadeContent>
          ))}
        </div>
      </div>
      <AnimatePresence>
        {person && (
          <motion.div className="drawer-scrim" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setOpen(null)}>
            <motion.div
              className="drawer"
              role="dialog"
              aria-modal="true"
              aria-label={person.name}
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', stiffness: 260, damping: 32 }}
              onClick={(e) => e.stopPropagation()}
              data-lenis-prevent
            >
              <button type="button" className="drawer-close" onClick={() => setOpen(null)} aria-label="Close" autoFocus>
                ✕
              </button>
              <img src={img(person.img)} alt={person.name} className="drawer-img" style={{ objectPosition: '50% 20%' }} />
              <div className="drawer-body">
                <p className="owner-role">Instructor</p>
                <h3 className="owner-name">{person.name}</h3>
                <div className="certs">
                  {person.certs.map((c) => (
                    <span key={c} className="cert"><SparkGlyph size={12} /> {c}</span>
                  ))}
                </div>
                {person.bio.map((p, k) => (
                  <p key={k}>{p.replace(/\s{2,}/g, ' ')}</p>
                ))}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  )
}

function GroupClasses() {
  return (
    <section className="group-classes">
      <div className="wrap">
        <div className="gc-head">
          <Eyebrow>{about.groupTitle}</Eyebrow>
          <SplitText text={about.groupLead} as="h2" className="h2 gc-lead" splitBy="words" stagger={0.05} />
        </div>
        <div className="gc-grid">
          {about.groupModes.map((m, i) => (
            <FadeContent key={m.k} delay={i * 0.1}>
              <SpotlightCard className={`gc-card gc-${i}`}>
                <span className="gc-icon"><Icon name={['live', 'stream', 'play'][i]} /></span>
                <h3>{m.k}</h3>
                <p className="gc-t">{m.t}</p>
                <p>{m.d}</p>
              </SpotlightCard>
            </FadeContent>
          ))}
        </div>
        <FadeContent className="gc-body">
          <p className="lead">{about.groupBody}</p>
          <Btn to="/book-a-class" variant="orange">Book A Class</Btn>
        </FadeContent>
      </div>
    </section>
  )
}

export default function About() {
  return (
    <>
      <PageHero eyebrow="About One Spark" title={about.welcomeTitle} sub={about.welcomeSub} tone="teal" image={{ src: 'community.webp', alt: 'One Spark Fitness members together in the studio' }} />
      <Welcome />
      <Sisters />
      <Why />
      <Owners />
      <Instructors />
      <GroupClasses />
      <CtaBand />
    </>
  )
}
