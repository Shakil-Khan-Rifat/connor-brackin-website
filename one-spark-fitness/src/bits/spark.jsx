// React Bits adaptations for One Spark: Particles (sparks), StarBorder, DecryptedText,
// CurvedLoop, FlowingMenu, Masonry, plus the brand's spark glyph.
import { useEffect, useId, useRef, useState } from 'react'
import { motion, useInView } from 'motion/react'

export const reduced = () => typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches

/* The eight-point spark from the One Spark logo */
export function SparkGlyph({ className = '', size = 40, color = 'currentColor', style }) {
  return (
    <svg className={`spark-glyph ${className}`} width={size} height={size} viewBox="0 0 100 100" aria-hidden="true" style={style}>
      <g fill={color}>
        <path d="M50 0 L55 42 L50 50 L45 42 Z" />
        <path d="M50 100 L45 58 L50 50 L55 58 Z" />
        <path d="M0 50 L42 45 L50 50 L42 55 Z" />
        <path d="M100 50 L58 55 L50 50 L58 45 Z" />
        <path d="M14 14 L46 43 L50 50 L43 46 Z" opacity=".9" />
        <path d="M86 86 L54 57 L50 50 L57 54 Z" opacity=".9" />
        <path d="M86 14 L57 46 L50 50 L54 43 Z" opacity=".9" />
        <path d="M14 86 L43 54 L50 50 L46 57 Z" opacity=".9" />
      </g>
      <circle cx="50" cy="50" r="7" fill={color} />
    </svg>
  )
}

/* Particles — sparks drifting upward, some twinkling as little stars */
export function SparkField({ className = '', count = 60, colors = ['252, 140, 4', '95, 192, 182', '255, 255, 255'], interactive = true }) {
  const ref = useRef(null)
  useEffect(() => {
    const canvas = ref.current
    const ctx = canvas.getContext('2d')
    let raf
    let w = 0
    let h = 0
    const mouse = { x: -9999, y: -9999 }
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
    const spawn = (anywhere) => ({
      x: Math.random() * w,
      y: anywhere ? Math.random() * h : h + 10,
      r: Math.random() * 2 + 0.6,
      vy: Math.random() * 0.5 + 0.18,
      vx: 0,
      sway: Math.random() * Math.PI * 2,
      c: colors[Math.floor(Math.random() * colors.length)],
      star: Math.random() < 0.14,
      life: Math.random() * 0.5 + 0.5,
    })
    const parts = Array.from({ length: count }, () => spawn(true))
    const onMove = (e) => {
      const r = canvas.getBoundingClientRect()
      mouse.x = e.clientX - r.left
      mouse.y = e.clientY - r.top
    }
    if (interactive) window.addEventListener('pointermove', onMove)
    const star = (x, y, s, a, c) => {
      ctx.strokeStyle = `rgba(${c},${a})`
      ctx.lineWidth = 1.2
      ctx.beginPath()
      ctx.moveTo(x - s, y)
      ctx.lineTo(x + s, y)
      ctx.moveTo(x, y - s)
      ctx.lineTo(x, y + s)
      ctx.stroke()
    }
    const draw = (t) => {
      ctx.clearRect(0, 0, w, h)
      for (const p of parts) {
        const dx = p.x - mouse.x
        const dy = p.y - mouse.y
        const d2 = dx * dx + dy * dy
        if (d2 < 12000) {
          const f = (1 - d2 / 12000) * 0.9
          p.vx += (dx / Math.sqrt(d2 + 1)) * f
          p.y += (dy / Math.sqrt(d2 + 1)) * f
        }
        p.vx *= 0.94
        p.y -= p.vy
        p.x += Math.sin(t * 0.001 + p.sway) * 0.3 + p.vx
        const a = Math.max(0, Math.min(1, p.y / h)) * p.life
        if (p.star) {
          const tw = 0.5 + 0.5 * Math.sin(t * 0.004 + p.sway * 3)
          star(p.x, p.y, 3 + tw * 4, a * (0.5 + tw * 0.5), p.c)
        } else {
          ctx.beginPath()
          ctx.fillStyle = `rgba(${p.c},${a})`
          ctx.shadowBlur = 10
          ctx.shadowColor = `rgba(${p.c},${a})`
          ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2)
          ctx.fill()
          ctx.shadowBlur = 0
        }
        if (p.y < -10 || p.x < -20 || p.x > w + 20) Object.assign(p, spawn(false))
      }
      if (!reduced()) raf = requestAnimationFrame(draw)
    }
    raf = requestAnimationFrame(draw)
    return () => {
      cancelAnimationFrame(raf)
      ro.disconnect()
      window.removeEventListener('pointermove', onMove)
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [count, interactive])
  return <canvas ref={ref} className={`spark-field ${className}`} aria-hidden="true" />
}

/* StarBorder — a light that travels around a pill's edge */
export function StarBorder({ as: Tag = 'a', className = '', color = '#FC8C04', speed = '5s', children, ...rest }) {
  return (
    <Tag className={`star-border ${className}`} {...rest}>
      <span className="sb-bottom" style={{ background: `radial-gradient(circle, ${color}, transparent 12%)`, animationDuration: speed }} />
      <span className="sb-top" style={{ background: `radial-gradient(circle, ${color}, transparent 12%)`, animationDuration: speed }} />
      <span className="sb-inner">{children}</span>
    </Tag>
  )
}

/* DecryptedText — scrambles, then resolves into the real text when seen */
const GLYPHS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789✦+'
export function DecryptedText({ text, className = '', speed = 38, as: Tag = 'span' }) {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '0px 0px -10% 0px' })
  const [out, setOut] = useState(text)
  useEffect(() => {
    if (!inView || reduced()) return
    let frame = 0
    const total = text.length * 2
    const id = setInterval(() => {
      frame++
      const revealed = Math.floor((frame / total) * text.length)
      setOut([...text].map((ch, i) => (i < revealed || ch === ' ' ? ch : GLYPHS[Math.floor(Math.random() * GLYPHS.length)])).join(''))
      if (revealed >= text.length) clearInterval(id)
    }, speed)
    return () => clearInterval(id)
  }, [inView, text, speed])
  return (
    <Tag ref={ref} className={`decrypted ${className}`} aria-label={text}>
      <span aria-hidden="true">{out}</span>
    </Tag>
  )
}

/* CurvedLoop — marquee text running along a wave */
export function CurvedLoop({ text, className = '', speed = 0.6, curve = 90 }) {
  const id = useId().replace(/:/g, '')
  const measure = useRef(null)
  const tp = useRef(null)
  const [len, setLen] = useState(0)
  const reps = len ? Math.ceil(3600 / len) + 2 : 1
  useEffect(() => {
    const m = () => measure.current && setLen(measure.current.getComputedTextLength())
    m()
    document.fonts?.ready.then(m)
  }, [text])
  useEffect(() => {
    if (!len || !tp.current) return
    let off = -len
    let raf
    const step = () => {
      off += speed
      if (off > 0) off -= len
      tp.current?.setAttribute('startOffset', `${off}px`)
      if (!reduced()) raf = requestAnimationFrame(step)
    }
    tp.current.setAttribute('startOffset', `${off}px`)
    raf = requestAnimationFrame(step)
    return () => cancelAnimationFrame(raf)
  }, [len, speed])
  const d = `M-100,${100} Q500,${100 + curve} 1100,100 T2300,100 T3500,100`
  return (
    <div className={`curved-loop ${className}`} aria-label={text}>
      <svg viewBox="0 0 1440 220" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
        <text ref={measure} className="cl-text" style={{ visibility: 'hidden' }} x="0" y="0">
          {text}
        </text>
        <defs>
          <path id={`cl-${id}`} d={d} fill="none" />
        </defs>
        {len > 0 && (
          <text className="cl-text">
            <textPath ref={tp} href={`#cl-${id}`}>
              {Array(reps).fill(text).join('')}
            </textPath>
          </text>
        )}
      </svg>
    </div>
  )
}

/* FlowingMenu — rows that flood with colour and a running marquee on hover */
export function FlowingMenu({ items, onSelect }) {
  return (
    <ul className="flowing-menu">
      {items.map((it, i) => (
        <FlowingItem key={it.name} item={it} index={i} onSelect={onSelect} />
      ))}
    </ul>
  )
}
function FlowingItem({ item, index, onSelect }) {
  const ref = useRef(null)
  const [edge, setEdge] = useState('top')
  const [on, setOn] = useState(false)
  const pick = (e) => {
    const r = ref.current.getBoundingClientRect()
    setEdge(e.clientY - r.top < r.height / 2 ? 'top' : 'bottom')
  }
  return (
    <li
      ref={ref}
      className={`fm-item ${on ? 'is-on' : ''} from-${edge}`}
      onMouseEnter={(e) => {
        pick(e)
        setOn(true)
      }}
      onMouseLeave={(e) => {
        pick(e)
        setOn(false)
      }}
    >
      <button type="button" className="fm-link" onClick={() => onSelect?.(index)}>
        <span className="fm-num">{String(index + 1).padStart(2, '0')}</span>
        <span className="fm-name">{item.name}</span>
        <span className="fm-sub">{item.sub}</span>
        <span className="fm-tag">{item.tag}</span>
      </button>
      <div className="fm-marquee" aria-hidden="true">
        <div className="fm-track">
          {Array.from({ length: 6 }).map((_, k) => (
            <span key={k}>
              {item.name} <SparkGlyph size={26} /> {item.sub} <SparkGlyph size={26} />
            </span>
          ))}
        </div>
      </div>
    </li>
  )
}

/* Masonry — columns that animate in from below with a blur */
export function Masonry({ items, columns = 4, onOpen }) {
  const [cols, setCols] = useState(columns)
  useEffect(() => {
    const m = () => setCols(window.innerWidth < 600 ? 2 : window.innerWidth < 1000 ? 3 : columns)
    m()
    window.addEventListener('resize', m)
    return () => window.removeEventListener('resize', m)
  }, [columns])
  const buckets = Array.from({ length: cols }, () => [])
  items.forEach((it, i) => buckets[i % cols].push({ ...it, i }))
  return (
    <div className="masonry" style={{ gridTemplateColumns: `repeat(${cols}, 1fr)` }}>
      {buckets.map((b, ci) => (
        <div className="masonry-col" key={ci}>
          {b.map((it) => (
            <MasonryItem key={it.i} it={it} delay={(it.i % cols) * 0.08} onOpen={onOpen} />
          ))}
        </div>
      ))}
    </div>
  )
}
function MasonryItem({ it, delay, onOpen }) {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '0px 0px -8% 0px' })
  return (
    <motion.button
      ref={ref}
      type="button"
      className="masonry-item"
      onClick={() => onOpen?.(it.i)}
      initial={{ opacity: 0, y: 80, filter: 'blur(12px)' }}
      animate={inView ? { opacity: 1, y: 0, filter: 'blur(0px)' } : {}}
      transition={{ duration: 0.9, delay, ease: [0.22, 1, 0.36, 1] }}
      aria-label={`Open transformation photo ${it.i + 1}`}
    >
      <img src={it.src} alt={it.alt} loading="lazy" width={it.w} height={it.h} />
      <span className="mi-badge">
        <span>Before</span>
        <SparkGlyph size={14} />
        <span>After</span>
      </span>
    </motion.button>
  )
}
