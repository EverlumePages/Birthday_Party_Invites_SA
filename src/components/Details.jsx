import { CalendarDays, MapPin, Shirt, Car, Users, Baby, ArrowUpRight } from 'lucide-react'
import { party } from '../data/party'
import Reveal from './Reveal'
import TiltCard from './TiltCard'

export default function Details() {
  const { venue, dressCode, details } = party

  return (
    <section id="details" className="relative px-6 py-24">
      <div className="mx-auto max-w-6xl">
        <Reveal>
          <p className="mb-3 text-center text-sm font-semibold uppercase tracking-[0.35em] text-gold">
            The essentials
          </p>
          <h2 className="mb-14 text-center font-display text-4xl font-light sm:text-5xl">
            Everything you need to <span className="text-gradient italic">show up & glow</span>
          </h2>
        </Reveal>

        <div className="grid gap-5 md:grid-cols-2">
          {/* When */}
          <Reveal>
            <TiltCard className="glass h-full p-8">
              <Icon><CalendarDays /></Icon>
              <h3 className="mt-5 font-display text-2xl">When</h3>
              <p className="mt-2 text-lg text-cream/85">{party.dateLabel}</p>
              <p className="text-cream/70">{party.timeLabel}</p>
            </TiltCard>
          </Reveal>

          {/* Where */}
          <Reveal delay={0.08}>
            <TiltCard className="glass h-full p-8">
              <Icon><MapPin /></Icon>
              <h3 className="mt-5 font-display text-2xl">Where</h3>
              <p className="mt-2 text-lg text-cream/85">{venue.name}</p>
              <p className="text-cream/70">{venue.address}, {venue.city}</p>
              <p className="mt-2 font-hand text-lg text-mint">{venue.note}</p>
              <a
                href={venue.mapsUrl}
                target="_blank"
                rel="noreferrer"
                className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-coral transition hover:gap-2"
              >
                Open directions <ArrowUpRight className="h-4 w-4" />
              </a>
            </TiltCard>
          </Reveal>

          {/* Dress code */}
          <Reveal delay={0.16}>
            <TiltCard className="glass h-full p-8">
              <Icon><Shirt /></Icon>
              <h3 className="mt-5 font-display text-2xl">Dress code</h3>
              <p className="mt-2 text-lg text-cream/85">{dressCode.title}</p>
              <p className="text-cream/70">{dressCode.detail}</p>
            </TiltCard>
          </Reveal>

          {/* Good to know */}
          <Reveal delay={0.24}>
            <TiltCard className="glass h-full p-8">
              <Icon><Car /></Icon>
              <h3 className="mt-5 font-display text-2xl">Good to know</h3>
              <ul className="mt-3 space-y-2 text-cream/80">
                <li className="flex items-start gap-2"><Car className="mt-0.5 h-4 w-4 shrink-0 text-lavender" />{details.parking}</li>
                <li className="flex items-start gap-2">
                  <Users className="mt-0.5 h-4 w-4 shrink-0 text-lavender" />
                  {details.plusOnes ? 'Plus-ones are welcome — tell us in the RSVP.' : 'This one is just for you, no plus-ones.'}
                </li>
                <li className="flex items-start gap-2">
                  <Baby className="mt-0.5 h-4 w-4 shrink-0 text-lavender" />
                  {details.kidsWelcome ? 'Little ones welcome.' : 'A grown-ups-only evening, please.'}
                </li>
              </ul>
            </TiltCard>
          </Reveal>
        </div>
      </div>
    </section>
  )
}

function Icon({ children }) {
  return (
    <div
      className="flex h-12 w-12 items-center justify-center rounded-2xl text-night"
      style={{ background: 'linear-gradient(135deg,#ffce6b,#ff6fb5)' }}
    >
      {children}
    </div>
  )
}
