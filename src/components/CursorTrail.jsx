import { useEffect, useRef } from 'react'

/* Neon sparkle trail + lagging crosshair ring. Desktop (fine pointer) only; off for reduced-motion. */
export default function CursorTrail() {
  const cv = useRef(null), ring = useRef(null)
  useEffect(() => {
    if (!matchMedia('(pointer:fine)').matches || matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const c = cv.current, x = c.getContext('2d'), ps = [], m = { x: -99, y: -99, rx: -99, ry: -99 }
    let w, h, raf, last = { x: 0, y: 0 }, shown = false
    const resize = () => { w = c.width = innerWidth; h = c.height = innerHeight }
    resize()
    const mv = (e) => {
      m.x = e.clientX; m.y = e.clientY
      if (!shown) { shown = true; m.rx = m.x; m.ry = m.y; ring.current.style.opacity = 1 }
      if (Math.hypot(m.x - last.x, m.y - last.y) > 7) {
        last = { x: m.x, y: m.y }
        for (let i = 0; i < 2; i++) ps.push({ x: m.x, y: m.y, vx: (Math.random() - .5) * 1.6, vy: (Math.random() - .5) * 1.6 + .4, life: 1, s: Math.random() * 4 + 2, star: Math.random() < .4 })
        if (ps.length > 140) ps.splice(0, ps.length - 140)
      }
    }
    const star = (px, py, r) => { x.beginPath(); x.moveTo(px, py - r); x.quadraticCurveTo(px, py, px + r, py); x.quadraticCurveTo(px, py, px, py + r); x.quadraticCurveTo(px, py, px - r, py); x.quadraticCurveTo(px, py, px, py - r); x.fill() }
    const loop = () => {
      x.clearRect(0, 0, w, h); x.globalCompositeOperation = 'lighter'
      m.rx += (m.x - m.rx) * .2; m.ry += (m.y - m.ry) * .2
      ring.current.style.transform = `translate3d(${m.rx - 16}px,${m.ry - 16}px,0)`
      for (let i = ps.length - 1; i >= 0; i--) {
        const p = ps[i]; p.life -= .028; p.x += p.vx; p.y += p.vy
        if (p.life <= 0) { ps.splice(i, 1); continue }
        x.fillStyle = `rgba(${p.star ? '240,171,252' : '168,85,247'},${p.life * .75})`
        if (p.star) star(p.x, p.y, p.s * 2.2 * p.life + 1)
        else { x.beginPath(); x.arc(p.x, p.y, p.s * p.life, 0, 6.283); x.fill() }
      }
      x.globalCompositeOperation = 'source-over'
      raf = requestAnimationFrame(loop)
    }
    loop()
    addEventListener('mousemove', mv); addEventListener('resize', resize)
    return () => { cancelAnimationFrame(raf); removeEventListener('mousemove', mv); removeEventListener('resize', resize) }
  }, [])
  return (
    <>
      <canvas ref={cv} className="pointer-events-none fixed inset-0 z-[100]" aria-hidden />
      <div ref={ring} style={{ opacity: 0 }} className="pointer-events-none fixed left-0 top-0 z-[100] h-8 w-8 will-change-transform" aria-hidden>
        <svg viewBox="0 0 32 32" className="h-full w-full drop-shadow-[0_0_6px_#D946EF]" fill="none" stroke="#E879F9" strokeWidth="1.6" strokeLinecap="round">
          <circle cx="16" cy="16" r="9" opacity=".8" /><path d="M16 2v7M16 23v7M2 16h7M23 16h7" /><circle cx="16" cy="16" r="1.4" fill="#fff" stroke="none" />
        </svg>
      </div>
    </>
  )
}
