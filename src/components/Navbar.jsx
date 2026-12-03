import { useState } from 'react'
import { Menu, X, Tv, Zap } from 'lucide-react'
import { Magnet } from './fx'
import { LINKS } from '../data'

export const BoltLogo = ({ size = 34 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden style={{ filter: 'drop-shadow(0 0 8px #D946EF)' }}>
    <defs><linearGradient id="bg" x1="4" y1="2" x2="20" y2="22"><stop stopColor="#A855F7" /><stop offset="1" stopColor="#D946EF" /></linearGradient></defs>
    <path d="M13 2 4 14h6l-1 8 9-12h-6l1-8Z" fill="url(#bg)" stroke="#fff" strokeWidth=".6" strokeLinejoin="round" />
  </svg>
)

const NAV = [['القنوات', '#channels'], ['أهم الفيديوهات', '#videos'], ['الستريم', '#stream'], ['استيكرات بولتكس', '#stickers'], ['بطاقة المشجع', '#pass'], ['التحدي', '#quiz']]
const KICK_TXT = 'تابع البث المباشر على Kick'

export default function Navbar({ od, setOd }) {
  const [open, setOpen] = useState(false)
  return (
    <header className="fixed inset-x-0 top-4 z-50 px-4">
      <nav className="glass mx-auto flex max-w-6xl items-center justify-between gap-3 rounded-2xl px-4 py-2.5">
        <a href="#top" className="flex items-center gap-2 font-display text-lg font-black tracking-wider text-white" dir="ltr">
          <BoltLogo /> 3LI BOLT<span className="text-magenta">X</span>
        </a>
        <ul className="hidden items-center gap-5 lg:flex">
          {NAV.map(([l, h]) => <li key={h}><a href={h} className="text-[13px] font-semibold text-purple-200/80 transition hover:text-white hover:[text-shadow:0_0_12px_#D946EF]">{l}</a></li>)}
        </ul>
        <div className="flex items-center gap-3">
          <button role="switch" aria-checked={od} onClick={() => setOd(!od)} aria-label="Hype mode"
            className={`flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-xs font-black transition ${od ? 'border-fuchsia-300 bg-magenta/30 text-white shadow-magenta' : 'border-purple-500/40 text-purple-300'}`}>
            <Zap size={14} /> HYPE
          </button>
          <div className="hidden xl:block">
            <Magnet><a href={LINKS.kick} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 rounded-xl bg-gradient-to-r from-violet to-magenta px-5 py-2 text-sm font-bold text-white shadow-neon"><Tv size={16} /> {KICK_TXT}</a></Magnet>
          </div>
          <button className="p-2 text-white lg:hidden" onClick={() => setOpen(!open)} aria-label="القائمة">{open ? <X /> : <Menu />}</button>
        </div>
      </nav>
      {open && (
        <div className="glass mx-auto mt-2 max-w-6xl rounded-2xl p-4 lg:hidden">
          {NAV.map(([l, h]) => <a key={h} href={h} onClick={() => setOpen(false)} className="block py-2.5 font-semibold text-purple-100">{l}</a>)}
          <a href={LINKS.kick} target="_blank" rel="noopener noreferrer" className="mt-2 block rounded-xl bg-gradient-to-r from-violet to-magenta py-2.5 text-center font-bold text-white">{KICK_TXT}</a>
        </div>
      )}
    </header>
  )
}
