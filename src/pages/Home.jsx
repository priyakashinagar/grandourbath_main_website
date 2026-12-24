import { useState } from 'react'
import { Link } from 'react-router-dom'
import Reveal from '../components/Reveal'
import Button from '../components/Button'
import Seo from '../components/Seo'
import CountUp from '../components/CountUp'
import HeroSlider from '../components/HeroSlider'
import { FeatureBar, ProductTiles } from '../components/HomeBlocks'
import { ArrowRight, WhatsApp } from '../components/Icons'
import { contact, gallery, partners, testimonials, whatsappLink } from '../data/site'
import { useStore } from '../store/StoreContext'

const goldText = 'bg-gradient-to-r from-[#a87a2e] via-[#c9973f] to-[#8f6a38] bg-clip-text text-transparent'

/** One consistent heading for every section: label, title, one-line explanation. */
function SectionHead({ eyebrow, title, gold, sub, light = false, center = true, action }) {
  return (
    <Reveal className={`flex flex-col gap-5 ${center ? 'items-center text-center' : 'md:flex-row md:items-end md:justify-between'}`}>
      <div className={center ? 'max-w-2xl' : 'max-w-xl'}>
        <p className={`text-xs font-semibold uppercase tracking-[0.28em] ${light ? 'text-gold-light' : 'text-gold-deep'}`}>{eyebrow}</p>
        <h2 className={`mt-3 text-3xl font-semibold leading-tight sm:text-4xl lg:text-[2.75rem] ${light ? 'text-ivory' : 'text-espresso'}`}>
          {title} {gold && <span className={light ? 'text-gold-light' : goldText}>{gold}</span>}
        </h2>
        {sub && <p className={`mt-3 text-base leading-relaxed ${light ? 'text-ivory/65' : 'text-muted'}`}>{sub}</p>}
      </div>
      {action}
    </Reveal>
  )
}

/* ---------- 1. About + numbers ---------- */
const reasons = [
  ['International brands', 'Duravit, Kohler, Roca, Brizo, Delta, Viega and more.'],
  ['Real rooms in our showroom', 'See and touch every finish before you decide.'],
  ['Installation support', 'Our trained team helps fit everything correctly.'],
  ['After-sales service', 'Spare parts, warranty help and service later on.'],
]
const numbers = [
  ['2005', 'Serving since'],
  ['13+', 'International brands'],
  ['6', 'Product categories'],
  ['7', 'Days a week open'],
]

function About() {
  return (
    <section className="bg-ivory py-16 sm:py-20">
      <div className="container-luxe grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
        <Reveal className="relative pb-8 pr-8 sm:pb-10 sm:pr-10">
          <img src="/images/gallery/gallery-05.jpeg" alt="Inside the Grandeur Bath showroom in Sahibabad" loading="lazy" className="aspect-[4/3.2] w-full rounded-[28px] object-cover shadow-[0_30px_60px_-34px_rgba(60,40,20,0.55)]" />
          <img src="/images/about/about-big-01.png" alt="" loading="lazy" className="absolute bottom-0 right-0 aspect-square w-[42%] rounded-3xl border-[6px] border-ivory object-cover shadow-xl" />
        </Reveal>
        <div>
          <SectionHead
            center={false}
            eyebrow="About Grandeur Bath"
            title="Your one-stop luxury bathroom store in"
            gold="Ghaziabad"
            sub="Since 2005 we have helped homes, hotels and offices across Delhi NCR choose the right basins, faucets, showers and fittings — and get them installed properly."
          />
          <ul className="mt-8 grid gap-4 sm:grid-cols-2">
            {reasons.map(([t, d], i) => (
              <Reveal as="li" key={t} delay={i * 70} className="flex gap-3 rounded-2xl bg-white p-4 ring-1 ring-black/5">
                <span className="btn-gold mt-0.5 grid size-7 shrink-0 place-items-center rounded-full">
                  <svg viewBox="0 0 24 24" className="size-4" fill="none" stroke="currentColor" strokeWidth="2.2" aria-hidden><path d="m5 12 5 5L20 7" /></svg>
                </span>
                <span>
                  <span className="block font-semibold text-espresso">{t}</span>
                  <span className="text-sm text-muted">{d}</span>
                </span>
              </Reveal>
            ))}
          </ul>
          <div className="mt-8 flex flex-wrap gap-4">
            <Button to="/about" variant="gold">Know More</Button>
            <Button to="/contact" variant="outline" arrow={false}>Contact Us</Button>
          </div>
        </div>
      </div>

      <div className="container-luxe mt-14">
        <div className="grid grid-cols-2 overflow-hidden rounded-3xl bg-white ring-1 ring-black/5 lg:grid-cols-4">
          {numbers.map(([v, l], i) => (
            <div key={l} className={`px-4 py-7 text-center ${i % 2 ? '' : 'border-r'} border-ink/8 lg:border-r ${i === 3 ? 'lg:border-r-0' : ''} ${i < 2 ? 'border-b lg:border-b-0' : ''}`}>
              <p className={`font-display text-4xl font-bold sm:text-5xl ${goldText}`}><CountUp value={v} /></p>
              <p className="mt-1 text-sm text-muted">{l}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

/* ---------- 2. Featured products ---------- */
function FeaturedProducts() {
  const { publicProducts, categoryBySlug } = useStore()
  const featured = publicProducts.filter((p) => p.featured).slice(0, 6)
  return (
    <section className="bg-linen py-16 sm:py-20">
      <div className="container-luxe">
        <SectionHead
          eyebrow="Featured Products"
          title="Our most loved"
          gold="pieces"
          sub="Tap any product to see photos, finishes and details — then enquire on WhatsApp for price."
        />
        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {featured.map((p, i) => (
            <Reveal key={p.id} delay={(i % 3) * 80}>
              <article className="group flex h-full flex-col overflow-hidden rounded-3xl bg-white ring-1 ring-black/5 transition-all duration-500 hover:-translate-y-1 hover:shadow-[0_28px_50px_-30px_rgba(60,40,20,0.6)]">
                <Link to={`/products/${p.slug}`} className="relative block aspect-[4/3.3] overflow-hidden bg-linen">
                  <img src={p.images[0]} alt={`${p.name}${p.brand ? ` by ${p.brand}` : ''}`} loading="lazy" className="h-full w-full object-cover transition-transform duration-[1.2s] ease-luxe group-hover:scale-105" />
                  <span className="absolute left-4 top-4 rounded-full bg-white/95 px-3 py-1 text-xs font-semibold text-gold-deep shadow-sm">
                    {categoryBySlug(p.category)?.name}
                  </span>
                </Link>
                <div className="flex flex-1 flex-col p-5 sm:p-6">
                  <h3 className="text-xl font-semibold text-espresso">
                    <Link to={`/products/${p.slug}`} className="hover:text-gold-deep">{p.name}</Link>
                  </h3>
                  <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-muted">{p.shortDescription}</p>
                  <div className="mt-auto flex items-center gap-3 pt-5">
                    <Link to={`/products/${p.slug}`} className="btn-gold inline-flex flex-1 items-center justify-center gap-2 rounded-full px-5 py-2.5 text-sm font-semibold">
                      View Details <ArrowRight className="size-4" />
                    </Link>
                    <a
                      href={whatsappLink(`Hi, I'm interested in ${p.name} (${p.sku}). Please share price and availability.`)}
                      target="_blank"
                      rel="noreferrer"
                      aria-label={`Enquire about ${p.name} on WhatsApp`}
                      className="grid size-10 shrink-0 place-items-center rounded-full bg-espresso text-gold-light transition-colors hover:bg-gold hover:text-espresso"
                    >
                      <WhatsApp className="size-5" />
                    </a>
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
        <div className="mt-10 flex justify-center">
          <Button to="/products" variant="outline">See All Products</Button>
        </div>
      </div>
    </section>
  )
}

/* ---------- 3. How it works ---------- */
const steps = [
  ['Explore', 'Browse products and brands here on the website, or on our online shop.', 'M11 4a7 7 0 1 0 0 14 7 7 0 0 0 0-14zM20 20l-3.5-3.5'],
  ['Visit or enquire', 'Come to the showroom, call us, or send a WhatsApp — we share price and availability.', 'M4 5h16v11H8l-4 4z'],
  ['Get it installed', 'We supply your products and support installation, with after-sales service later.', 'M14 6l4 4-8 8H6v-4zM13 7l4 4'],
]

function HowItWorks() {
  return (
    <section className="bg-ivory py-16 sm:py-20">
      <div className="container-luxe">
        <SectionHead eyebrow="How it works" title="Your new bathroom in" gold="3 easy steps" />
        <div className="relative mt-10 grid gap-5 md:grid-cols-3">
          <div className="absolute left-[16%] right-[16%] top-10 hidden h-px border-t-2 border-dashed border-gold/40 md:block" aria-hidden />
          {steps.map(([t, d, icon], i) => (
            <Reveal key={t} delay={i * 100} className="relative rounded-3xl bg-white p-7 text-center ring-1 ring-black/5">
              <span className="btn-gold relative mx-auto grid size-14 place-items-center rounded-full">
                <svg viewBox="0 0 24 24" className="size-6" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden><path d={icon} /></svg>
                <span className="absolute -right-1 -top-1 grid size-6 place-items-center rounded-full bg-espresso text-xs font-semibold text-ivory">{i + 1}</span>
              </span>
              <h3 className="mt-5 text-xl font-semibold text-espresso">{t}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted">{d}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}

/* ---------- 4. Brands (chocolate) ---------- */
function Brands() {
  return (
    <section className="bg-[#1c120d] py-16 sm:py-20">
      <div className="container-luxe">
        <SectionHead light eyebrow="Our brands" title="World-class brands," gold="one showroom" sub="See them side by side at our showroom in Sahibabad." />
        <div className="mt-10 grid grid-cols-3 gap-3 sm:grid-cols-4 lg:grid-cols-7">
          {partners.map((p) => (
            <div key={p.name} className="grid h-20 place-items-center rounded-2xl bg-ivory px-4 transition-transform duration-300 hover:-translate-y-1">
              <img src={`/images/partner/${p.logo}`} alt={p.name} loading="lazy" className="max-h-10 w-auto object-contain" />
            </div>
          ))}
        </div>
        <div className="mt-10 flex justify-center">
          <Button to="/collections" variant="gold">Explore Brands</Button>
        </div>
      </div>
    </section>
  )
}

/* ---------- 5. Showroom ---------- */
function Showroom() {
  const imgs = [gallery[4], gallery[7], gallery[11], gallery[1], gallery[15]]
  return (
    <section className="bg-ivory py-16 sm:py-20">
      <div className="container-luxe">
        <SectionHead
          center={false}
          eyebrow="Our showroom"
          title="Visit us in"
          gold="Sahibabad"
          sub="Full bathroom settings you can walk through — open all 7 days."
          action={<Button to="/gallery" variant="outline">View Gallery</Button>}
        />
        <div className="mt-10 grid grid-cols-2 gap-3 md:grid-cols-4 md:grid-rows-2 md:gap-4">
          {imgs.map((src, i) => (
            <Reveal key={src} delay={i * 60} className={i === 0 ? 'col-span-2 row-span-2' : ''}>
              <Link to="/gallery" className="group block h-full overflow-hidden rounded-2xl">
                <img
                  src={src}
                  alt="Bathroom display at the Grandeur Bath showroom"
                  loading="lazy"
                  className={`w-full object-cover transition-transform duration-[1.2s] ease-luxe group-hover:scale-105 ${i === 0 ? 'aspect-square h-full md:aspect-auto' : 'aspect-square'}`}
                />
              </Link>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}

/* ---------- 6. Review ---------- */
function Review() {
  const t = testimonials[0]
  return (
    <section className="px-3 sm:px-5">
      <Reveal className="mx-auto flex max-w-[1440px] flex-col items-center gap-6 rounded-[32px] bg-gradient-to-r from-[#1f150f] via-walnut to-[#1f150f] px-6 py-12 text-center text-ivory sm:py-14">
        <span className="text-xl tracking-[0.3em] text-gold-light" aria-hidden>❝</span>
        <blockquote className="max-w-3xl font-display text-2xl leading-snug sm:text-3xl">{t.quote}</blockquote>
        <p className="text-sm font-semibold text-gold-light">— {t.name}</p>
        <Link to="/testimonials" className="text-sm text-ivory/70 underline underline-offset-4 hover:text-ivory">Read client stories</Link>
      </Reveal>
    </section>
  )
}

/* ---------- 7. SEO content ---------- */
function SeoContent() {
  const links = [
    ['Wash basins & counter-top basins', '/products?q=basin'],
    ['Faucets & basin mixers', '/products?category=faucets'],
    ['Rain showers & hand showers', '/products?q=shower'],
    ['Freestanding bathtubs', '/products?q=tub'],
    ['Shower drains & channels', '/products?category=drainage-solution'],
    ['Plumbing & water tanks', '/products?category=plumbing-solution'],
    ['Quartz, marble & HPL surfaces', '/products?category=advance-surfaces'],
    ['RO water purifiers', '/products?category=water-purifier'],
  ]
  return (
    <section className="bg-ivory py-16 sm:py-20">
      <div className="container-luxe grid gap-10 lg:grid-cols-[1.3fr_1fr] lg:gap-14">
        <Reveal>
          <p className="text-xs font-semibold uppercase tracking-[0.28em] text-gold-deep">Bathroom fittings showroom</p>
          <h2 className="mt-3 text-3xl font-semibold leading-tight text-espresso sm:text-4xl">
            Luxury bathroom fittings in <span className={goldText}>Ghaziabad & Delhi NCR</span>
          </h2>
          <div className="mt-5 space-y-4 leading-relaxed text-muted">
            <p>
              Grandeur Bath is a premium bathroom fittings and sanitary ware showroom in Sahibabad, Ghaziabad, serving
              homeowners, architects, interior designers and builders across Ghaziabad, Noida, Delhi and the wider Delhi NCR.
            </p>
            <p>
              Under one roof you will find <strong className="font-semibold text-ink">Duravit, Kohler, Roca, Brizo, Delta and Viega</strong>{' '}
              — wall-hung and counter-top wash basins, basin mixers, rain showers, freestanding bathtubs, smart toilets, shower
              drains, stainless steel water tanks, pressure pumps and quartz surfaces, with installation support and after-sales service.
            </p>
          </div>
        </Reveal>
        <Reveal delay={100} className="self-start rounded-3xl bg-white p-6 ring-1 ring-black/5 sm:p-7">
          <h3 className="text-lg font-semibold text-espresso">Popular categories</h3>
          <ul className="mt-3 divide-y divide-ink/8">
            {links.map(([label, to]) => (
              <li key={to}>
                <Link to={to} className="group flex items-center justify-between py-3 text-[15px] text-ink hover:text-gold-deep">
                  {label}
                  <ArrowRight className="size-4 text-gold transition-transform group-hover:translate-x-1" />
                </Link>
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  )
}

/* ---------- 8. Arrange a visit ---------- */
function ArrangeVisit() {
  const [form, setForm] = useState({ name: '', date: '' })
  const submit = (e) => {
    e.preventDefault()
    const text = [`Hi Grandeur Bath, I'd like to arrange a showroom visit.`, form.name && `Name: ${form.name}`, form.date && `Preferred day: ${form.date}`]
      .filter(Boolean)
      .join('\n')
    window.open(whatsappLink(text), '_blank', 'noopener')
  }
  const field = 'w-full rounded-xl border border-ink/15 bg-white px-4 py-3 text-base text-ink focus:border-gold focus:outline-none focus:ring-2 focus:ring-gold/20'
  return (
    <section className="grid bg-linen md:grid-cols-2">
      <div className="flex flex-col justify-center px-6 py-14 sm:px-12 lg:px-16 xl:pl-[max(3rem,calc((100vw-1320px)/2+3rem))]">
        <Reveal>
          <p className="text-xs font-semibold uppercase tracking-[0.28em] text-gold-deep">Book a visit</p>
          <h2 className="mt-3 text-3xl font-semibold text-espresso sm:text-4xl">Arrange a showroom visit</h2>
          <p className="mt-3 max-w-sm leading-relaxed text-muted">Tell us your name and a day — we'll confirm on WhatsApp and keep the right pieces ready.</p>
          <form onSubmit={submit} className="mt-7 grid max-w-md gap-4 sm:grid-cols-2">
            <label className="block">
              <span className="mb-1.5 block text-sm font-medium text-ink">Your name</span>
              <input required value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} className={field} autoComplete="name" />
            </label>
            <label className="block">
              <span className="mb-1.5 block text-sm font-medium text-ink">Preferred day</span>
              <input type="date" value={form.date} onChange={(e) => setForm({ ...form, date: e.target.value })} className={field} />
            </label>
            <button type="submit" className="btn-gold inline-flex items-center justify-center gap-2 rounded-full py-3.5 text-sm font-semibold sm:col-span-2">
              <WhatsApp className="size-4" /> Request on WhatsApp
            </button>
          </form>
          <p className="mt-6 max-w-md text-sm leading-relaxed text-muted">
            {contact.address} · <a href={contact.phoneHref} className="font-medium text-ink hover:text-gold-deep">{contact.phones[0]}</a>
          </p>
        </Reveal>
      </div>
      <div className="relative min-h-[320px] overflow-hidden">
        <img src="/images/gallery/gallery-08.jpeg" alt="Arched marble basin display at the showroom" loading="lazy" className="absolute inset-0 h-full w-full object-cover" />
      </div>
    </section>
  )
}

export default function Home() {
  return (
    <>
      <Seo
        path="/"
        description="Grandeur Bath, Sahibabad, Ghaziabad — luxury bathroom fittings, sanitary ware, faucets, showers and bathtubs from Duravit, Kohler, Roca, Brizo, Delta and Viega. Visit our showroom near Rajbagh Metro, open 7 days."
      />
      <HeroSlider />
      <ProductTiles />
      <FeatureBar />
      <About />
      <FeaturedProducts />
      <HowItWorks />
      <Brands />
      <Showroom />
      <Review />
      <SeoContent />
      <ArrangeVisit />
    </>
  )
}
