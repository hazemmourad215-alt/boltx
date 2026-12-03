import { useState } from 'react'
import { Trophy, Flame, Sparkles, Gamepad2, Play } from 'lucide-react'
import { TiltedCard, SpotlightCard, ShinyText } from './fx'
import { VIDEOS } from '../data'

const ICONS = { Trophy, Flame, Sparkles, Gamepad2 }

function Thumb({ id, icon }) {
  const [bad, setBad] = useState(false)
  const Icon = ICONS[icon]
  return (
    <div className="relative flex aspect-video items-center justify-center overflow-hidden bg-gradient-to-br from-violet/50 via-midnight to-magenta/30">
      {id && !bad ? <img src={`https://img.youtube.com/vi/${id}/hqdefault.jpg`} alt="" loading="lazy" onError={() => setBad(true)} className="absolute inset-0 h-full w-full object-cover" />
        : <Icon size={56} className="text-white drop-shadow-[0_0_18px_#D946EF]" />}
      <span className="absolute flex h-14 w-14 items-center justify-center rounded-full bg-obsidian/70 text-white opacity-0 shadow-magenta backdrop-blur transition group-hover:opacity-100" style={{ transform: 'translateZ(50px)' }}><Play fill="currentColor" /></span>
    </div>
  )
}

export default function Videos() {
  return (
    <section id="videos" className="mx-auto max-w-7xl scroll-mt-24 px-5 py-24">
      <h2 className="font-arabic text-4xl font-black text-white md:text-5xl">أهم الفيديوهات <ShinyText>والسلاسل</ShinyText></h2>
      <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {VIDEOS.map((v) => (
          <TiltedCard key={v.t} max={14}>
            <a href={v.url} target="_blank" rel="noopener noreferrer" className="group block h-full">
              <SpotlightCard className="h-full transition hover:shadow-magenta">
                <Thumb id={v.id} icon={v.icon} />
                <div className="p-5">
                  <h3 className="font-arabic text-lg font-black leading-snug text-white">{v.t}</h3>
                  <p className="mt-2 text-sm text-neon">{v.d}</p>
                </div>
              </SpotlightCard>
            </a>
          </TiltedCard>
        ))}
      </div>
    </section>
  )
}
