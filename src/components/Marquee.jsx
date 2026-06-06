import { party } from '../data/party'

export default function Marquee() {
  const words = [
    'celebrate',
    `${party.celebrant} turns ${party.turningAge}`,
    'under the stars',
    'dance till dawn',
    'make a wish',
    'midnight magic',
  ]
  // duplicate so the loop is seamless
  const items = [...words, ...words]

  return (
    <div className="relative overflow-hidden border-y border-white/10 py-5">
      <div className="anim-marquee flex w-max items-center gap-8 whitespace-nowrap">
        {items.map((w, i) => (
          <span key={i} className="flex items-center gap-8">
            <span className="font-display text-2xl font-light italic text-cream/80 sm:text-3xl">{w}</span>
            <span className="text-xl text-coral">✦</span>
          </span>
        ))}
      </div>
    </div>
  )
}
