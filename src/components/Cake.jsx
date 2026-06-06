import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { bigCelebration } from '../lib/celebrate'

/* A single candle with a flickering flame + glow, or a smoke puff when out */
function Candle({ x, color, lit }) {
  return (
    <div className="absolute bottom-full" style={{ left: x, transform: 'translateX(-50%)' }}>
      <div className="relative flex flex-col items-center">
        <AnimatePresence>
          {lit ? (
            <motion.div
              key="flame"
              initial={{ scale: 0, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0, opacity: 0 }}
              className="relative mb-[1px]"
            >
              {/* glow halo */}
              <div
                className="flame-glow absolute left-1/2 top-1/2 h-7 w-7 -translate-x-1/2 -translate-y-1/2 rounded-full blur-md"
                style={{ background: 'radial-gradient(circle, rgba(255,206,107,0.95), transparent 70%)' }}
              />
              {/* flame */}
              <div
                className="flame relative h-5 w-3 rounded-full"
                style={{
                  background: 'linear-gradient(to top, #ff6fb5 0%, #ffce6b 45%, #fff6e9 100%)',
                  borderRadius: '50% 50% 50% 50% / 60% 60% 40% 40%',
                  boxShadow: '0 -2px 8px rgba(255,206,107,0.9)',
                }}
              />
            </motion.div>
          ) : (
            <motion.span
              key="smoke"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="absolute -top-6 h-4 w-4 rounded-full bg-white/40 blur-sm"
              style={{ animation: 'smoke 1.6s ease-out forwards' }}
            />
          )}
        </AnimatePresence>

        {/* wick */}
        <div className="h-1 w-[2px] bg-night/70" />
        {/* candle stick (striped) */}
        <div
          className="h-9 w-2 rounded-sm"
          style={{
            background: `repeating-linear-gradient(45deg, ${color}, ${color} 5px, #fff6e9 5px, #fff6e9 10px)`,
            boxShadow: 'inset -2px 0 2px rgba(0,0,0,0.2)',
          }}
        />
      </div>
    </div>
  )
}

export default function Cake() {
  const [lit, setLit] = useState(true)
  const candleColors = ['#ff6fb5', '#b388ff', '#6be3c9', '#ffce6b', '#ff6fb5']
  // evenly spaced candle x-positions across the top tier
  const positions = ['18%', '34%', '50%', '66%', '82%']

  function blowOut() {
    if (!lit) {
      // re-light on second tap
      setLit(true)
      return
    }
    setLit(false)
    bigCelebration()
  }

  return (
    <div className="flex flex-col items-center gap-4 select-none">
      <motion.button
        type="button"
        onClick={blowOut}
        aria-label={lit ? 'Blow out the candles' : 'Re-light the candles'}
        className="anim-bob relative cursor-pointer outline-none"
        whileTap={{ scale: 0.96 }}
        style={{ width: 240, height: 220 }}
      >
        {/* soft floor glow */}
        <div
          className="absolute bottom-2 left-1/2 h-10 w-56 -translate-x-1/2 rounded-full blur-xl"
          style={{ background: 'radial-gradient(ellipse, rgba(255,111,181,0.5), transparent 70%)' }}
        />

        {/* ── Top tier (with candles) ── */}
        <div className="absolute left-1/2 top-[34px] w-[150px] -translate-x-1/2">
          {positions.map((x, i) => (
            <Candle key={i} x={x} color={candleColors[i]} lit={lit} />
          ))}
          {/* tier body */}
          <div
            className="relative h-[58px] rounded-t-2xl rounded-b-md"
            style={{
              background: 'linear-gradient(180deg, #ffe1f0 0%, #ff9ecb 100%)',
              boxShadow: 'inset 0 -8px 12px rgba(0,0,0,0.12)',
            }}
          >
            {/* frosting drip */}
            <Frosting color="#fff6e9" />
            {/* sprinkles */}
            <Sprinkles seed={1} />
          </div>
        </div>

        {/* ── Middle tier ── */}
        <div className="absolute left-1/2 top-[120px] w-[200px] -translate-x-1/2">
          <div
            className="relative h-[60px] rounded-t-xl rounded-b-md"
            style={{
              background: 'linear-gradient(180deg, #cdb6ff 0%, #9b78ff 100%)',
              boxShadow: 'inset 0 -8px 12px rgba(0,0,0,0.15)',
            }}
          >
            <Frosting color="#ffce6b" />
            <Sprinkles seed={2} />
          </div>
        </div>

        {/* ── Plate ── */}
        <div className="absolute left-1/2 top-[182px] h-3 w-[230px] -translate-x-1/2 rounded-full bg-cream/80 shadow-[0_10px_30px_-6px_rgba(0,0,0,0.6)]" />
      </motion.button>

      <motion.p
        key={lit ? 'lit' : 'out'}
        initial={{ opacity: 0, y: 6 }}
        animate={{ opacity: 1, y: 0 }}
        className="font-hand text-xl text-cream/70"
      >
        {lit ? 'psst — tap the cake & make a wish ✨' : 'wish made. see you there 💫'}
      </motion.p>
    </div>
  )
}

/* Drippy frosting along the top edge */
function Frosting({ color }) {
  return (
    <div className="absolute -top-2 left-0 right-0 flex justify-between px-1">
      {Array.from({ length: 7 }).map((_, i) => (
        <span
          key={i}
          className="block rounded-b-full"
          style={{
            width: '14%',
            height: 10 + (i % 3) * 6,
            background: color,
            boxShadow: 'inset 0 -3px 4px rgba(0,0,0,0.1)',
          }}
        />
      ))}
    </div>
  )
}

/* Scattered sprinkles */
function Sprinkles({ seed = 0 }) {
  const dots = [
    ['20%', '40%', '#ffce6b'],
    ['38%', '62%', '#6be3c9'],
    ['55%', '36%', '#fff6e9'],
    ['70%', '58%', '#ff6fb5'],
    ['85%', '44%', '#b388ff'],
    ['30%', '75%', '#fff6e9'],
    ['62%', '78%', '#ffce6b'],
  ]
  return (
    <>
      {dots.map(([left, top, c], i) => (
        <span
          key={i}
          className="absolute h-[6px] w-[3px] rounded-full"
          style={{
            left,
            top,
            background: c,
            transform: `rotate(${(i * 47 + seed * 30) % 180}deg)`,
          }}
        />
      ))}
    </>
  )
}
