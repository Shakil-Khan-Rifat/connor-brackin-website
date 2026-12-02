// More React Bits adaptations for this build: Waves, Stack, StarBorder, plus a box-breathing orb.
import { useEffect, useRef, useState } from 'react'
import { motion, useMotionValue, useTransform } from 'motion/react'

const reduced = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches

/* Waves — layered drifting line field, like wind over the moana */
export function Waves({ className = '', lineColor = 'rgba(232, 203, 161, 0.16)', gap = 16, amplitude = 26 }) {
  const ref = useRef(null)
  useEffect(() => {
    const canvas = ref.current
    const ctx = canvas.getContext('2d')
    let raf
    let w = 0
    let h = 0
    const mouse = { x: -9999, y: -9999, sx: -9999, sy: -9999 }
    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2)
      w = canvas.offsetWidth
      h = canvas.offsetHeight
      canvas.width = w * dpr
      canvas.height = h * dpr
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
    }
    resize()
    const ro = new ResizeObserver(resize)
    ro.observe(canvas)
    const onMove = (e) => {
      const r = canvas.getBoundingClientRect()
      mouse.x = e.clientX - r.left
      mouse.y = e.clientY - r.top
    }
    window.addEventListener('pointermove', onMove)
    const draw = (t) => {
      const time = t * 0.00025
      mouse.sx += (mouse.x - mouse.sx) * 0.08
      mouse.sy += (mouse.y - mouse.sy) * 0.08
      ctx.clearRect(0, 0, w, h)
      ctx.strokeStyle = lineColor
      ctx.lineWidth = 1
      for (let y = -amplitude; y < h + amplitude; y += gap) {
        ctx.beginPath()
        for (let x = 0; x <= w; x += 12) {
          const n =
            Math.sin(x * 0.006 + time * 3 + y * 0.02) * 0.6 +
            Math.sin(x * 0.013 - time * 2 + y * 0.011) * 0.4
          const dx = x - mouse.sx
          const dy = y - mouse.sy
          const d = Math.sqrt(dx * dx + dy * dy)
          const push = d < 160 ? (1 - d / 160) * 22 : 0
          const yy = y + n * amplitude * 0.5 + push
          if (x === 0) ctx.moveTo(x, yy)
          else ctx.lineTo(x, yy)
        }
        ctx.stroke()
      }
      if (!reduced()) raf = requestAnimationFrame(draw)
    }
    raf = requestAnimationFrame(draw)
    return () => {
      cancelAnimationFrame(raf)
      ro.disconnect()
      window.removeEventListener('pointermove', onMove)
    }
  }, [lineColor, gap, amplitude])
  return <canvas ref={ref} className={`waves ${className}`} aria-hidden="true" />
}

/* Stack — drag the top card away to send it to the back */
function StackCard({ children, onSend, depth, total }) {
  const x = useMotionValue(0)
  const y = useMotionValue(0)
  const rotateX = useTransform(y, [-120, 120], [18, -18])
  const rotateY = useTransform(x, [-120, 120], [-18, 18])
  const top = depth === 0
  return (
    <motion.div
      className="stack-card"
      style={{ x, y, rotateX, rotateY, zIndex: total - depth }}
      animate={{
        rotateZ: depth === 0 ? 0 : (depth % 2 ? 1 : -1) * (depth * 2.5),
        scale: 1 - depth * 0.05,
        translateY: depth * 14,
        opacity: depth > 2 ? 0 : 1,
      }}
      transition={{ type: 'spring', stiffness: 260, damping: 22 }}
      drag={top}
      dragConstraints={{ top: 0, right: 0, bottom: 0, left: 0 }}
      dragElastic={0.6}
      onDragEnd={(_, info) => {
        if (Math.abs(info.offset.x) > 110 || Math.abs(info.offset.y) > 110) onSend()
        x.set(0)
        y.set(0)
      }}
      aria-hidden={!top}
    >
      {children}
    </motion.div>
  )
}

export function Stack({ items, render, className = '' }) {
  const [order, setOrder] = useState(() => items.map((_, i) => i))
  const next = () => setOrder((o) => [...o.slice(1), o[0]])
  return (
    <div className={`stack ${className}`}>
      <div className="stack-cards">
        {order.map((idx, depth) => (
          <StackCard key={idx} depth={depth} total={order.length} onSend={next}>
            {render(items[idx])}
          </StackCard>
        ))}
      </div>
      <div className="stack-controls">
        <span className="stack-hint" aria-hidden="true">Drag the card, or</span>
        <button type="button" className="stack-next" onClick={next}>
          Next words <span aria-hidden="true">→</span>
        </button>
        <span className="sr-only" aria-live="polite">
          Showing testimonial {order[0] + 1} of {items.length}
        </span>
      </div>
    </div>
  )
}

/* StarBorder — a light that travels around a pill's edge */
export function StarBorder({ as: Tag = 'a', className = '', color = '#E8CBA1', speed = '6s', children, ...rest }) {
  return (
    <Tag className={`star-border ${className}`} {...rest}>
      <span className="sb-bottom" style={{ background: `radial-gradient(circle, ${color}, transparent 12%)`, animationDuration: speed }} />
      <span className="sb-top" style={{ background: `radial-gradient(circle, ${color}, transparent 12%)`, animationDuration: speed }} />
      <span className="sb-inner">{children}</span>
    </Tag>
  )
}

/* BreathOrb — guided box breathing: in 4, hold 4, out 4, hold 4 */
const PHASES = [
  { label: 'Breathe in', scale: 1, secs: 4 },
  { label: 'Hold', scale: 1, secs: 4 },
  { label: 'Breathe out', scale: 0.55, secs: 4 },
  { label: 'Rest', scale: 0.55, secs: 4 },
]

export function BreathOrb() {
  const [running, setRunning] = useState(false)
  const [phase, setPhase] = useState(0)
  const [count, setCount] = useState(4)
  const [rounds, setRounds] = useState(0)

  useEffect(() => {
    if (!running) return
    const id = setInterval(() => {
      setCount((c) => {
        if (c > 1) return c - 1
        setPhase((p) => {
          const np = (p + 1) % PHASES.length
          if (np === 0) setRounds((r) => r + 1)
          return np
        })
        return 4
      })
    }, 1000)
    return () => clearInterval(id)
  }, [running])

  const toggle = () => {
    if (running) {
      setRunning(false)
      setPhase(0)
      setCount(4)
      return
    }
    setPhase(0)
    setCount(4)
    setRounds(0)
    setRunning(true)
  }

  const p = PHASES[phase]
  const scale = running ? p.scale : 0.72
  return (
    <div className="breath">
      <div className="breath-stage">
        <span className="breath-ring r1" aria-hidden="true" />
        <span className="breath-ring r2" aria-hidden="true" />
        <motion.div
          className="breath-orb"
          animate={{ scale }}
          transition={{ duration: running ? 4 : 1.2, ease: [0.45, 0, 0.55, 1] }}
        />
        <div className="breath-readout" aria-live="polite">
          {running ? (
            <>
              <span className="breath-phase">{p.label}</span>
              <span className="breath-count">{count}</span>
            </>
          ) : (
            <span className="breath-phase">Ready when you are</span>
          )}
        </div>
      </div>
      <div className="breath-controls">
        <button type="button" className="btn btn-sand" onClick={toggle} aria-pressed={running}>
          {running ? 'Stop' : 'Start a box breath'}
        </button>
        <p className="breath-rounds">
          {rounds > 0 ? `${rounds} round${rounds > 1 ? 's' : ''} done. Lovely.` : 'Four counts in, hold, out, hold.'}
        </p>
      </div>
    </div>
  )
}
