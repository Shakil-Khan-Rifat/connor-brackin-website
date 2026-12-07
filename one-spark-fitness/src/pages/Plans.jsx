import SplitText from '../bits/SplitText.jsx'
import { FadeContent, SpotlightCard } from '../bits/misc.jsx'
import { SparkGlyph } from '../bits/spark.jsx'
import { plansIntro, rates, studio } from '../data.js'
import { AppDownload, CtaBand, Eyebrow, Icon, PageHero, ext } from '../ui.jsx'
import { Memberships } from './Home.jsx'

function Rates() {
  return (
    <section className="rates">
      <div className="wrap">
        <div className="sec-head">
          <Eyebrow>From our class schedule</Eyebrow>
          <SplitText text="Rates at a glance" as="h2" className="h2" />
        </div>
        <div className="rates-grid">
          <FadeContent>
            <SpotlightCard className="rate-card">
              <h3><SparkGlyph size={18} color="#FC8C04" /> Drop-In Rates</h3>
              <ul className="rate-list">
                {rates.dropIn.map(([k, v]) => (
                  <li key={k}>
                    <span>{k}</span>
                    <i aria-hidden="true" />
                    <strong>{v}</strong>
                  </li>
                ))}
              </ul>
            </SpotlightCard>
          </FadeContent>
          <FadeContent delay={0.1}>
            <SpotlightCard className="rate-card">
              <h3><SparkGlyph size={18} color="#5FC0B6" /> Membership Plans</h3>
              <ul className="rate-bullets">
                {rates.memberships.map((m) => (
                  <li key={m}>{m}</li>
                ))}
              </ul>
            </SpotlightCard>
          </FadeContent>
          <FadeContent delay={0.2}>
            <SpotlightCard className="rate-card is-navy" color="rgba(252, 140, 4, 0.25)">
              <h3><SparkGlyph size={18} color="#FC8C04" /> Individual Training</h3>
              <p>{rates.individual}</p>
              <a href={studio.phoneHref} className="rate-call">
                <Icon name="phone" /> {studio.phone}
              </a>
            </SpotlightCard>
          </FadeContent>
        </div>
        <FadeContent className="rates-note">
          <p>
            Questions about which plan fits you best? <a href={`mailto:${studio.email}`}>Email us</a> or call{' '}
            <a href={studio.phoneHref}>{studio.phone}</a>. Ready now?{' '}
            <a href={studio.firstClassFree} {...ext}>Claim your first class free</a>.
          </p>
        </FadeContent>
      </div>
    </section>
  )
}

export default function Plans() {
  return (
    <>
      <PageHero eyebrow="Memberships" title={plansIntro.title} sub={`${plansIntro.text} ${plansIntro.text2}`} tone="orange" align="center" />
      <Memberships heading={false} />
      <Rates />
      <AppDownload compact />
      <CtaBand />
    </>
  )
}
