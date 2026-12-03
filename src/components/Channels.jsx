import { Youtube, Tv, Zap, ExternalLink } from 'lucide-react'
import { SpotlightCard, ShinyText, Magnet } from './fx'
import { LINKS } from '../data'

const CH = [
  { n: '3li Boltx', tag: 'القناة الأساسية', stat: '2.13M+', unit: 'مشترك', d: 'فيديوهات وسلاسل وتحديات من أقوى محتوى الجيمنج العربي.', url: LINKS.yt, Icon: Youtube },
  { n: 'LiveBoltx', tag: 'ملخصات البث المباشر', stat: '670K+', unit: 'مشترك', d: 'أفضل لحظات وكليبات الستريمات في مكان واحد.', url: LINKS.live, Icon: Zap },
  { n: 'Kick · 3li_boltx', tag: 'البث المباشر', stat: 'LIVE', unit: 'ستريمات يومية', d: 'ادخل الشات وشارك البث مباشرة مع بولتكس والسكواد.', url: LINKS.kick, Icon: Tv, id: 'stream' },
]

export default function Channels() {
  return (
    <section id="channels" className="mx-auto max-w-7xl scroll-mt-24 px-5 py-28">
      <h2 className="font-arabic text-4xl font-black text-white md:text-5xl">قنوات <ShinyText>بولتكس</ShinyText> الرسمية</h2>
      <div className="mt-12 grid gap-5 md:grid-cols-3">
        {CH.map(({ n, tag, stat, unit, d, url, Icon, id }) => (
          <div key={n} id={id} className="scroll-mt-28">
            <SpotlightCard className="flex h-full flex-col p-7">
              <Icon size={34} className="mb-4 text-magenta drop-shadow-[0_0_10px_#D946EF]" />
              <h3 className="font-display text-xl font-black text-white" dir="ltr">{n}</h3>
              <p className="text-sm font-semibold text-neon">{tag}</p>
              <div className="my-5 flex items-baseline gap-2"><span className="font-display text-4xl font-black text-white">{stat}</span><span className="text-sm text-purple-300">{unit}</span></div>
              <p className="flex-1 leading-relaxed text-purple-200/70">{d}</p>
              <div className="mt-6">
                <Magnet><a href={url} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 rounded-xl bg-gradient-to-r from-violet to-magenta px-6 py-2.5 text-sm font-bold text-white shadow-neon">زيارة القناة <ExternalLink size={14} /></a></Magnet>
              </div>
            </SpotlightCard>
          </div>
        ))}
      </div>
    </section>
  )
}
