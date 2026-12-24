import { useEffect, useRef, useState } from 'react'

/** Animates the number inside a value like "13" or "2005" when it scrolls into view. */
export default function CountUp({ value, duration = 1600 }) {
  const match = String(value).match(/^(\D*)(\d[\d,]*)(.*)$/)
  const target = match ? Number(match[2].replace(/,/g, '')) : 0
  // Years count up from a nearby number, so "2005" doesn't race up from zero.
  const start = target > 1000 ? target - 25 : 0
  const [n, setN] = useState(start)
  const ref = useRef(null)

  useEffect(() => {
    const el = ref.current
    if (!el || !match) return
    let raf
    const io = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return
      io.disconnect()
      const t0 = performance.now()
      const tick = (t) => {
        const p = Math.min(1, (t - t0) / duration)
        const eased = 1 - Math.pow(1 - p, 3)
        setN(Math.round(start + (target - start) * eased))
        if (p < 1) raf = requestAnimationFrame(tick)
      }
      raf = requestAnimationFrame(tick)
    })
    io.observe(el)
    return () => {
      io.disconnect()
      cancelAnimationFrame(raf)
    }
  }, [target, start, duration, match])

  if (!match) return <span>{value}</span>
  return (
    <span ref={ref}>
      {match[1]}
      {target > 1000 && target < 2100 ? n : n.toLocaleString('en-IN')}
      {match[3]}
    </span>
  )
}
