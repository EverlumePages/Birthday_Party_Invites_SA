import { useEffect } from 'react'
import { motion, useScroll, useSpring } from 'framer-motion'
import Background from './components/Background'
import Hero from './components/Hero'
import Countdown from './components/Countdown'
import Marquee from './components/Marquee'
import Details from './components/Details'
import Schedule from './components/Schedule'
import Gifts from './components/Gifts'
import RSVP from './components/RSVP'
import Footer from './components/Footer'
import { party } from './data/party'

export default function App() {
  const { scrollYProgress } = useScroll()
  const progress = useSpring(scrollYProgress, { stiffness: 120, damping: 30, restDelta: 0.001 })

  useEffect(() => {
    document.title = `${party.celebrant}'s ${party.turningAge}th — You're Invited ✦`
  }, [])

  return (
    <>
      <Background />

      {/* scroll progress bar */}
      <motion.div
        className="fixed inset-x-0 top-0 z-[60] h-1 origin-left"
        style={{
          scaleX: progress,
          background: 'linear-gradient(90deg,#ffce6b,#ff6fb5,#b388ff,#6be3c9)',
        }}
      />

      <main className="relative z-10">
        <Hero />
        <Countdown />
        <Marquee />
        <Details />
        <Schedule />
        <Gifts />
        <RSVP />
        <Footer />
      </main>
    </>
  )
}
