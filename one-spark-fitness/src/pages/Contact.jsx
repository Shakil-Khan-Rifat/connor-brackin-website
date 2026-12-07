import { useMemo, useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import SplitText from '../bits/SplitText.jsx'
import { FadeContent, SpotlightCard } from '../bits/misc.jsx'
import { SparkGlyph } from '../bits/spark.jsx'
import { contact, faqs, studio } from '../data.js'
import { AppDownload, ArrowUpRight, Eyebrow, Facebook, Icon, Instagram, Link, PageHero, ext, img, useScript } from '../ui.jsx'

function FormBlock() {
  useScript('https://link.msgsndr.com/js/form_embed.js')
  return (
    <section className="contact-main">
      <div className="wrap cm-grid">
        <div className="cm-info">
          <Eyebrow>{contact.getInTouch}</Eyebrow>
          <SplitText text="We'd love to hear from you" as="h2" className="h2" />
          <FadeContent delay={0.1}>
            <p className="lead">{contact.getInTouchText}</p>
          </FadeContent>
          <FadeContent delay={0.2} className="cm-cards">
            <SpotlightCard className="cm-card">
              <span className="cm-icon"><Icon name="pin" /></span>
              <div>
                <h3>Visit</h3>
                <a href={studio.map} {...ext}>{studio.address}<br />{studio.city}</a>
              </div>
            </SpotlightCard>
            <SpotlightCard className="cm-card" color="rgba(252, 140, 4, 0.2)">
              <span className="cm-icon is-orange"><Icon name="phone" /></span>
              <div>
                <h3>Call</h3>
                <a href={studio.phoneHref}>{studio.phone}</a>
              </div>
            </SpotlightCard>
            <SpotlightCard className="cm-card">
              <span className="cm-icon"><Icon name="mail" /></span>
              <div>
                <h3>Email</h3>
                <a href={`mailto:${studio.email}`}>{studio.email}</a>
              </div>
            </SpotlightCard>
          </FadeContent>
          <div className="socials dark">
            <a href={studio.instagram} {...ext} aria-label="Instagram"><Instagram /></a>
            <a href={studio.facebook} {...ext} aria-label="Facebook"><Facebook /></a>
          </div>
        </div>
        <FadeContent delay={0.15} className="cm-form">
          <div className="cm-form-head">
            <SparkGlyph size={22} color="#FC8C04" />
            <p>Fill out the form and we will be in touch soon.</p>
          </div>
          <iframe
            src={`https://api.leadconnectorhq.com/widget/form/${studio.leadFormId}`}
            id={`inline-${studio.leadFormId}`}
            data-layout="{'id':'INLINE'}"
            data-trigger-type="alwaysShow"
            data-trigger-value=""
            data-activation-type="alwaysActivated"
            data-activation-value=""
            data-deactivation-type="neverDeactivate"
            data-deactivation-value=""
            data-form-name="A2P Form"
            data-height="747"
            data-layout-iframe-id={`inline-${studio.leadFormId}`}
            data-form-id={studio.leadFormId}
            title="Contact One Spark Fitness"
            className="lead-form"
          />
        </FadeContent>
      </div>
    </section>
  )
}

function MapBlock() {
  return (
    <section className="map-block">
      <div className="wrap mb-grid">
        <FadeContent className="mb-photo">
          <img src={img('storefront.webp')} alt="One Spark Fitness storefront on Schuylkill Road" loading="lazy" />
          <span className="mb-tag"><SparkGlyph size={14} /> You’ve found us</span>
        </FadeContent>
        <FadeContent delay={0.1} className="mb-map">
          <iframe title="Map to One Spark Fitness, 285 Schuylkill Rd, Phoenixville, PA" src={studio.mapEmbed} loading="lazy" referrerPolicy="no-referrer-when-downgrade" />
          <a className="mb-dir" href={studio.map} {...ext}>Get Directions <ArrowUpRight /></a>
        </FadeContent>
      </div>
    </section>
  )
}

function Faq() {
  const [q, setQ] = useState('')
  const [open, setOpen] = useState(0)
  const list = useMemo(() => {
    const s = q.trim().toLowerCase()
    return faqs.map((f, i) => ({ ...f, i })).filter((f) => !s || (f.q + f.a).toLowerCase().includes(s))
  }, [q])
  return (
    <section className="faq">
      <div className="wrap faq-grid">
        <div className="faq-side">
          <Eyebrow>{contact.faqTitle}</Eyebrow>
          <SplitText text="Frequently asked questions" as="h2" className="h2" />
          <FadeContent delay={0.1}>
            <p>{contact.faqText}</p>
          </FadeContent>
          <label className="faq-search">
            <span className="sr-only">Search the FAQ</span>
            <svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="11" cy="11" r="6.5" fill="none" stroke="currentColor" strokeWidth="2" /><path d="m16 16 4.5 4.5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" /></svg>
            <input type="search" placeholder="Looking for something?" value={q} onChange={(e) => setQ(e.target.value)} />
          </label>
        </div>
        <div className="faq-list">
          {list.length === 0 && <p className="faq-empty">No matches. Try another word, or <a href={`mailto:${studio.email}`}>email us</a>.</p>}
          {list.map((f) => {
            const on = open === f.i
            return (
              <div className={`faq-item ${on ? 'is-open' : ''}`} key={f.i}>
                <button type="button" className="faq-q" aria-expanded={on} onClick={() => setOpen(on ? null : f.i)}>
                  <span>{f.q}</span>
                  <span className="faq-plus" aria-hidden="true" />
                </button>
                <AnimatePresence initial={false}>
                  {on && (
                    <motion.div className="faq-a" initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}>
                      <div className="faq-a-inner">
                        <p>{f.a.replace(/\s{2,}/g, ' ')}</p>
                        {f.img && <img src={img(f.img)} alt="The One Spark Fitness storefront" loading="lazy" className="faq-img" />}
                        {f.app && (
                          <div className="faq-stores">
                            <a href={studio.googlePlay} {...ext} aria-label="Get it on Google Play"><img src={img('google-play.webp')} alt="" /></a>
                            <a href={studio.appStore} {...ext} aria-label="Download on the App Store"><img src={img('app-store.webp')} alt="" /></a>
                          </div>
                        )}
                        {f.schedule && (
                          <Link to="/book-a-class" className="btn btn-teal">
                            <span className="btn-label">Open the Schedule</span>
                            <span className="btn-icon"><ArrowUpRight /></span>
                          </Link>
                        )}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}

export default function Contact() {
  return (
    <>
      <PageHero eyebrow="Contact" title={contact.title} sub={contact.sub} tone="orange" image={{ src: 'sisters.webp', alt: 'Rae and Jolie, owners of One Spark Fitness', cutout: true }} />
      <FormBlock />
      <MapBlock />
      <Faq />
      <AppDownload compact />
    </>
  )
}
