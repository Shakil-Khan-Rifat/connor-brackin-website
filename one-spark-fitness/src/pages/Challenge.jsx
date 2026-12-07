import { useCallback, useState } from 'react'
import { motion } from 'motion/react'
import SplitText from '../bits/SplitText.jsx'
import BlurText from '../bits/BlurText.jsx'
import { CountUp, FadeContent, Magnet } from '../bits/misc.jsx'
import { RotatingText } from '../bits/extra.jsx'
import { Masonry, SparkField, SparkGlyph, StarBorder } from '../bits/spark.jsx'
import { challenge } from '../data.js'
import { Arrow, Btn, CtaBand, Eyebrow, Icon, Lightbox, Link, PageHero, img } from '../ui.jsx'

const sizes = [
  [640, 412], [627, 447], [640, 584], [636, 462], [640, 457], [636, 471], [640, 474], [632, 448], [640, 479], [631, 448],
  [637, 435], [634, 445], [630, 483], [640, 456], [596, 441], [634, 443], [640, 476], [621, 433], [637, 462], [640, 640],
]
const photos = sizes.map(([w, h], i) => ({
  src: img(`tf/tf-${String(i + 1).padStart(2, '0')}.webp`),
  alt: `One Spark client transformation, before and after (${i + 1} of ${sizes.length})`,
  w,
  h,
}))

function Stats() {
  return (
    <section className="ch-stats">
      <div className="wrap chs-grid">
        <FadeContent className="chs-item">
          <strong><CountUp to={30} suffix="+" /></strong>
          <span>groups have completed the program</span>
        </FadeContent>
        <FadeContent delay={0.1} className="chs-item is-orange">
          <strong><CountUp to={100} suffix="%" /></strong>
          <span>seeing improvement</span>
        </FadeContent>
        <FadeContent delay={0.2} className="chs-item">
          <strong className="chs-rot">
            <RotatingText texts={['6', '8', '12']} interval={1800} />
            <small>wk</small>
          </strong>
          <span>program lengths to choose from</span>
        </FadeContent>
      </div>
    </section>
  )
}

function Pillars() {
  return (
    <section className="pillars">
      <div className="wrap">
        <div className="sec-head center">
          <Eyebrow>The Method</Eyebrow>
          <SplitText text={challenge.pillarsLead} as="h2" className="h2" splitBy="words" stagger={0.06} />
        </div>
        <div className="pillar-stack">
          {challenge.pillars.map((p, i) => (
            <div className="pillar-slot" key={p.t} style={{ '--i': i }}>
              <motion.article
                className={`pillar tone-${i}`}
                initial={{ opacity: 0, y: 80, rotate: i % 2 ? 2 : -2 }}
                whileInView={{ opacity: 1, y: 0, rotate: 0 }}
                viewport={{ once: true, margin: '0px 0px -15% 0px' }}
                transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
              >
                <span className="pillar-n">{p.n}</span>
                <span className="pillar-icon"><Icon name={p.i} /></span>
                <h3>{p.t}</h3>
                <p>{challenge.body[i]}</p>
                <SparkGlyph className="pillar-spark" size={220} />
              </motion.article>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

function Ready() {
  return (
    <section className="ready">
      <SparkField className="ready-sparks" count={60} />
      <div className="wrap ready-grid">
        <div>
          <Eyebrow light>Step by step</Eyebrow>
          <SplitText text={challenge.ready} as="h2" className="ready-title" />
          <BlurText text={challenge.submit} className="ready-sub" />
        </div>
        <div className="ready-steps">
          {[
            { n: '1', t: 'Submit your information', d: 'Tell us a little about you and your goals.' },
            { n: '2', t: 'Free consultation', d: 'Someone from our team will reach out to schedule it.' },
            { n: '3', t: 'Go over all the details', d: challenge.pricing },
          ].map((s, i) => (
            <FadeContent key={s.n} delay={i * 0.12} className="rs">
              <span className="rs-n">{s.n}</span>
              <div>
                <h3>{s.t}</h3>
                <p>{s.d}</p>
              </div>
            </FadeContent>
          ))}
          <FadeContent delay={0.4} className="ready-cta">
            <p className="hurry">
              <span className="dot-live" /> {challenge.hurry}
            </p>
            <Magnet strength={5}>
              <StarBorder as={Link} to="/contact" className="sb-orange sb-lg">
                Contact Us <Arrow />
              </StarBorder>
            </Magnet>
          </FadeContent>
        </div>
      </div>
    </section>
  )
}

function Transformations() {
  const [index, setIndex] = useState(null)
  const nav = useCallback((d) => setIndex((i) => (i + d + photos.length) % photos.length), [])
  const close = useCallback(() => setIndex(null), [])
  return (
    <section className="transformations">
      <div className="wrap">
        <div className="sec-head split">
          <div>
            <Eyebrow>Real clients · Real results</Eyebrow>
            <SplitText text={challenge.galleryTitle} as="h2" className="h2" />
          </div>
          <p className="ba-legend">
            <span>Before</span>
            <SparkGlyph size={16} color="#FC8C04" />
            <span>After</span>
          </p>
        </div>
        <Masonry items={photos} columns={4} onOpen={setIndex} />
        <FadeContent className="tf-cta">
          <Btn to="/contact" variant="orange">Start Your Transformation</Btn>
        </FadeContent>
      </div>
      <Lightbox items={photos} index={index} onClose={close} onNav={nav} />
    </section>
  )
}

export default function Challenge() {
  return (
    <>
      <PageHero
        eyebrow="12 Week Challenge"
        title={challenge.title}
        sub={challenge.back}
        tone="navy"
        image={{ src: 'challenge.webp', alt: 'Rae and Jolie sitting on the studio floor', pos: '50% 40%' }}
      >
        <div className="ph-actions">
          <Btn to="/contact" variant="orange">Claim Your Spot</Btn>
          <a className="ph-link" href="#transformations-anchor" onClick={(e) => (e.preventDefault(), document.querySelector('.transformations')?.scrollIntoView({ behavior: 'smooth' }))}>
            See the transformations
          </a>
        </div>
      </PageHero>
      <Stats />
      <Pillars />
      <Ready />
      <Transformations />
      <CtaBand title="Your transformation starts with one spark" />
    </>
  )
}
