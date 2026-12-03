import { useState } from 'react'
import { motion } from 'framer-motion'
import { Youtube, Zap, Tv, Heart, Phone, MessageCircle, Copy, Check } from 'lucide-react'
import { Magnet } from './fx'
import { BoltLogo } from './Navbar'
import { LINKS, PHONE, WA } from '../data'

const SOCIAL = [[Youtube, '3li Boltx', LINKS.yt], [Zap, 'LiveBoltx', LINKS.live], [Tv, 'Kick', LINKS.kick]]

export default function Footer() {
  const [ok, setOk] = useState(false)
  const copy = async () => {
    try { await navigator.clipboard.writeText(PHONE); setOk(true); setTimeout(() => setOk(false), 1800) } catch {}
  }
  return (
    <footer className="relative z-10 border-t border-purple-500/30 bg-midnight/80 px-5 pb-12 pt-20 shadow-[0_-20px_80px_-20px_rgba(168,85,247,.5)] backdrop-blur-md">
      <div className="mx-auto flex max-w-6xl flex-col items-center gap-10 text-center">
        <div className="flex items-center gap-2 font-display text-2xl font-black text-white" dir="ltr"><BoltLogo size={34} /> 3LI BOLT<span className="text-magenta">X</span></div>

        <div className="flex flex-wrap justify-center gap-3">
          {SOCIAL.map(([I, l, h]) => (
            <a key={l} href={h} target="_blank" rel="noopener noreferrer" aria-label={l} className="glass flex items-center gap-2 rounded-xl px-5 py-3 text-sm font-bold text-purple-100 transition hover:border-fuchsia-400 hover:text-white hover:shadow-magenta"><I size={18} /> {l}</a>
          ))}
        </div>

        <div className="glass flex flex-col items-center gap-5 rounded-3xl px-8 py-7 shadow-neon">
          <p className="flex items-center gap-2 font-arabic text-xl font-black text-white md:text-2xl">
            صنع بواسطة حازم في حب بولتكس
            <motion.span animate={{ scale: [1, 1.3, 1] }} transition={{ repeat: Infinity, duration: 1.2 }} className="inline-flex text-magenta drop-shadow-[0_0_10px_#D946EF]"><Heart fill="currentColor" size={24} /></motion.span>
          </p>
          <div className="flex flex-wrap items-center justify-center gap-3" dir="ltr">
            <a href={`tel:${PHONE}`} className="flex items-center gap-2 rounded-xl bg-purple-950/70 px-4 py-2 font-display text-sm font-bold text-neon transition hover:text-white"><Phone size={16} /> {PHONE}</a>
            <Magnet strength={0.25}><a href={WA} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 rounded-xl bg-gradient-to-r from-violet to-magenta px-4 py-2 text-sm font-bold text-white shadow-neon"><MessageCircle size={16} /> WhatsApp</a></Magnet>
                        <button onClick={copy} className="flex items-center gap-2 rounded-xl border border-purple-500/40 px-4 py-2 text-sm font-bold text-purple-100 transition hover:border-fuchsia-400" aria-label="Copy phone number">
              {ok ? <Check size={16} className="text-emerald-400" /> : <Copy size={16} />} {ok ? 'Copied' : 'Copy'}
            </button>
          </div>
        </div>
        <p className="mt-6 text-xs text-purple-300/60">موقع معجبين غير رسمي • جميع الحقوق لأصحابها</p>
      </div>
    </footer>
  )
}
