import { useEffect, useState } from 'react'

/**
 * Live countdown to a target date.
 * Returns { days, hours, minutes, seconds, isPast }.
 */
export function useCountdown(targetISO) {
  const target = new Date(targetISO).getTime()

  const calc = () => {
    const diff = target - Date.now()
    if (diff <= 0) {
      return { days: 0, hours: 0, minutes: 0, seconds: 0, isPast: true }
    }
    const sec = 1000
    const min = sec * 60
    const hr = min * 60
    const day = hr * 24
    return {
      days: Math.floor(diff / day),
      hours: Math.floor((diff % day) / hr),
      minutes: Math.floor((diff % hr) / min),
      seconds: Math.floor((diff % min) / sec),
      isPast: false,
    }
  }

  const [time, setTime] = useState(calc)

  useEffect(() => {
    const id = setInterval(() => setTime(calc()), 1000)
    return () => clearInterval(id)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [targetISO])

  return time
}

export default useCountdown
