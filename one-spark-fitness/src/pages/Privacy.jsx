import { FadeContent } from '../bits/misc.jsx'
import { SparkGlyph } from '../bits/spark.jsx'
import { privacy, studio } from '../data.js'
import { PageHero } from '../ui.jsx'

export default function Privacy() {
  return (
    <>
      <PageHero eyebrow="One Spark Fitness" title="Privacy Policy" tone="navy" align="center" />
      <section className="privacy">
        <div className="wrap privacy-inner">
          {privacy.map((b, i) => {
            if (b.h)
              return (
                <FadeContent as="h2" key={i} className="pv-h">
                  <SparkGlyph size={18} color="#FC8C04" /> {b.h}
                </FadeContent>
              )
            if (b.list)
              return (
                <FadeContent as="ul" key={i} className="pv-list">
                  {b.list.map((l) => (
                    <li key={l}>{l}</li>
                  ))}
                </FadeContent>
              )
            if (b.contact)
              return (
                <FadeContent as="p" key={i} className="pv-contact">
                  If you feel that we are not abiding by this privacy policy, you should contact us immediately via telephone at{' '}
                  <a href={studio.phoneHref}>610-321-3687</a> or email at <a href={`mailto:${studio.email}`}>{studio.email}</a>.
                </FadeContent>
              )
            return (
              <FadeContent as="p" key={i} className={b.strong ? 'pv-strong' : ''}>
                {b.p}
              </FadeContent>
            )
          })}
        </div>
      </section>
    </>
  )
}
