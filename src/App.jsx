import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Particles, VelocityMarquee } from './components/fx'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import Channels from './components/Channels'
import Videos from './components/Videos'
import Stickers from './components/Stickers'
import FanPass from './components/FanPass'
import Quiz from './components/Quiz'
import CursorTrail from './components/CursorTrail'
import Footer from './components/Footer'
import { HYPE } from './data'

export default function App() {
  const [od, setOd] = useState(false)
  return (
    <div className={od ? 'od' : ''}>
      <Particles overdrive={od} />
      <CursorTrail />
      <div className="cyber-grid pointer-events-none fixed inset-0 z-0" />
      {od && <div className="hype-frame pointer-events-none fixed inset-0 z-40" aria-hidden />}
      <AnimatePresence>
        {od && (
          <motion.div initial={{ opacity: 0, y: -30, scale: .8 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, y: -30 }}
            className="pointer-events-none fixed inset-x-0 top-24 z-50 flex justify-center" aria-live="polite">
            <span className="rounded-full bg-gradient-to-r from-violet to-magenta px-6 py-2 font-display text-sm font-black tracking-widest text-white shadow-magenta">⚡ HYPE MODE ⚡</span>
          </motion.div>
        )}
      </AnimatePresence>
      <Navbar od={od} setOd={setOd} />
      <main className="relative z-10">
        <Hero />
        <VelocityMarquee items={HYPE} />
        <Channels />
        <Videos />
        <Stickers />
        <FanPass />
        <Quiz />
      </main>
      <Footer />
    </div>
  )
}
