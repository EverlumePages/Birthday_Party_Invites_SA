import { AnimatePresence, motion } from 'framer-motion'
import { useCountdown } from '../hooks/useCountdown'
import { party } from '../data/party'
import Reveal from './Reveal'

function Unit({ value, label }) {
  const display = String(value).padStart(2, '0')
  return (
    <div className="glass flex w-[78px] flex-col items-center rounded-2xl px-2 py-4 sm:w-[110px] sm:py-6">
      <div className="relative h-10 overflow-hidden sm:h-14">
        <AnimatePresence mode="popLayout">
          <motion.span
            key={display}
            initial={{ y: '100%', opacity: 0 }}
            animate={{ y: '0%', opacity: 1 }}
            exit={{ y: '-100%', opacity: 0 }}
            transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
            className="text-gradient block font-display text-4xl font-semibold tabular-nums sm:text-6xl"
          >
            {display}
          </motion.span>
        </AnimatePresence>
      </div>
      <span className="mt-2 text-[10px] uppercase tracking-[0.25em] text-cream/55 sm:text-xs">{label}</span>
    </div>
  )
}

export default function Countdown() {
  const { days, hours, minutes, seconds, isPast } = useCountdown(party.dateISO)

  return (
    <section id="when" className="relative px-6 py-24">
      <div className="mx-auto max-w-4xl text-center">
        <Reveal>
          <p className="mb-3 text-sm font-semibold uppercase tracking-[0.35em] text-lavender">
            {isPast ? 'It happened' : 'The wait begins'}
          </p>
          <h2 className="font-display text-4xl font-light sm:text-5xl">
            {isPast ? 'Hope you danced 💫' : 'Counting down to the magic'}
          </h2>
        </Reveal>

        {!isPast && (
          <Reveal delay={0.15}>
            <div className="mt-10 flex items-center justify-center gap-2 sm:gap-4">
              <Unit value={days} label="Days" />
              <Unit value={hours} label="Hours" />
              <Unit value={minutes} label="Minutes" />
              <Unit value={seconds} label="Seconds" />
            </div>
          </Reveal>
        )}

        <Reveal delay={0.25}>
          <p className="mt-8 font-display text-xl text-cream/80">
            {party.dateLabel} · {party.timeLabel}
          </p>
        </Reveal>
      </div>
    </section>
  )
}
