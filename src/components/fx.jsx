import { useRef, useEffect } from 'react'
import { motion, useMotionValue, useSpring, useTransform, useScroll, useVelocity, useAnimationFrame } from 'framer-motion'

/* ---------- Particles: mouse-reactive canvas, speeds up in Overdrive ---------- */
export function Particles({ overdrive }) {
  const ref = useRef(null)
  const od = useRef(overdrive)
  useEffect(() => { od.current = overdrive }, [overdrive])
  useEffect(() => {
    const c = ref.current, ctx = c.getContext('2d'), m = { x: -999, y: -999 }
    let w, h, raf
    const resize = () => { w = c.width = innerWidth; h = c.height = innerHeight }
    resize()
    const n = innerWidth < 768 ? 38 : 85
    const ps = Array.from({ length: n }, () => ({ x: Math.random() * w, y: Math.random() * h, vx: (Math.random() - .5) * .5, vy: (Math.random() - .5) * .5, r: Math.random() * 1.8 + .6 }))
    const mv = (e) => { m.x = e.clientX; m.y = e.clientY }
    const loop = () => {
      const s = od.current ? 3.2 : 1, col = od.current ? '217,70,239' : '168,85,247'
      ctx.clearRect(0, 0, w, h)
      for (let i = 0; i < n; i++) {
        const p = ps[i], dx = p.x - m.x, dy = p.y - m.y, d = Math.hypot(dx, dy)
        if (d < 150 && d > 0) { p.x += (dx / d) * 1.4; p.y += (dy / d) * 1.4 }   // repel from cursor
        p.x += p.vx * s; p.y += p.vy * s
        if (p.x < 0 || p.x > w) p.vx *= -1
        if (p.y < 0 || p.y > h) p.vy *= -1
        ctx.fillStyle = `rgba(${col},.8)`; ctx.beginPath(); ctx.arc(p.x, p.y, p.r, 0, 6.283); ctx.fill()
        for (let j = i + 1; j < n; j++) {
          const q = ps[j], dd = Math.hypot(p.x - q.x, p.y - q.y)
          if (dd < 120) { ctx.strokeStyle = `rgba(${col},${(1 - dd / 120) * .25})`; ctx.beginPath(); ctx.moveTo(p.x, p.y); ctx.lineTo(q.x, q.y); ctx.stroke() }
        }
      }
      raf = requestAnimationFrame(loop)
    }
    loop()
    addEventListener('mousemove', mv); addEventListener('resize', resize)
    return () => { cancelAnimationFrame(raf); removeEventListener('mousemove', mv); removeEventListener('resize', resize) }
  }, [])
  return <canvas ref={ref} className="pointer-events-none fixed inset-0 z-0" aria-hidden />
}

/* ---------- SplitText: per-letter spring entrance ---------- */
export function SplitText({ text, className = '', stagger = 0.07 }) {
  return (
    <span className={`inline-flex ${className}`} aria-label={text}>
      {[...text].map((ch, i) => (
        <motion.span key={i} aria-hidden className="inline-block"
          initial={{ opacity: 0, y: 70, rotateX: -90 }} animate={{ opacity: 1, y: 0, rotateX: 0 }}
          transition={{ delay: 0.2 + i * stagger, type: 'spring', stiffness: 150, damping: 12 }}>{ch}</motion.span>
      ))}
    </span>
  )
}

/* ---------- ShinyText ---------- */
export const ShinyText = ({ children, className = '' }) => <span className={`shiny ${className}`}>{children}</span>

/* ---------- SpotlightCard: radial glow follows cursor ---------- */
export function SpotlightCard({ children, className = '' }) {
  const ref = useRef(null)
  const move = (e) => {
    const r = ref.current.getBoundingClientRect()
    ref.current.style.setProperty('--x', `${e.clientX - r.left}px`)
    ref.current.style.setProperty('--y', `${e.clientY - r.top}px`)
  }
  return (
    <div ref={ref} onMouseMove={move} className={`spot glass relative overflow-hidden rounded-2xl ${className}`}>
      <div className="spot-glow pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300" />
      <div className="relative z-10 h-full">{children}</div>
    </div>
  )
}

/* ---------- TiltedCard: 3D tilt with springs (children can use translateZ) ---------- */
export function TiltedCard({ children, className = '', max = 12 }) {
  const ref = useRef(null)
  const cfg = { stiffness: 220, damping: 20 }
  const x = useMotionValue(0), y = useMotionValue(0)
  const rotateY = useSpring(x, cfg), rotateX = useSpring(y, cfg), scale = useSpring(1, cfg)
  const move = (e) => {
    const r = ref.current.getBoundingClientRect()
    x.set(((e.clientX - r.left) / r.width - .5) * max * 2)
    y.set(-((e.clientY - r.top) / r.height - .5) * max * 2)
  }
  const leave = () => { x.set(0); y.set(0); scale.set(1) }
  return (
    <div ref={ref} onMouseMove={move} onMouseEnter={() => scale.set(1.04)} onMouseLeave={leave} style={{ perspective: 1000 }} className={className}>
      <motion.div style={{ rotateX, rotateY, scale, transformStyle: 'preserve-3d' }} className="h-full">{children}</motion.div>
    </div>
  )
}

/* ---------- Magnet: pulls toward cursor + neon pulse ring ---------- */
export function Magnet({ children, strength = 0.35, className = '' }) {
  const ref = useRef(null)
  const mx = useMotionValue(0), my = useMotionValue(0)
  const x = useSpring(mx, { stiffness: 180, damping: 14 }), y = useSpring(my, { stiffness: 180, damping: 14 })
  const move = (e) => {
    const r = ref.current.getBoundingClientRect()
    mx.set((e.clientX - (r.left + r.width / 2)) * strength)
    my.set((e.clientY - (r.top + r.height / 2)) * strength)
  }
  return (
    <div ref={ref} onMouseMove={move} onMouseLeave={() => { mx.set(0); my.set(0) }} className={`group relative inline-block p-5 -m-5 ${className}`}>
      <motion.div style={{ x, y }} className="relative">
        <span className="pointer-events-none absolute inset-0 animate-pulse-ring rounded-xl border border-fuchsia-400 opacity-0 group-hover:opacity-100" />
        {children}
      </motion.div>
    </div>
  )
}

/* ---------- VelocityMarquee: speeds up & reverses with scroll velocity ---------- */
const wrap = (v) => ((((v + 50) % 50) + 50) % 50) - 50
export function VelocityMarquee({ items, base = -3 }) {
  const baseX = useMotionValue(0)
  const sv = useSpring(useVelocity(useScroll().scrollY), { damping: 50, stiffness: 400 })
  const vf = useTransform(sv, [0, 1000], [0, 5], { clamp: false })
  const x = useTransform(baseX, (p) => `${wrap(p)}%`)
  const dir = useRef(1)
  useAnimationFrame((_, delta) => {
    let move = dir.current * base * (delta / 1000)
    if (vf.get() < 0) dir.current = -1; else if (vf.get() > 0) dir.current = 1
    baseX.set(baseX.get() + move + dir.current * move * Math.abs(vf.get()))
  })
  const row = [...items, ...items].map((t, i) => (
    <span key={i} className="mx-6 flex items-center gap-12 font-display text-3xl font-black md:text-5xl">
      <span className={i % 2 ? 'text-transparent [-webkit-text-stroke:1px_#A855F7]' : 'text-white'}>{t}</span>
      <span className="text-magenta">⚡</span>
    </span>
  ))
  return (
    <div dir="ltr" className="relative z-10 overflow-hidden border-y border-purple-500/20 bg-midnight/60 py-5 backdrop-blur-sm" aria-hidden>
      <motion.div style={{ x }} className="flex w-max whitespace-nowrap will-change-transform">{row}{row}</motion.div>
    </div>
  )
}

/* ---------- BlurText: word-by-word blur-in (RTL safe) ---------- */
export function BlurText({ text, className = '', delay = 0.12 }) {
  return (
    <span className={className}>
      {text.split(' ').map((w, i) => (
        <motion.span key={i} className="inline-block" initial={{ opacity: 0, filter: 'blur(14px)', y: 20 }} animate={{ opacity: 1, filter: 'blur(0px)', y: 0 }}
          transition={{ delay: 0.9 + i * delay, duration: 0.7 }}>{w}&nbsp;</motion.span>
      ))}
    </span>
  )
}
