import { Link } from 'react-router-dom'
import Reveal from './Reveal'
import { ArrowRight } from './Icons'

const tiles = [
  { label: 'Showers', img: '/images/products/PENDANT-SHOWERHEADS-01.png', to: '/products?q=shower' },
  { label: 'Faucets', img: '/images/about/about-big-01.png', to: '/products?category=faucets' },
  { label: 'Sanitary Ware', img: '/images/products/Wash-bowls-01.png', to: '/products?category=sanitary-ware-wellness' },
  { label: 'Bathtubs', img: '/images/products/bath.png', to: '/products?q=tub' },
  { label: 'Accessories', img: '/images/products/asseseire.png', to: '/products?q=accessories' },
  { label: 'Plumbing', img: '/images/products/ss-water-tank.png', to: '/products?category=plumbing-solution' },
]

export function ProductTiles() {
  return (
    <section className="relative z-10 pb-12 pt-6">
      <div className="mx-auto max-w-[1440px] px-4 sm:px-6">
        <div className="flex items-center justify-center gap-5">
          <span className="h-px w-10 bg-gradient-to-r from-transparent to-gold sm:w-56" />
          <h2 className="whitespace-nowrap font-sans text-base font-semibold uppercase tracking-[0.2em] text-ink sm:text-xl sm:tracking-[0.3em]">Our Products</h2>
          <span className="h-px w-10 bg-gradient-to-l from-transparent to-gold sm:w-56" />
        </div>
        <div className="mt-8 grid grid-cols-2 gap-3 sm:gap-4 md:grid-cols-3 xl:grid-cols-6">
          {tiles.map((t, i) => (
            <Reveal key={t.label} delay={i * 70}>
              <Link
                to={t.to}
                className="group relative block aspect-[4/3.4] overflow-hidden rounded-2xl bg-white shadow-[0_18px_40px_-22px_rgba(40,25,10,0.55)] ring-1 ring-black/5 transition-transform duration-500 hover:-translate-y-1.5"
              >
                <img src={t.img} alt="" loading="lazy" className="h-full w-full object-cover transition-transform duration-[1.2s] ease-luxe group-hover:scale-110" />
                <div className="absolute inset-x-0 bottom-0 flex items-center justify-between bg-gradient-to-t from-black/85 via-black/60 to-transparent px-4 pb-3.5 pt-10">
                  <span className="text-base font-medium text-white sm:text-lg">{t.label}</span>
                  <span className="btn-gold grid size-8 place-items-center rounded-full transition-transform duration-500 group-hover:translate-x-0.5 sm:size-9">
                    <ArrowRight className="size-4" />
                  </span>
                </div>
              </Link>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}

const features = [
  { label: 'Premium Quality', icon: 'M6 3h12l3 5-9 13L3 8zM3 8h18M9 3l3 5 3-5M12 8v13' },
  { label: 'Trusted Brands', icon: 'M12 3 4 6v6c0 4.5 3.4 8.3 8 9 4.6-.7 8-4.5 8-9V6zM8.5 12l2.5 2.5 4.5-5' },
  { label: 'Pan-India Supply', icon: 'M2 6h12v10H2zM14 9h4l4 4v3h-8M6 19.5a1.5 1.5 0 1 0 0-.01M18 19.5a1.5 1.5 0 1 0 0-.01' },
  { label: 'Dedicated Support', icon: 'M4 14v-2a8 8 0 0 1 16 0v2M4 14h3v5H4zM17 14h3v5h-3zM17 19c0 1.5-2 2-5 2' },
]

export function FeatureBar() {
  return (
    <section className="px-3 sm:px-5">
      <div className="relative mx-auto max-w-[1440px] overflow-hidden rounded-[32px] bg-gradient-to-r from-[#1f150f] via-walnut to-[#1f150f] text-ivory">
        <svg className="pointer-events-none absolute -right-10 top-0 h-full w-[45%]" viewBox="0 0 600 200" preserveAspectRatio="none" aria-hidden>
          <defs>
            <linearGradient id="bar-gold" x1="0" x2="1">
              <stop offset="0" stopColor="#c9973f" stopOpacity="0" />
              <stop offset="0.6" stopColor="#f1d28f" />
              <stop offset="1" stopColor="#b8862f" />
            </linearGradient>
          </defs>
          <path d="M0 210 C 240 200, 420 120, 600 -10" fill="none" stroke="url(#bar-gold)" strokeWidth="4" />
          <path d="M60 210 C 300 190, 470 130, 620 20" fill="none" stroke="url(#bar-gold)" strokeWidth="1.5" opacity="0.6" />
        </svg>
        <div className="relative flex flex-col gap-8 px-6 py-9 sm:px-10 lg:flex-row lg:items-center lg:justify-between lg:py-8">
          <ul className="grid grid-cols-2 gap-x-6 gap-y-6 md:grid-cols-4 lg:flex lg:flex-1 lg:items-center lg:justify-around lg:divide-x lg:divide-ivory/15">
            {features.map((f) => (
              <li key={f.label} className="flex items-center gap-4 lg:px-6">
                <svg viewBox="0 0 24 24" className="size-9 shrink-0 text-gold-light sm:size-10" fill="none" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
                  <path d={f.icon} />
                </svg>
                <span className="text-base font-medium sm:text-lg">{f.label}</span>
              </li>
            ))}
          </ul>
          <Link
            to="/contact"
            className="btn-gold group inline-flex items-center gap-4 self-start rounded-full py-2 pl-6 pr-2 text-base font-semibold lg:self-auto"
          >
            Get in Touch
            <span className="grid size-10 place-items-center rounded-full bg-espresso text-ivory transition-transform group-hover:translate-x-0.5">
              <ArrowRight className="size-4" />
            </span>
          </Link>
        </div>
      </div>
    </section>
  )
}
