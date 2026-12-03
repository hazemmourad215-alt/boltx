import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Check, X, RotateCcw, ArrowLeft } from 'lucide-react'
import { SpotlightCard, ShinyText } from './fx'
import { QUIZ, RANKS } from '../data'
import { SFX } from '../sfx'

export default function Quiz() {
  const [i, setI] = useState(0)
  const [pick, setPick] = useState(null)
  const [score, setScore] = useState(0)
  const [done, setDone] = useState(false)
  const q = QUIZ[i]
  const rank = RANKS.find((r) => score >= r.min)

  const choose = (k) => {
    if (pick !== null) return
    const ok = k === q.a
    setPick(k); if (ok) setScore((s) => s + 1)
    try { SFX[ok ? 'coin' : 'wrong']() } catch {}
  }
  const next = () => (i === QUIZ.length - 1 ? (setDone(true), score === QUIZ.length && SFX.fanfare()) : (setI(i + 1), setPick(null)))
  const reset = () => { setI(0); setPick(null); setScore(0); setDone(false) }

  const state = (k) => (pick === null ? 'idle' : k === q.a ? 'right' : k === pick ? 'wrong' : 'dim')
  const cls = {
    idle: 'border-purple-500/30 hover:border-fuchsia-400 hover:bg-purple-900/30',
    right: 'border-fuchsia-300 bg-magenta/25 text-white shadow-magenta',
    wrong: 'border-red-400/70 bg-red-950/40 text-red-100',
    dim: 'border-purple-500/10 opacity-40',
  }

  return (
    <section id="quiz" className="mx-auto max-w-3xl scroll-mt-24 px-5 py-24">
      <h2 className="text-center font-arabic text-4xl font-black text-white md:text-5xl">تحدي معلوماتك عن <ShinyText>بولتكس</ShinyText></h2>
      <SpotlightCard className="mt-10 p-6 md:p-10">
        <AnimatePresence mode="wait">
          {!done ? (
            <motion.div key={i} initial={{ opacity: 0, x: -30 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: 30 }}>
              <div className="mb-6 flex items-center gap-3 text-sm font-bold text-purple-300">
                <span>{i + 1} / {QUIZ.length}</span>
                <div className="h-1.5 flex-1 overflow-hidden rounded bg-purple-950">
                  <motion.div className="h-full origin-right bg-gradient-to-l from-violet to-magenta" animate={{ scaleX: (i + (pick !== null ? 1 : 0)) / QUIZ.length }} style={{ originX: 1 }} transition={{ duration: .5 }} />
                </div>
              </div>
              <h3 className="font-arabic text-xl font-black leading-snug text-white md:text-2xl">{q.q}</h3>
              <div className="mt-6 grid gap-3 sm:grid-cols-2">
                {q.o.map((o, k) => {
                  const s = state(k)
                  return (
                    <motion.button key={k} onClick={() => choose(k)} disabled={pick !== null}
                      animate={s === 'right' ? { scale: [1, 1.05, 1] } : s === 'wrong' ? { x: [0, -9, 9, -6, 6, 0] } : {}} transition={{ duration: .45 }}
                      className={`flex items-center justify-between gap-3 rounded-xl border px-5 py-4 text-start font-bold text-purple-100 transition-colors ${cls[s]}`}>
                      <span dir="auto">{o}</span>
                      {s === 'right' && <Check className="shrink-0 text-fuchsia-200" size={20} />}
                      {s === 'wrong' && <X className="shrink-0 text-red-300" size={20} />}
                    </motion.button>
                  )
                })}
              </div>
              <div className="mt-6 h-12 text-start">
                {pick !== null && (
                  <motion.button initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} onClick={next}
                    className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-violet to-magenta px-6 py-2.5 font-bold text-white shadow-neon">
                    {i === QUIZ.length - 1 ? 'شوف رتبتك' : 'السؤال الجاي'} <ArrowLeft size={16} />
                  </motion.button>
                )}
              </div>
            </motion.div>
          ) : (
            <motion.div key="done" initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="text-center">
              <p className="font-bold text-purple-300">نتيجتك: {score} من {QUIZ.length}</p>
              <motion.div initial={{ scale: 0, rotate: -40 }} animate={{ scale: 1, rotate: 0 }} transition={{ type: 'spring', stiffness: 140, damping: 10 }}
                className="mx-auto mt-6 flex h-36 w-36 items-center justify-center rounded-full border-4 border-fuchsia-400 bg-gradient-to-br from-violet/60 to-magenta/40 text-6xl shadow-magenta">{rank.e}</motion.div>
              <motion.h3 initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: .3 }} className="mt-6 font-arabic text-3xl font-black text-white [text-shadow:0_0_24px_#D946EF] md:text-4xl">{rank.t} {rank.e}</motion.h3>
              <p className="mt-2 text-purple-200/80">{rank.d}</p>
              <button onClick={reset} className="mt-8 inline-flex items-center gap-2 rounded-xl border border-fuchsia-400/60 px-6 py-3 font-bold text-white transition hover:bg-magenta/30"><RotateCcw size={16} /> العب تاني</button>
            </motion.div>
          )}
        </AnimatePresence>
      </SpotlightCard>
    </section>
  )
}
