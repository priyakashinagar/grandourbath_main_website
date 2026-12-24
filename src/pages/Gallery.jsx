import { useCallback, useEffect, useState } from 'react'
import PageHero from '../components/PageHero'
import Reveal from '../components/Reveal'
import VisitCTA from '../components/VisitCTA'
import { ArrowRight, Close } from '../components/Icons'
import { gallery } from '../data/site'
import Seo, { breadcrumbLd } from '../components/Seo'

export default function Gallery() {
  const [open, setOpen] = useState(null)

  const step = useCallback((d) => setOpen((i) => (i + d + gallery.length) % gallery.length), [])

  useEffect(() => {
    if (open === null) return
    const onKey = (e) => {
      if (e.key === 'Escape') setOpen(null)
      if (e.key === 'ArrowRight') step(1)
      if (e.key === 'ArrowLeft') step(-1)
    }
    document.body.style.overflow = 'hidden'
    window.addEventListener('keydown', onKey)
    return () => {
      document.body.style.overflow = ''
      window.removeEventListener('keydown', onKey)
    }
  }, [open, step])

  return (
    <>
      <Seo
        title="Showroom Gallery — Bathroom Designs in Ghaziabad"
        path="/gallery"
        description="Photos from the Grandeur Bath showroom in Sahibabad, Ghaziabad — complete bathroom settings with Duravit and Kohler basins, rain showers, marble walls and designer vanities."
        image="/images/gallery/gallery-05.jpeg"
        jsonLd={breadcrumbLd([['Home', '/'], ['Gallery', '/gallery']])}
      />
      <PageHero
        eyebrow="Showroom gallery"
        title={<>Rooms worth <em className="text-gold">lingering</em> in</>}
        lead="A walk through our showroom — full bathroom settings from Duravit, Kohler and more, styled in marble, stone and warm wood."
        crumbs={[['Gallery']]}
      />

      <section className="py-16 sm:py-24">
        <div className="container-luxe columns-1 gap-4 sm:columns-2 lg:columns-3">
          {gallery.map((src, i) => (
            <Reveal key={src} delay={(i % 3) * 80} className="mb-4 break-inside-avoid">
              <button type="button" onClick={() => setOpen(i)} className="group relative block w-full overflow-hidden" aria-label={`Open image ${i + 1}`}>
                <img src={src} alt={`Grandeur Bath showroom ${i + 1}`} loading="lazy" className="w-full transition-transform duration-[1.4s] ease-luxe group-hover:scale-105" />
                <span className="absolute inset-0 bg-espresso/0 transition-colors duration-500 group-hover:bg-espresso/25" />
                <span className="absolute bottom-4 left-4 text-[11px] uppercase tracking-[0.24em] text-ivory opacity-0 transition-opacity duration-500 group-hover:opacity-100">
                  View · {String(i + 1).padStart(2, '0')}
                </span>
              </button>
            </Reveal>
          ))}
        </div>
      </section>

      {open !== null && (
        <div className="fixed inset-0 z-[70] flex items-center justify-center bg-espresso/95 p-4 backdrop-blur" role="dialog" aria-modal="true" onClick={() => setOpen(null)}>
          <img
            key={open}
            src={gallery[open]}
            alt={`Grandeur Bath showroom ${open + 1}`}
            className="animate-fade-up max-h-[85vh] max-w-full object-contain"
            onClick={(e) => e.stopPropagation()}
          />
          <button type="button" className="absolute right-5 top-5 text-ivory hover:text-gold-light" onClick={() => setOpen(null)} aria-label="Close">
            <Close className="size-8" />
          </button>
          <button
            type="button"
            className="absolute left-3 top-1/2 grid size-12 -translate-y-1/2 place-items-center border border-ivory/20 text-ivory hover:border-gold hover:text-gold-light sm:left-8"
            onClick={(e) => { e.stopPropagation(); step(-1) }}
            aria-label="Previous"
          >
            <ArrowRight className="size-5 rotate-180" />
          </button>
          <button
            type="button"
            className="absolute right-3 top-1/2 grid size-12 -translate-y-1/2 place-items-center border border-ivory/20 text-ivory hover:border-gold hover:text-gold-light sm:right-8"
            onClick={(e) => { e.stopPropagation(); step(1) }}
            aria-label="Next"
          >
            <ArrowRight className="size-5" />
          </button>
          <p className="absolute bottom-6 text-[11px] uppercase tracking-[0.3em] text-ivory/60">
            {String(open + 1).padStart(2, '0')} / {gallery.length}
          </p>
        </div>
      )}
      <VisitCTA />
    </>
  )
}
