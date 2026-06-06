import { motion } from 'framer-motion'
import { CalendarDays, CalendarPlus, ChevronDown, PartyPopper } from 'lucide-react'
import { party } from '../data/party'
import Cake from './Cake'

/* Build a Google Calendar "add event" URL straight from the config */
function calendarUrl() {
  const start = new Date(party.dateISO)
  const end = new Date(start.getTime() + 5 * 60 * 60 * 1000) // assume ~5h
  const fmt = (d) => d.toISOString().replace(/[-:]/g, '').split('.')[0] + 'Z'
  const params = new URLSearchParams({
    action: 'TEMPLATE',
    text: `${party.celebrant}'s ${party.turningAge}th Birthday — Midnight Magic`,
    dates: `${fmt(start)}/${fmt(end)}`,
    details: `You're invited! ${party.venue.note}`,
    location: `${party.venue.name}, ${party.venue.address}, ${party.venue.city}`,
  })
  return `https://calendar.google.com/calendar/render?${params.toString()}`
}

const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.12, delayChildren: 0.2 } },
}
const item = {
  hidden: { opacity: 0, y: 28, filter: 'blur(8px)' },
  show: { opacity: 1, y: 0, filter: 'blur(0px)', transition: { duration: 0.8, ease: [0.22, 1, 0.36, 1] } },
}

export default function Hero() {
  const go = (id) => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })

  return (
    <section className="relative flex min-h-[100svh] items-center justify-center px-6 pt-24 pb-16">
      <div className="grid w-full max-w-6xl items-center gap-10 lg:grid-cols-2">
        {/* ── Left: words ── */}
        <motion.div variants={container} initial="hidden" animate="show" className="text-center lg:text-left">
          {party.details.secret && (
            <motion.div
              variants={item}
              className="mb-5 inline-block rounded-full border border-coral/40 bg-coral/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.2em] text-coral"
            >
              🤫 Shhh — it's a surprise
            </motion.div>
          )}

          <motion.p
            variants={item}
            className="mb-3 flex items-center justify-center gap-2 text-sm font-semibold uppercase tracking-[0.35em] text-mint lg:justify-start"
          >
            <PartyPopper className="h-4 w-4" /> You're Invited
          </motion.p>

          <motion.h1
            variants={item}
            className="font-display text-5xl font-light leading-[0.95] tracking-tight sm:text-6xl md:text-7xl"
          >
            <span className="block italic text-cream/90">Midnight</span>
            <span className="text-gradient block font-semibold">Magic</span>
          </motion.h1>

          <motion.p variants={item} className="mx-auto mt-6 max-w-md text-lg text-cream/75 lg:mx-0">
            <span className="font-display text-2xl text-cream">{party.celebrant}</span> {party.tagline}
          </motion.p>

          <motion.div variants={item} className="mt-8 flex flex-wrap items-center justify-center gap-4 lg:justify-start">
            {/* Save-the-date plate — informational, not a call-to-action */}
            <div className="glass flex items-center gap-3 rounded-2xl px-5 py-3">
              <span
                className="flex h-11 w-11 items-center justify-center rounded-xl text-night"
                style={{ background: 'linear-gradient(135deg,#ffce6b,#ff6fb5)' }}
              >
                <CalendarDays className="h-5 w-5" />
              </span>
              <div className="text-left leading-tight">
                <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-cream/55">
                  Save the date
                </p>
                <p className="font-display text-lg text-cream">
                  {party.dateLabel} · {party.timeLabel}
                </p>
              </div>
            </div>

            <a
              href={calendarUrl()}
              target="_blank"
              rel="noreferrer"
              className="flex items-center gap-2 rounded-full border border-white/20 px-6 py-3.5 font-medium text-cream/90 transition hover:border-white/50 hover:bg-white/5"
            >
              <CalendarPlus className="h-4 w-4" /> Add to calendar
            </a>
          </motion.div>

          <motion.p variants={item} className="mt-6 font-hand text-xl text-cream/60">
            {party.hostedBy}
          </motion.p>
        </motion.div>

        {/* ── Right: the cake ── */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8, y: 30 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.5, ease: [0.22, 1, 0.36, 1] }}
          className="flex justify-center"
        >
          <Cake />
        </motion.div>
      </div>

      {/* scroll cue */}
      <motion.button
        onClick={() => go('when')}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.4 }}
        className="absolute bottom-6 left-1/2 -translate-x-1/2 text-cream/50"
        aria-label="Scroll down"
      >
        <motion.span animate={{ y: [0, 8, 0] }} transition={{ duration: 1.8, repeat: Infinity }} className="block">
          <ChevronDown className="h-7 w-7" />
        </motion.span>
      </motion.button>
    </section>
  )
}
