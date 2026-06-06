import { Gift, ArrowUpRight } from 'lucide-react'
import { party } from '../data/party'
import Reveal from './Reveal'

export default function Gifts() {
  const { gifts } = party
  return (
    <section id="gifts" className="relative px-6 py-24">
      <div className="mx-auto max-w-3xl">
        <Reveal>
          <div className="glass relative overflow-hidden rounded-[2rem] p-10 text-center sm:p-14">
            {/* glow accents */}
            <div className="anim-spin-slow absolute -right-20 -top-20 h-64 w-64 rounded-full opacity-40 blur-2xl"
              style={{ background: 'conic-gradient(from 0deg,#ffce6b,#ff6fb5,#b388ff,#6be3c9,#ffce6b)' }} />

            <div className="relative">
              <div className="anim-bob-slow mx-auto flex h-16 w-16 items-center justify-center rounded-2xl text-night"
                style={{ background: 'linear-gradient(135deg,#6be3c9,#b388ff)' }}>
                <Gift className="h-7 w-7" />
              </div>
              <h2 className="mt-6 font-display text-3xl font-light sm:text-4xl">
                <span className="text-gradient italic">{gifts.headline}</span>
              </h2>
              <p className="mx-auto mt-4 max-w-xl text-cream/75">{gifts.detail}</p>

              {gifts.fundUrl && (
                <a
                  href={gifts.fundUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="mt-7 inline-flex items-center gap-2 rounded-full border border-white/20 px-6 py-3 font-medium transition hover:bg-white/10"
                >
                  Chip in to the Iceland fund <ArrowUpRight className="h-4 w-4" />
                </a>
              )}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
