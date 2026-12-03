import { Youtube, Tv, Sparkles } from 'lucide-react'
import { SplitText, BlurText, ShinyText, Magnet, TiltedCard } from './fx'
import { BoltLogo } from './Navbar'
import { LINKS } from '../data'

export default function Hero() {
  return (
    <section id="top" className="mx-auto grid min-h-screen max-w-7xl items-center gap-14 px-5 pb-20 pt-36 lg:grid-cols-2">
      <div className="min-w-0">
        <div className="flex flex-wrap gap-3">
          <a href={LINKS.kick} target="_blank" rel="noopener noreferrer" className="glass inline-flex items-center gap-2.5 rounded-full px-4 py-1.5 text-sm font-semibold">
            <span className="relative flex h-2.5 w-2.5"><span className="absolute h-full w-full animate-ping rounded-full bg-fuchsia-400 opacity-75" /><span className="relative h-2.5 w-2.5 rounded-full bg-magenta" /></span>
            KICK LIVE · 3li_boltx
          </a>
          <span className="glass inline-flex items-center gap-2 rounded-full px-4 py-1.5 text-sm font-black" dir="ltr"><Sparkles size={14} className="text-magenta" /><ShinyText>2.1M+ LEGENDS</ShinyText></span>
        </div>

        <h1 className="mt-6 max-w-full overflow-visible whitespace-nowrap px-2 font-display text-[clamp(2.25rem,11vw,5rem)] font-black leading-none text-white lg:text-[clamp(3rem,5.6vw,5rem)] [text-shadow:0_0_calc(var(--g)*70px)_rgba(168,85,247,.9)]" dir="ltr">
          <SplitText text="3LI BOLTX" stagger={0.06} />
        </h1>
        <p className="mt-3 font-arabic text-4xl font-black text-neon md:text-6xl"><BlurText text="علي بولتكس" /></p>
        <p className="mt-6 max-w-md text-lg leading-relaxed text-purple-200/80">ستريمات، تحديات، وسلاسل ولا أجمد. كل قنوات بولتكس وأهم فيديوهاته في مكان واحد.</p>

        <div className="mt-10 flex flex-wrap items-center gap-8">
          <Magnet><a href={LINKS.yt} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 rounded-xl bg-gradient-to-r from-violet to-magenta px-7 py-3.5 font-bold text-white shadow-magenta"><Youtube size={18} /> شاهد على YouTube</a></Magnet>
          <Magnet><a href={LINKS.kick} target="_blank" rel="noopener noreferrer" className="glass flex items-center gap-2 rounded-xl px-7 py-3.5 font-bold text-white"><Tv size={18} className="text-magenta" /> تابع على Kick</a></Magnet>
        </div>
      </div>

      {/* BOLTX VIP CARD */}
      <TiltedCard max={16} className="mx-auto w-full max-w-md animate-float">
        <div className="glass relative aspect-[1.6/1] overflow-hidden rounded-3xl border-fuchsia-500/50 bg-gradient-to-br from-violet/40 via-midnight to-magenta/30 p-6 shadow-neon">
          <div className="pointer-events-none absolute inset-y-0 -inset-x-1/2 w-1/2 animate-sheen bg-gradient-to-r from-transparent via-white/25 to-transparent [transform:skewX(-20deg)]" />
          <div className="flex items-start justify-between" style={{ transform: 'translateZ(40px)' }}>
            <div dir="ltr" className="font-display text-xs font-black tracking-[.3em] text-purple-200">BOLTX VIP CARD</div>
            <BoltLogo size={40} />
          </div>
          <div className="absolute inset-x-6 bottom-6" style={{ transform: 'translateZ(60px)' }}>
            <div className="mb-3 h-8 w-11 rounded-md bg-gradient-to-br from-yellow-200/70 to-yellow-500/50" />
            <div className="font-arabic text-3xl font-black leading-snug text-white">علي بولتكس</div>
<div className="mt-1.5 flex items-center justify-between text-xs text-purple-200" dir="ltr"><span dir="ltr" className="tracking-widest">#BX 2100000</span><span>LEGEND</span></div>
          </div>
        </div>
      </TiltedCard>
    </section>
  )
}
