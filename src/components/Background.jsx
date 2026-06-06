import { useMemo } from 'react'

/* Deterministic-ish random helpers so SSR/first paint is stable enough */
const rand = (min, max) => Math.random() * (max - min) + min

function Stars({ count = 70 }) {
  const stars = useMemo(
    () =>
      Array.from({ length: count }, (_, i) => ({
        id: i,
        top: rand(0, 100),
        left: rand(0, 100),
        size: rand(1, 3),
        delay: rand(0, 4),
        dur: rand(2.5, 6),
      })),
    [count]
  )

  return (
    <div className="pointer-events-none absolute inset-0">
      {stars.map((s) => (
        <span
          key={s.id}
          className="anim-twinkle absolute rounded-full bg-cream"
          style={{
            top: `${s.top}%`,
            left: `${s.left}%`,
            width: s.size,
            height: s.size,
            animationDelay: `${s.delay}s`,
            animationDuration: `${s.dur}s`,
            boxShadow: '0 0 6px rgba(255,246,233,0.8)',
          }}
        />
      ))}
    </div>
  )
}

function Balloons({ count = 9 }) {
  const colors = ['#FF6FB5', '#B388FF', '#6BE3C9', '#FFCE6B', '#FFF6E9']
  const balloons = useMemo(
    () =>
      Array.from({ length: count }, (_, i) => ({
        id: i,
        left: rand(2, 96),
        size: rand(34, 64),
        delay: rand(0, 18),
        dur: rand(16, 30),
        color: colors[i % colors.length],
        sway: rand(-18, 18),
      })),
    [count]
  )

  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden">
      {balloons.map((b) => (
        <div
          key={b.id}
          className="absolute bottom-0"
          style={{
            left: `${b.left}%`,
            animation: `float-up ${b.dur}s linear ${b.delay}s infinite`,
          }}
        >
          <div style={{ transform: `translateX(${b.sway}px)` }}>
            {/* balloon body */}
            <div
              className="relative rounded-[50%]"
              style={{
                width: b.size,
                height: b.size * 1.22,
                background: `radial-gradient(circle at 32% 28%, rgba(255,255,255,0.85), ${b.color} 55%, rgba(0,0,0,0.15))`,
                boxShadow: `0 0 26px -4px ${b.color}`,
              }}
            >
              {/* knot */}
              <div
                className="absolute left-1/2 -translate-x-1/2"
                style={{
                  bottom: -5,
                  width: 8,
                  height: 8,
                  background: b.color,
                  clipPath: 'polygon(50% 0, 100% 100%, 0 100%)',
                }}
              />
            </div>
            {/* string */}
            <svg
              width="40"
              height="80"
              className="mx-auto"
              style={{ marginTop: 2 }}
              aria-hidden
            >
              <path
                d="M20 0 Q 32 28 18 44 Q 6 62 22 80"
                stroke="rgba(255,255,255,0.25)"
                strokeWidth="1"
                fill="none"
              />
            </svg>
          </div>
        </div>
      ))}
    </div>
  )
}

export default function Background() {
  return (
    <div className="fixed inset-0 -z-10 overflow-hidden bg-night">
      {/* base vertical gradient */}
      <div
        className="absolute inset-0"
        style={{
          background:
            'linear-gradient(180deg, #0b0420 0%, #160833 45%, #1c0938 75%, #0b0420 100%)',
        }}
      />

      {/* aurora blobs */}
      <div
        className="anim-aurora absolute -top-32 -left-24 h-[42rem] w-[42rem] rounded-full blur-[90px]"
        style={{ background: 'radial-gradient(circle, rgba(255,111,181,0.45), transparent 60%)' }}
      />
      <div
        className="anim-aurora absolute top-1/3 -right-32 h-[40rem] w-[40rem] rounded-full blur-[90px]"
        style={{
          background: 'radial-gradient(circle, rgba(179,136,255,0.4), transparent 60%)',
          animationDelay: '-7s',
        }}
      />
      <div
        className="anim-aurora absolute -bottom-40 left-1/4 h-[38rem] w-[38rem] rounded-full blur-[100px]"
        style={{
          background: 'radial-gradient(circle, rgba(107,227,201,0.3), transparent 60%)',
          animationDelay: '-14s',
        }}
      />

      <Stars />
      <Balloons />

      {/* subtle grain / vignette */}
      <div
        className="absolute inset-0"
        style={{ boxShadow: 'inset 0 0 220px 60px rgba(0,0,0,0.55)' }}
      />
    </div>
  )
}
