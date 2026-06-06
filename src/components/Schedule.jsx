import { motion } from 'framer-motion'
import { Sparkles, UtensilsCrossed, Cake, Disc3, Clock } from 'lucide-react'
import { party } from '../data/party'
import Reveal from './Reveal'

const ICONS = { Sparkles, UtensilsCrossed, Cake, Disc3 }

export default function Schedule() {
  return (
    <section id="schedule" className="relative px-6 py-24">
      <div className="mx-auto max-w-2xl">
        <Reveal>
          <p className="mb-3 text-center text-sm font-semibold uppercase tracking-[0.35em] text-mint">
            How the night unfolds
          </p>
          <h2 className="mb-16 text-center font-display text-4xl font-light sm:text-5xl">
            A timeline <span className="text-gradient italic">to remember</span>
          </h2>
        </Reveal>

        <div className="relative">
          {/* faint full-height track */}
          <div className="absolute bottom-8 left-7 top-6 w-[2px] -translate-x-1/2 bg-white/10 sm:left-8" />
          {/* animated gradient spine that draws in on scroll */}
          <motion.div
            className="absolute bottom-8 left-7 top-6 w-[2px] -translate-x-1/2 origin-top sm:left-8"
            style={{ background: 'linear-gradient(#ffce6b,#ff6fb5,#b388ff,#6be3c9)' }}
            initial={{ scaleY: 0 }}
            whileInView={{ scaleY: 1 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 1.4, ease: 'easeInOut' }}
          />

          <ul className="space-y-6">
            {party.schedule.map((item, i) => {
              const I = ICONS[item.icon] || Clock
              return (
                <li key={i} className="relative flex items-stretch gap-5 sm:gap-7">
                  {/* node on the spine */}
                  <div className="relative z-10 flex w-14 shrink-0 justify-center sm:w-16">
                    <div className="relative h-14 w-14">
                      <span className="absolute inset-0 rounded-full bg-coral/40 blur-md" />
                      <span
                        className="relative flex h-14 w-14 items-center justify-center rounded-full text-night shadow-lg"
                        style={{ background: 'linear-gradient(135deg,#ffce6b,#ff6fb5)' }}
                      >
                        <I className="h-6 w-6" />
                      </span>
                    </div>
                  </div>

                  {/* card */}
                  <div className="min-w-0 flex-1 pb-2">
                    <Reveal delay={i * 0.05}>
                      <div className="glass rounded-2xl p-5 sm:p-6">
                        <span className="inline-block rounded-full bg-gold/15 px-3 py-1 text-xs font-semibold tracking-wide text-gold whitespace-nowrap">
                          {item.time}
                        </span>
                        <h3 className="mt-3 font-display text-xl sm:text-2xl">{item.title}</h3>
                        <p className="mt-1.5 text-sm leading-relaxed text-cream/70 sm:text-base">
                          {item.desc}
                        </p>
                      </div>
                    </Reveal>
                  </div>
                </li>
              )
            })}
          </ul>
        </div>
      </div>
    </section>
  )
}
