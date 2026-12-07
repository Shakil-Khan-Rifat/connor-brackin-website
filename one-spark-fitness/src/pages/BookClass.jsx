import { useCallback, useMemo, useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import SplitText from '../bits/SplitText.jsx'
import { CircularText, FadeContent, Magnet } from '../bits/misc.jsx'
import { FlowingMenu, SparkGlyph, StarBorder } from '../bits/spark.jsx'
import { bookClass, classes, studio, week } from '../data.js'
import { AppDownload, ArrowUpRight, AutoFrame, Eyebrow, Lightbox, PageHero, ext, img } from '../ui.jsx'

const widgetHtml = `<!doctype html><html><head><meta name="viewport" content="width=device-width,initial-scale=1">
<style>html,body{margin:0;padding:0;font-family:Barlow,system-ui,sans-serif;background:transparent}</style></head><body>
<script src="https://widgets.mindbodyonline.com/javascripts/healcode.js" type="text/javascript"></script>
<healcode-widget data-type="schedules" data-widget-partner="object" data-widget-id="${studio.mindbodyWidgetId}" data-widget-version="1"></healcode-widget>
</body></html>`

function FirstFree() {
  return (
    <section className="first-free">
      <div className="wrap ff-inner">
        <a href={studio.firstClassFree} {...ext} className="ff-badge" aria-label="Claim your first class free">
          <CircularText text="FIRST CLASS FREE ✦ FIRST CLASS FREE ✦ " duration={14}>
            <SparkGlyph size={34} color="#fff" />
          </CircularText>
        </a>
        <div className="ff-copy">
          <p className="ff-q">{bookClass.firstTime}</p>
          <SplitText text={bookClass.free} as="h2" className="ff-title" />
        </div>
        <Magnet strength={5}>
          <StarBorder href={studio.firstClassFree} target="_blank" rel="noreferrer" className="sb-white sb-lg" color="#fff">
            Claim It <ArrowUpRight />
          </StarBorder>
        </Magnet>
      </div>
    </section>
  )
}

function LiveSchedule() {
  return (
    <section className="live-schedule" id="schedule">
      <div className="wrap">
        <div className="sec-head split">
          <div>
            <Eyebrow>Live Schedule</Eyebrow>
            <SplitText text="Book your spot" as="h2" className="h2" />
          </div>
          <p className="ls-note">
            Reserve right here, in the <a href={studio.appStore} {...ext}>One Spark app</a>, with your MindBody account, or arrive 20 min before class and we’ll get you signed up.
          </p>
        </div>
        <FadeContent className="ls-frame">
          <div className="ls-chrome" aria-hidden="true">
            <i /><i /><i />
            <span>One Spark Fitness · Class Schedule</span>
          </div>
          <AutoFrame html={widgetHtml} title="One Spark Fitness class schedule (MindBody)" minHeight={760} className="ls-iframe" />
        </FadeContent>
      </div>
    </section>
  )
}

const days = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun']
function Week({ onSheet }) {
  const today = (new Date().getDay() + 6) % 7
  const [d, setD] = useState(today)
  return (
    <section className="week">
      <div className="wrap">
        <div className="sec-head split">
          <div>
            <Eyebrow>Weekly Lineup</Eyebrow>
            <SplitText text="A week at One Spark" as="h2" className="h2" />
          </div>
          <div className="week-sheets">
            <button type="button" onClick={() => onSheet(0)}>View printable schedule</button>
            <button type="button" onClick={() => onSheet(1)}>Class descriptions sheet</button>
          </div>
        </div>
        <div className="day-tabs" role="tablist" aria-label="Day of the week">
          {days.map((x, i) => (
            <button key={x} role="tab" aria-selected={d === i} className={`day-tab ${d === i ? 'is-on' : ''}`} onClick={() => setD(i)}>
              {d === i && <motion.span layoutId="day-pill" className="day-pill" transition={{ type: 'spring', stiffness: 400, damping: 32 }} />}
              <span className="dt-label">{x}</span>
              {i === today && <span className="dt-today">Today</span>}
            </button>
          ))}
        </div>
        <div className="day-panel" role="tabpanel" aria-label={week[d].day}>
          <AnimatePresence mode="wait">
            <motion.ul key={d} className="day-list" initial="h" animate="s" exit="x" variants={{ s: { transition: { staggerChildren: 0.06 } } }}>
              {week[d].items.map((it) => (
                <motion.li
                  key={it.t + it.c}
                  className="slot"
                  variants={{ h: { opacity: 0, x: 40 }, s: { opacity: 1, x: 0, transition: { duration: 0.5, ease: [0.22, 1, 0.36, 1] } }, x: { opacity: 0, x: -30, transition: { duration: 0.2 } } }}
                >
                  <span className="slot-time">{it.t}</span>
                  <span className="slot-class">
                    {it.c}
                    {it.note && <small>{it.note}</small>}
                  </span>
                  <span className="slot-who">{it.who ? `with ${it.who}` : ''}</span>
                </motion.li>
              ))}
            </motion.ul>
          </AnimatePresence>
        </div>
        <p className="week-foot">From the studio’s printed schedule. The live schedule above always has the latest times.</p>
      </div>
    </section>
  )
}

const tags = ['All', 'Strength', 'Cardio', 'Dance', 'Core', 'Mind & Body']
function ClassList() {
  const [tag, setTag] = useState('All')
  const [open, setOpen] = useState(null)
  const list = useMemo(() => (tag === 'All' ? classes : classes.filter((c) => c.tag === tag)), [tag])
  const cls = open != null ? list[open] : null
  return (
    <section className="class-list">
      <div className="wrap">
        <div className="sec-head">
          <Eyebrow>Class Descriptions</Eyebrow>
          <SplitText text="Every class, explained" as="h2" className="h2" />
        </div>
        <div className="tag-filter" role="group" aria-label="Filter classes">
          {tags.map((t) => (
            <button key={t} type="button" className={`tag ${tag === t ? 'is-on' : ''}`} aria-pressed={tag === t} onClick={() => (setTag(t), setOpen(null))}>
              {t}
            </button>
          ))}
        </div>
      </div>
      <FlowingMenu key={tag} items={list} onSelect={setOpen} />
      <AnimatePresence>
        {cls && (
          <motion.div className="drawer-scrim" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setOpen(null)}>
            <motion.div
              className="class-modal"
              role="dialog"
              aria-modal="true"
              aria-label={cls.name}
              initial={{ opacity: 0, y: 60, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 40, scale: 0.97 }}
              transition={{ type: 'spring', stiffness: 300, damping: 30 }}
              onClick={(e) => e.stopPropagation()}
            >
              <button type="button" className="drawer-close" onClick={() => setOpen(null)} aria-label="Close" autoFocus>✕</button>
              <SparkGlyph className="cm-spark" size={200} />
              <span className="csc-tag">{cls.tag}</span>
              <h3>{cls.name}</h3>
              <p className="cm-sub">{cls.sub}</p>
              <p>{cls.d}</p>
              <a href={studio.firstClassFree} {...ext} className="btn btn-orange">
                <span className="btn-label">Try It Free</span>
                <span className="btn-icon"><ArrowUpRight /></span>
              </a>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  )
}

const sheets = [
  { src: img('schedule.webp'), alt: 'One Spark Fitness printed weekly class schedule with drop-in rates and membership plans' },
  { src: img('class-descriptions.webp'), alt: 'One Spark Fitness class descriptions sheet' },
]

export default function BookClass() {
  const [sheet, setSheet] = useState(null)
  const close = useCallback(() => setSheet(null), [])
  const nav = useCallback((d) => setSheet((i) => (i + d + 2) % 2), [])
  return (
    <>
      <PageHero eyebrow="Book A Class" title={bookClass.title.join(' ')} sub={bookClass.text} tone="teal" image={{ src: 'sparkle.webp', alt: 'Letter board at the studio reading: Welcome, get ready to sparkle', pos: '40% 50%' }}>
        <div className="ph-actions">
          <a href="#schedule" className="btn btn-orange" onClick={(e) => (e.preventDefault(), document.getElementById('schedule')?.scrollIntoView({ behavior: 'smooth' }))}>
            <span className="btn-label">See the Schedule</span>
            <span className="btn-icon"><ArrowUpRight /></span>
          </a>
        </div>
      </PageHero>
      <FirstFree />
      <LiveSchedule />
      <Week onSheet={setSheet} />
      <ClassList />
      <AppDownload compact />
      <Lightbox items={sheets} index={sheet} onClose={close} onNav={nav} />
    </>
  )
}
