import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import Button from './Button'
import { Close } from './Icons'
import { socials } from '../data/site'

const DURATION = 6000

// Drop an .mp4 at public/videos/hero.mp4 — "Watch Video" plays it.
// Until then the popup links to the YouTube channel instead.
const VIDEO = '/videos/hero.mp4'
const youtube = socials.find((s) => s.label === 'YouTube')?.href

/*
 * Hero photos, shown full width (HD Pexels photos — see public/images/hero/CREDITS.txt).
 * - `fade`: "none" | "soft" | "strong" — how much cream sits behind the headline.
 * - `shift`: on desktop the photo is widened and anchored left so a centred subject moves right of the text.
 * - `optional`: skipped automatically if the file is missing (handy for photos you add later).
 */
const allSlides = [
  { img: '/images/hero/hero-marble-bath.jpg', alt: 'Freestanding bathtub in a white and gold-veined marble bathroom', pos: '50% 70%', fade: 'soft', shift: true },
  { img: '/images/hero/hero-marble-bathroom.jpg', alt: 'Bright marble bathroom with freestanding tub, wall-hung basin and sanitary ware', pos: '50% 60%', fade: 'soft', shift: true },
  { img: '/images/hero/hero-marble-suite.jpg', alt: 'Oval freestanding bathtub with hand shower in a marble suite', pos: '50% 70%', fade: 'soft', shift: true },
]

const Play = ({ className = 'size-4' }) => (
  <svg viewBox="0 0 24 24" className={className} fill="currentColor" aria-hidden>
    <path d="M8 5.5v13l11-6.5z" />
  </svg>
)

function VideoModal({ onClose }) {
  const [failed, setFailed] = useState(false)
  useEffect(() => {
    const onKey = (e) => e.key === 'Escape' && onClose()
    window.addEventListener('keydown', onKey)
    document.body.style.overflow = 'hidden'
    return () => {
      window.removeEventListener('keydown', onKey)
      document.body.style.overflow = ''
    }
  }, [onClose])

  return (
    <div className="fixed inset-0 z-[80] flex items-center justify-center p-4" role="dialog" aria-modal="true" aria-label="Showroom video">
      <div className="absolute inset-0 bg-espresso/85 backdrop-blur" onClick={onClose} />
      <div className="animate-fade-up relative w-full max-w-4xl overflow-hidden rounded-3xl bg-black shadow-2xl">
        {failed ? (
          <div className="flex aspect-video flex-col items-center justify-center gap-5 bg-espresso p-8 text-center text-ivory">
            <img src="/images/logo/grandeur-logo-icon.png" alt="" className="h-14" />
            <p className="font-display text-3xl">Take a tour of our showroom</p>
            <p className="max-w-md text-sm text-ivory/70">Watch our latest showroom walkthroughs and product videos on YouTube.</p>
            {youtube && (
              <a href={youtube} target="_blank" rel="noreferrer" className="btn-gold inline-flex items-center gap-2 rounded-full px-6 py-3 font-medium">
                <Play /> Watch on YouTube
              </a>
            )}
          </div>
        ) : (
          <video src={VIDEO} className="aspect-video w-full" controls autoPlay playsInline onError={() => setFailed(true)} />
        )}
        <button type="button" onClick={onClose} className="absolute right-4 top-4 grid size-10 place-items-center rounded-full bg-white/90 text-ink hover:bg-white" aria-label="Close video">
          <Close className="size-5" />
        </button>
      </div>
    </div>
  )
}

export default function HeroSlider() {
  const [missing, setMissing] = useState({})
  const slides = useMemo(() => allSlides.filter((s) => !missing[s.img]), [missing])
  const [index, setIndex] = useState(0)
  const [paused, setPaused] = useState(false)
  const [video, setVideo] = useState(false)
  const touch = useRef(null)
  const current = Math.min(index, slides.length - 1)

  const go = useCallback((d) => setIndex((i) => (i + d + slides.length) % slides.length), [slides.length])
  const closeVideo = useCallback(() => setVideo(false), [])

  useEffect(() => {
    if (paused || video || slides.length < 2) return
    const t = setTimeout(() => go(1), DURATION)
    return () => clearTimeout(t)
  }, [index, paused, video, go, slides.length])

  const fade = slides[current]?.fade ?? 'strong'

  return (
    <section
      className="relative -mt-[92px] h-[100svh] max-h-[880px] min-h-[640px] overflow-hidden bg-ivory"
      aria-roledescription="carousel"
      aria-label="Showroom highlights"
      onTouchStart={(e) => (touch.current = e.touches[0].clientX)}
      onTouchEnd={(e) => {
        const dx = e.changedTouches[0].clientX - (touch.current ?? 0)
        if (Math.abs(dx) > 50) go(dx < 0 ? 1 : -1)
      }}
    >
      {/* Photos — full width */}
      {slides.map((sl, i) => (
        <img
          key={sl.img}
          src={sl.img}
          alt={i === current ? sl.alt : ''}
          aria-hidden={i !== current}
          fetchPriority={i === 0 ? 'high' : 'low'}
          decoding="async"
          onError={() => sl.optional && setMissing((m) => ({ ...m, [sl.img]: true }))}
          style={{ objectPosition: sl.pos }}
          className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-[1.3s] ease-luxe ${sl.shift ? 'md:right-auto md:w-[118%] md:max-w-none' : ''} ${
            i === current ? 'opacity-100' : 'opacity-0'
          }`}
        />
      ))}

      {/* Readability: cream behind the headline only — none on clean photos */}
      <div
        className={`absolute inset-0 transition-opacity duration-[1.3s] bg-[linear-gradient(180deg,rgba(251,246,238,.92)_0%,rgba(251,246,238,.75)_45%,rgba(251,246,238,0)_72%)] md:bg-[linear-gradient(90deg,rgba(251,246,238,.82)_0%,rgba(251,246,238,.6)_28%,rgba(251,246,238,0)_46%)] ${fade === 'soft' ? 'opacity-100' : 'opacity-0'}`}
      />
      <div
        className={`absolute inset-0 transition-opacity duration-[1.3s] bg-[linear-gradient(180deg,rgba(251,246,238,.95)_0%,rgba(251,246,238,.85)_50%,rgba(251,246,238,0)_78%)] md:bg-[linear-gradient(90deg,rgba(251,246,238,.92)_0%,rgba(251,246,238,.8)_32%,rgba(251,246,238,0)_52%)] ${fade === 'strong' ? 'opacity-100' : 'opacity-0'}`}
      />
      <div className={`absolute inset-x-0 top-0 h-3/5 bg-gradient-to-b from-[#fbf6ee]/85 to-transparent md:hidden ${fade === 'none' ? 'block' : 'hidden'}`} />

      {/* Copy */}
      <div className="container-luxe relative z-10 flex h-full flex-col justify-start pb-36 pt-[124px] md:justify-center md:pt-24">
        <div className="md:max-w-[50%] lg:max-w-[48%]">
          <p className="animate-fade-up flex items-center gap-4 text-xs font-semibold uppercase tracking-[0.28em] text-espresso sm:text-sm">
            Premium Bathroom Solutions
            <span className="hidden h-px w-14 bg-gold sm:block sm:w-28" />
          </p>
          <h1 className="mt-5 text-[2.5rem] font-semibold leading-[1.08] text-espresso sm:text-6xl md:text-[3rem] lg:text-[3.7rem] xl:text-[4.1rem]">
            <span className="block overflow-hidden pb-1">
              <span className="animate-rise block [animation-delay:100ms]">Elevate Your Space</span>
            </span>
            <span className="block overflow-hidden pb-2">
              <span className="animate-rise block bg-gradient-to-r from-[#a87a2e] via-[#c9973f] to-[#8f6a38] bg-clip-text text-transparent [animation-delay:240ms]">
                With Golden Elegance
              </span>
            </span>
          </h1>
          <p className="animate-fade-up mt-4 text-lg font-medium text-espresso/85 [animation-delay:400ms] sm:text-xl">
            Modern design. Lasting quality. A luxurious experience.
          </p>
          <p className="animate-fade-up mt-3 max-w-md text-[15px] leading-relaxed text-ink/70 [animation-delay:480ms]">
            Luxury bathroom fittings, sanitary ware and faucets from Duravit, Kohler, Roca and Brizo — at our showroom in
            Sahibabad, Ghaziabad.
          </p>
          <div className="animate-fade-up mt-8 flex flex-wrap items-center gap-6 [animation-delay:600ms]">
            <Button to="/products" variant="gold" className="px-8 py-4 text-base font-semibold">
              Explore Our Products
            </Button>
            <button type="button" onClick={() => setVideo(true)} className="group inline-flex items-center gap-3 font-medium text-espresso">
              <span className="relative grid size-12 place-items-center rounded-full border-2 border-gold/70 bg-white shadow-sm transition-colors group-hover:bg-gold">
                <span className="absolute inset-0 animate-ping rounded-full border border-gold/40" />
                <Play className="ml-0.5 size-4" />
              </span>
              Watch Video
            </button>
          </div>
        </div>
      </div>

      {/* Vertical dots */}
      {slides.length > 1 && (
        <div
          className="absolute right-5 top-1/2 z-10 hidden -translate-y-1/2 flex-col gap-3 sm:right-8 sm:flex"
          role="tablist"
          aria-label="Slides"
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
        >
          {slides.map((sl, i) => (
            <button
              key={sl.img}
              type="button"
              role="tab"
              aria-selected={i === current}
              aria-label={`Slide ${i + 1}`}
              onClick={() => setIndex(i)}
              className={`size-3.5 rounded-full border-2 shadow-md transition-all duration-500 ${
                i === current ? 'scale-110 border-white bg-gold' : 'border-white bg-white/70 hover:bg-gold-light'
              }`}
            />
          ))}
        </div>
      )}

      {/* Gold swoosh into the page */}
      <svg className="pointer-events-none absolute inset-x-0 bottom-0 z-10 h-24 w-full sm:h-32" viewBox="0 0 1440 130" preserveAspectRatio="none" aria-hidden>
        <defs>
          <linearGradient id="hero-gold" x1="0" x2="1">
            <stop offset="0" stopColor="#b8862f" />
            <stop offset="0.45" stopColor="#f1d28f" />
            <stop offset="1" stopColor="#c9973f" />
          </linearGradient>
        </defs>
        <path d="M0 40 C 300 120, 700 125, 1440 30 L1440 130 L0 130 Z" fill="#f4efe8" />
        <path d="M0 40 C 300 120, 700 125, 1440 30" fill="none" stroke="url(#hero-gold)" strokeWidth="4" />
        <path d="M0 62 C 340 128, 760 128, 1440 58" fill="none" stroke="url(#hero-gold)" strokeWidth="1.5" opacity="0.55" />
      </svg>

      {video && <VideoModal onClose={closeVideo} />}
    </section>
  )
}
