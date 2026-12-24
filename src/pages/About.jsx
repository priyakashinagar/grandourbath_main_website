import PageHero from '../components/PageHero'
import Reveal from '../components/Reveal'
import CountUp from '../components/CountUp'
import Button from '../components/Button'
import BrandMarquee from '../components/BrandMarquee'
import VisitCTA from '../components/VisitCTA'
import { gallery, stats, values } from '../data/site'
import Seo, { breadcrumbLd } from '../components/Seo'

const promises = [
  {
    title: 'Made to last',
    text: 'Our guarantee is the ultimate reassurance that our baths and basins are made to last.',
  },
  {
    title: 'Our showroom',
    text: 'The widest range of models can be viewed at our showroom, set out as real rooms.',
  },
  {
    title: 'Designed for India',
    text: 'A premium selection of bathroom products, chosen for elegance and durability in Indian homes.',
  },
]

export default function About() {
  return (
    <>
      <Seo
        title="About Us — Luxury Bathroom Showroom Since 2005"
        path="/about"
        description="Since 2005 Grandeur Bath has brought premium bathroom designs to Ghaziabad and Delhi NCR — sanitary ware, faucets and wellness from Duravit, Kohler, Roca and Brizo, with installation and after-sales support."
        jsonLd={breadcrumbLd([['Home', '/'], ['About Us', '/about']])}
      />
      <PageHero
        eyebrow="About Grandeur Bath"
        title={<>A luxury <em className="text-gold">in itself</em></>}
        lead="Grandeur Bath opened its doors in 2005 with one idea: bring the consumer bathroom designs that were earlier not seen in Indian markets."
        image="/images/gallery/gallery-05.jpeg"
        crumbs={[['About']]}
      />

      <section className="py-24 sm:py-32">
        <div className="container-luxe grid gap-14 lg:grid-cols-2 lg:gap-24">
          <Reveal className="grid grid-cols-2 gap-4">
            <img src="/images/about/about-big-01.png" alt="Polished faucet over a vessel basin" className="col-span-1 row-span-2 h-full w-full object-cover" loading="lazy" />
            <img src="/images/gallery/gallery-08.jpeg" alt="" className="aspect-square w-full object-cover" loading="lazy" />
            <img src="/images/gallery/gallery-12.jpeg" alt="" className="aspect-square w-full object-cover" loading="lazy" />
          </Reveal>
          <Reveal delay={120} className="flex flex-col justify-center">
            <p className="eyebrow">Welcome to Grandeur Bath</p>
            <h2 className="mt-5 text-5xl leading-[1.02] sm:text-6xl">
              We give every client an <em className="text-gold">exceptional</em> bathroom
            </h2>
            <p className="mt-8 leading-relaxed text-muted">
              We offer a wide selection of products for your bathroom needs. Our fittings come in various styles, designs
              and finishes, while providing excellent water efficiency and easy installation options.
            </p>
            <p className="mt-5 leading-relaxed text-muted">
              From the first sketch to after-sales care, our team works with homeowners, architects, interior designers and
              developers across homes, hotels, hospitals and commercial spaces.
            </p>
            <div className="mt-10">
              <Button to="/collections">Discover the collections</Button>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="border-t border-ink/10 py-24 sm:py-32">
        <div className="container-luxe grid gap-px bg-ink/10 md:grid-cols-2">
          {[
            ['Our mission', 'To give every client an exceptional bathroom — the right products, honest guidance and service that continues long after installation.'],
            ['Our vision', 'To be the most trusted destination for luxury bathrooms in India, bringing designs that were earlier not seen in Indian markets to every home.'],
          ].map(([h, p], i) => (
            <Reveal key={h} delay={i * 120} className="bg-ivory p-10 sm:p-14">
              <p className="eyebrow">{h}</p>
              <p className="mt-8 font-display text-3xl leading-snug sm:text-4xl">{p}</p>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="grain bg-espresso py-24 text-ivory sm:py-32">
        <div className="container-luxe relative">
          <Reveal>
            <p className="eyebrow text-gold-light">Why choose us</p>
            <h2 className="mt-5 max-w-2xl text-5xl leading-[1.02] sm:text-6xl">
              Excellence, innovation, quality, <em className="text-gold-light">craftsmanship</em>
            </h2>
          </Reveal>
          <div className="mt-16 grid gap-px bg-ivory/10 md:grid-cols-3">
            {[...promises, ...values].slice(0, 6).map((p, i) => (
              <Reveal key={p.title} delay={(i % 3) * 100} className="bg-espresso p-8 sm:p-10">
                <p className="font-display text-lg text-gold-light">0{i + 1}</p>
                <h3 className="mt-6 text-3xl">{p.title}</h3>
                <p className="mt-4 text-sm leading-relaxed text-ivory/60">{p.text}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-linen">
        <div className="container-luxe grid grid-cols-2 lg:grid-cols-4">
          {stats.map((s, i) => (
            <Reveal key={s.label} delay={i * 100} className="py-14 text-center">
              <p className="font-display text-5xl text-gold sm:text-6xl"><CountUp value={s.value} /></p>
              <p className="mt-3 text-[11px] uppercase tracking-[0.24em] text-muted">{s.label}</p>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="py-24 sm:py-32">
        <div className="container-luxe">
          <Reveal className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
            <div>
              <p className="eyebrow">The showroom</p>
              <h2 className="mt-5 text-5xl leading-[1.02] sm:text-6xl">Real rooms, <em className="text-gold">real finishes</em></h2>
            </div>
            <Button to="/gallery" variant="outline">Full gallery</Button>
          </Reveal>
        </div>
        <div className="mt-14 flex gap-4 overflow-x-auto px-5 pb-4 sm:px-8 lg:px-12 [scrollbar-width:thin]">
          {gallery.slice(0, 10).map((g) => (
            <img key={g} src={g} alt="Grandeur Bath showroom" loading="lazy" className="h-80 w-auto shrink-0 object-cover sm:h-96" />
          ))}
        </div>
      </section>

      <BrandMarquee />
      <VisitCTA />
    </>
  )
}
