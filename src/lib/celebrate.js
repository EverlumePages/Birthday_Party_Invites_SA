import confetti from 'canvas-confetti'

const PALETTE = ['#FFCE6B', '#FF6FB5', '#B388FF', '#6BE3C9', '#FFF6E9']

/** A quick burst from a point (x, y are 0..1 of the viewport). */
export function burst(x = 0.5, y = 0.5) {
  confetti({
    particleCount: 60,
    spread: 70,
    startVelocity: 38,
    origin: { x, y },
    colors: PALETTE,
    scalar: 0.9,
    ticks: 180,
  })
}

/** The full celebration — fireworks from both sides + a rain. */
export function bigCelebration(duration = 2200) {
  const end = Date.now() + duration

  ;(function frame() {
    confetti({
      particleCount: 5,
      angle: 60,
      spread: 60,
      startVelocity: 55,
      origin: { x: 0, y: 0.7 },
      colors: PALETTE,
    })
    confetti({
      particleCount: 5,
      angle: 120,
      spread: 60,
      startVelocity: 55,
      origin: { x: 1, y: 0.7 },
      colors: PALETTE,
    })
    if (Date.now() < end) requestAnimationFrame(frame)
  })()

  // A gentle golden rain from the top
  confetti({
    particleCount: 120,
    spread: 120,
    startVelocity: 30,
    origin: { x: 0.5, y: -0.1 },
    colors: PALETTE,
    gravity: 0.7,
    scalar: 1.1,
    ticks: 260,
  })
}

export default { burst, bigCelebration }
