import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Copy, Heart, Download, Volume2, VolumeX } from 'lucide-react'
import { SpotlightCard, ShinyText } from './fx'
import { STICKERS, uri } from '../stickerArt'
import { SFX } from '../sfx'

/* Rasterise sticker SVG + Arabic caption pill -> transparent 1024px PNG */
async function makePng({ art, t }) {
  const img = new Image()
  img.src = uri(art)
  await img.decode()
  try { await document.fonts.load('900 64px Cairo') } catch {}
  const S = 1024, c = document.createElement('canvas')
  c.width = c.height = S
  const x = c.getContext('2d')
  x.drawImage(img, 112, 16, 800, 800)
  let fs = 76
  x.direction = 'rtl'; x.textAlign = 'center'; x.textBaseline = 'middle'
  do { x.font = `900 ${fs}px Cairo, sans-serif`; fs -= 4 } while (x.measureText(t).width > 820 && fs > 32)
  const w = x.measureText(t).width + 110, px = (S - w) / 2
  x.beginPath(); x.roundRect(px, 850, w, 140, 70)
  x.fillStyle = 'rgba(15,7,34,.92)'; x.fill()
  x.lineWidth = 7; x.strokeStyle = '#D946EF'; x.shadowColor = '#D946EF'; x.shadowBlur = 26; x.stroke()
  x.shadowBlur = 20; x.fillStyle = '#fff'; x.fillText(t, S / 2, 922)
  return new Promise((r) => c.toBlob(r, 'image/png'))
}

export default function Stickers() {
  const [bursts, setBursts] = useState([])
  const [likes, setLikes] = useState({})
  const [ripple, setRipple] = useState({})
  const [toast, setToast] = useState('')
  const [muted, setMuted] = useState(false)

  const say = (m) => { setToast(m); setTimeout(() => setToast(''), 1800) }

  const fire = (e, s) => {
    if (!muted) { try { SFX[s.sfx]() } catch {} }
    const id = Date.now() + Math.random()
    const ps = Array.from({ length: 14 }, (_, i) => { const a = (i / 14) * 6.283 + Math.random() * .5, d = 80 + Math.random() * 80; return [Math.cos(a) * d, Math.sin(a) * d] })
    setBursts((b) => [...b, { id, x: e.clientX, y: e.clientY, e: s.e, ps }])
    setTimeout(() => setBursts((b) => b.filter((x) => x.id !== id)), 1000)
    setLikes((l) => ({ ...l, [s.key]: (l[s.key] || 0) + 1 }))
    setRipple((r) => ({ ...r, [s.key]: id }))
  }

  const copy = async (s) => {
    try { await navigator.clipboard.writeText(`${s.t} ${s.e}`); say('تم النسخ ✓') } catch { say('تعذّر النسخ') }
  }

  const download = async (s) => {
    try {
      const blob = await makePng(s)
      const file = new File([blob], `boltx-${s.key}.png`, { type: 'image/png' })
      // On phones, open the share sheet (WhatsApp, Discord, Save to Photos…)
      if (matchMedia('(pointer:coarse)').matches && navigator.canShare?.({ files: [file] })) {
        try { await navigator.share({ files: [file], title: s.t }); return } catch (e) { if (e.name === 'AbortError') return }
      }
      const a = document.createElement('a')
      a.href = URL.createObjectURL(blob); a.download = file.name; a.click()
      setTimeout(() => URL.revokeObjectURL(a.href), 1500)
      say('تم تحميل الاستيكر ✓')
    } catch { say('تعذّر التحميل') }
  }

  return (
    <section id="stickers" className="mx-auto max-w-7xl scroll-mt-24 px-5 py-24">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h2 className="font-arabic text-4xl font-black text-white md:text-5xl">استيكرات وإفيهات <ShinyText>بولتكس</ShinyText></h2>
          <p className="mt-3 text-purple-200/70">اضغط على الاستيكر وسمع الصوت، وحمّله PNG وابعته على واتساب أو ديسكورد.</p>
        </div>
        <button onClick={() => setMuted(!muted)} aria-pressed={muted} className="glass flex items-center gap-2 rounded-xl px-4 py-2 text-sm font-bold text-purple-100 transition hover:border-fuchsia-400">
          {muted ? <VolumeX size={18} className="text-purple-400" /> : <Volume2 size={18} className="text-magenta" />} {muted ? 'الصوت مقفول' : 'الصوت شغال'}
        </button>
      </div>

      <div className="mt-12 grid grid-cols-2 gap-4 lg:grid-cols-3 lg:gap-6">
        {STICKERS.map((s, i) => (
          <SpotlightCard key={s.key} className="group text-center">
            <button onClick={(ev) => fire(ev, s)} className="relative block w-full px-4 pb-2 pt-6 outline-none focus-visible:ring-2 focus-visible:ring-magenta" aria-label={s.t}>
              <AnimatePresence>
                {ripple[s.key] && <motion.span key={ripple[s.key]} className="pointer-events-none absolute left-1/2 top-[42%] h-40 w-40 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-fuchsia-400"
                  initial={{ scale: .4, opacity: .9 }} animate={{ scale: 1.8, opacity: 0 }} transition={{ duration: .6 }} />}
              </AnimatePresence>
              <motion.img src={uri(s.art)} alt="" draggable={false} style={{ animationDelay: `${i * .4}s` }}
                whileHover={{ scale: 1.12, rotate: -4 }} whileTap={{ scale: .82, rotate: 6 }}
                className="mx-auto h-36 w-36 animate-float select-none drop-shadow-[0_0_calc(var(--g)*30px)_rgba(168,85,247,.8)] md:h-44 md:w-44" />
              <div className="mt-4 min-h-[2.75rem] font-arabic text-base font-black leading-snug text-white md:text-lg">{s.t}</div>
            </button>
            <div className="flex items-center justify-center gap-3 px-3 pb-5 text-xs">
              <span className="flex items-center gap-1 text-purple-300"><Heart size={14} className="text-magenta" /> {likes[s.key] || 0}</span>
              <button onClick={() => copy(s)} className="flex items-center gap-1 text-purple-300 transition hover:text-white" aria-label="نسخ"><Copy size={14} /> نسخ</button>
              <button onClick={() => download(s)} className="flex items-center gap-1.5 rounded-lg bg-gradient-to-r from-violet to-magenta px-3 py-1.5 font-bold text-white shadow-neon transition hover:brightness-110"><Download size={14} /> حمّل PNG</button>
            </div>
          </SpotlightCard>
        ))}
      </div>

      {bursts.map((b) => (
        <div key={b.id} className="pointer-events-none fixed z-[60]" style={{ left: b.x, top: b.y }} aria-hidden>
          {b.ps.map(([x, y], i) => (
            <motion.span key={i} className="absolute text-2xl" initial={{ x: 0, y: 0, opacity: 1, scale: .6 }} animate={{ x, y, opacity: 0, scale: 1.4 }} transition={{ duration: .9, ease: 'easeOut' }}>{b.e}</motion.span>
          ))}
        </div>
      ))}
      <AnimatePresence>
        {toast && <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} className="glass fixed inset-x-0 bottom-8 z-[70] mx-auto w-fit rounded-full px-6 py-2 font-bold text-white" role="status">{toast}</motion.div>}
      </AnimatePresence>
    </section>
  )
}
