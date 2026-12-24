import { partners } from '../data/site'

/** Static grid of partner brand logos. */
export default function BrandMarquee() {
  return (
    <section className="border-y border-ink/10 bg-linen py-16" aria-label="Our partner brands">
      <p className="text-center text-xs font-semibold uppercase tracking-[0.3em] text-gold-deep">We work with the best partners</p>
      <div className="container-luxe mt-10 grid grid-cols-3 gap-3 sm:grid-cols-5 lg:grid-cols-7">
        {partners.map((p) => (
          <div key={p.name} className="grid h-20 place-items-center rounded-xl bg-white px-4 ring-1 ring-black/5">
            <img src={`/images/partner/${p.logo}`} alt={p.name} loading="lazy" className="max-h-10 w-auto object-contain" />
          </div>
        ))}
      </div>
    </section>
  )
}
