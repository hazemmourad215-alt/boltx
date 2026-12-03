import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Download, Sparkles, Dices } from 'lucide-react'
import { TiltedCard, ShinyText, SpotlightCard, Magnet } from './fx'
import { BoltLogo } from './Navbar'
import { SERIES } from '../data'

const TIERS = ['LEGEND', 'ELITE', 'SQUAD']
const newId = () => 'BX-' + Math.floor(100000 + Math.random() * 900000)

async function cardBlob(p) {
  try { await document.fonts.load('900 100px Cairo'); await document.fonts.load('800 40px Orbitron') } catch {}
  const W = 1200, H = 750, c = document.createElement('canvas')
  c.width = W; c.height = H
  const x = c.getContext('2d')
  x.save(); x.beginPath(); x.roundRect(10, 10, W - 20, H - 20, 48); x.clip()
  let g = x.createLinearGradient(0, 0, W, H)
  g.addColorStop(0, '#4C1D95'); g.addColorStop(.5, '#0F0722'); g.addColorStop(1, '#86198F')
  x.fillStyle = g; x.fillRect(0, 0, W, H)
  x.strokeStyle = 'rgba(168,85,247,.14)'; x.lineWidth = 1
  for (let i = 0; i < W; i += 50) { x.beginPath(); x.moveTo(i, 0); x.lineTo(i, H); x.stroke() }
  for (let j = 0; j < H; j += 50) { x.beginPath(); x.moveTo(0, j); x.lineTo(W, j); x.stroke() }
  g = x.createLinearGradient(250, 0, 750, H)
  g.addColorStop(0, 'rgba(255,255,255,0)'); g.addColorStop(.5, 'rgba(255,255,255,.17)'); g.addColorStop(1, 'rgba(255,255,255,0)')
  x.fillStyle = g; x.fillRect(0, 0, W, H); x.restore()
  x.beginPath(); x.roundRect(10, 10, W - 20, H - 20, 48)
  x.lineWidth = 8; x.strokeStyle = '#D946EF'; x.shadowColor = '#D946EF'; x.shadowBlur = 30; x.stroke(); x.shadowBlur = 0
  x.save(); x.translate(1010, 60); x.scale(6.5, 6.5); x.fillStyle = '#F3E8FF'; x.shadowColor = '#D946EF'; x.shadowBlur = 24
  x.fill(new Path2D('M13 2 4 14h6l-1 8 9-12h-6l1-8Z')); x.restore()
  x.textAlign = 'left'; x.direction = 'ltr'
  x.font = '800 40px Orbitron, sans-serif'; x.fillStyle = '#E9D5FF'; x.fillText('BOLTX VIP MEMBER', 80, 130)
  x.font = '700 26px Orbitron, sans-serif'; x.fillStyle = '#F0ABFC'; x.fillText('2.1M+ LEGENDS', 80, 178)
  const ar = /[\u0600-\u06FF]/.test(p.name)
  x.textAlign = 'center'; x.direction = ar ? 'rtl' : 'ltr'
  let fs = 130
  do { x.font = `900 ${fs}px Cairo, sans-serif`; fs -= 6 } while (x.measureText(p.name).width > 1000 && fs > 40)
  x.fillStyle = '#fff'; x.shadowColor = '#D946EF'; x.shadowBlur = 30; x.fillText(p.name, 600, 400); x.shadowBlur = 0
  x.direction = 'rtl'; x.font = '700 40px Cairo, sans-serif'; x.fillStyle = '#F0ABFC'
  x.fillText(`السلسلة المفضلة: ${p.series}`, 600, 495)
  x.direction = 'ltr'; x.textAlign = 'left'; x.font = '700 44px Orbitron, sans-serif'; x.fillStyle = '#fff'; x.fillText(p.id, 80, 668)
  x.textAlign = 'right'; x.font = '600 30px Orbitron, sans-serif'; x.fillStyle = '#C084FC'; x.fillText(p.tier, 1120, 668)
  return new Promise((r) => c.toBlob(r, 'image/png'))
}

export default function FanPass() {
  const [name, setName] = useState('')
  const [series, setSeries] = useState(SERIES[0])
  const [pass, setPass] = useState(null)
  const [msg, setMsg] = useState('')
  const say = (m) => { setMsg(m); setTimeout(() => setMsg(''), 2000) }

  const generate = (e) => {
    e.preventDefault()
    const n = name.trim()
    if (!n) return say('اكتب اسمك أو الجيمرتاج الأول')
    setPass({ name: n, series, id: newId(), tier: TIERS[Math.floor(Math.random() * 3)], k: Date.now() })
  }

  const download = async () => {
    try {
      const blob = await cardBlob(pass)
      const file = new File([blob], `boltx-pass-${pass.id}.png`, { type: 'image/png' })
      if (matchMedia('(pointer:coarse)').matches && navigator.canShare?.({ files: [file] })) {
        try { await navigator.share({ files: [file], title: 'BOLTX VIP MEMBER' }); return } catch (e) { if (e.name === 'AbortError') return }
      }
      const a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = file.name; a.click()
      setTimeout(() => URL.revokeObjectURL(a.href), 1500); say('تم تحميل البطاقة ✓')
    } catch { say('تعذّر التحميل') }
  }

  return (
    <section id="pass" className="mx-auto max-w-7xl scroll-mt-24 px-5 py-24">
      <h2 className="font-arabic text-4xl font-black text-white md:text-5xl">اصنع بطاقة <ShinyText>مشجع بولتكس</ShinyText></h2>
      <p className="mt-3 text-purple-200/70">اكتب اسمك، اختار سلسلتك المفضلة، وخد بطاقة VIP برقم عضوية خاص بيك.</p>

      <div className="mt-12 grid items-center gap-10 lg:grid-cols-2">
        <SpotlightCard className="p-7">
          <form onSubmit={generate} className="space-y-6">
            <label className="block">
              <span className="mb-2 block text-sm font-bold text-purple-200">الاسم أو الجيمرتاج</span>
              <input value={name} onChange={(e) => setName(e.target.value)} maxLength={18} dir="auto" placeholder="مثال: Zeus"
                className="w-full rounded-xl border border-purple-500/40 bg-obsidian/70 px-4 py-3 text-lg font-bold text-white outline-none transition placeholder:text-purple-400/50 focus:border-fuchsia-400 focus:shadow-neon" />
            </label>
            <fieldset>
              <legend className="mb-2 text-sm font-bold text-purple-200">سلسلتك المفضلة</legend>
              <div className="flex flex-wrap gap-2" role="radiogroup">
                {SERIES.map((s) => (
                  <button type="button" key={s} role="radio" aria-checked={series === s} onClick={() => setSeries(s)}
                    className={`rounded-full border px-4 py-2 text-sm font-bold transition ${series === s ? 'border-fuchsia-300 bg-magenta/30 text-white shadow-neon' : 'border-purple-500/30 text-purple-300 hover:border-fuchsia-400'}`}>{s}</button>
                ))}
              </div>
            </fieldset>
            <div className="flex flex-wrap items-center gap-6">
              <Magnet><button type="submit" className="flex items-center gap-2 rounded-xl bg-gradient-to-r from-violet to-magenta px-7 py-3 font-bold text-white shadow-magenta">{pass ? <Dices size={18} /> : <Sparkles size={18} />} {pass ? 'رقم عضوية جديد' : 'اصنع بطاقتي'}</button></Magnet>
              <span role="status" className="text-sm font-bold text-magenta">{msg}</span>
            </div>
          </form>
        </SpotlightCard>

        <div className="mx-auto w-full max-w-lg">
          <AnimatePresence mode="wait">
            {pass ? (
              <motion.div key={pass.k} initial={{ opacity: 0, rotateY: 90, scale: .8 }} animate={{ opacity: 1, rotateY: 0, scale: 1 }} exit={{ opacity: 0 }} transition={{ type: 'spring', stiffness: 120, damping: 14 }}>
                <TiltedCard max={16}>
                  <div dir="ltr" className="glass relative aspect-[1.6/1] overflow-hidden rounded-3xl border-fuchsia-500/60 bg-gradient-to-br from-violet/50 via-midnight to-magenta/40 p-5 shadow-neon sm:p-7">
                    <div className="pointer-events-none absolute inset-y-0 -inset-x-1/2 w-1/2 animate-sheen bg-gradient-to-r from-transparent via-white/30 to-transparent [transform:skewX(-20deg)]" />
                    <div className="flex items-start justify-between" style={{ transform: 'translateZ(40px)' }}>
                      <div><div className="font-display text-[11px] font-black tracking-[.25em] text-purple-100 sm:text-sm">BOLTX VIP MEMBER</div><div className="mt-1 font-display text-[10px] text-magenta">2.1M+ LEGENDS</div></div>
                      <BoltLogo size={44} />
                    </div>
                    <div className="absolute inset-x-5 top-1/2 -translate-y-1/2 text-center sm:inset-x-7" style={{ transform: 'translateZ(70px)' }}>
                      <div dir="auto" className="truncate font-arabic text-4xl font-black text-white [text-shadow:0_0_24px_#D946EF] sm:text-5xl">{pass.name}</div>
                      <div dir="rtl" className="mt-2 text-sm font-bold text-fuchsia-200 sm:text-base">السلسلة المفضلة: {pass.series}</div>
                    </div>
                    <div className="absolute inset-x-5 bottom-4 flex items-end justify-between font-display sm:inset-x-7 sm:bottom-6">
                      <span className="text-base font-bold text-white sm:text-xl">{pass.id}</span><span className="text-xs font-semibold text-purple-300 sm:text-sm">{pass.tier}</span>
                    </div>
                  </div>
                </TiltedCard>
                <div className="mt-6 text-center">
                  <button onClick={download} className="inline-flex items-center gap-2 rounded-xl border border-fuchsia-400/60 bg-purple-950/50 px-6 py-3 font-bold text-white shadow-neon transition hover:bg-magenta/30"><Download size={18} /> حمّل البطاقة PNG</button>
                </div>
              </motion.div>
            ) : (
              <motion.div key="empty" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
                className="flex aspect-[1.6/1] items-center justify-center rounded-3xl border-2 border-dashed border-purple-500/40 p-8 text-center font-bold text-purple-300/70">بطاقتك هتظهر هنا ⚡</motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </section>
  )
}
