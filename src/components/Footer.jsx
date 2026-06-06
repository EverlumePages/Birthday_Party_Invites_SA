import { party } from '../data/party'
import { burst } from '../lib/celebrate'

export default function Footer() {
  return (
    <footer className="relative px-6 pb-12 pt-16 text-center">
      <button
        onClick={(e) => burst(e.clientX / window.innerWidth, e.clientY / window.innerHeight)}
        className="font-display text-3xl transition hover:scale-110"
        aria-label="Throw confetti"
      >
        ✦
      </button>
      <p className="mt-4 font-hand text-2xl text-cream/70">
        Can't wait to celebrate with you
      </p>
      <p className="mt-2 text-sm text-cream/40">
        {party.celebrant}'s {party.turningAge}th · {party.dateLabel} · {party.venue.name}
      </p>
      <p className="mt-6 text-xs text-cream/30">
        Made with love &amp; a little stardust. {party.hostedBy}.
      </p>
    </footer>
  )
}
