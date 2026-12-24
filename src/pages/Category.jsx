import { Link, useParams } from 'react-router-dom'
import PageHero from '../components/PageHero'
import Reveal from '../components/Reveal'
import Sections from '../components/Sections'
import VisitCTA from '../components/VisitCTA'
import { ArrowUpRight } from '../components/Icons'
import { brandSummary, categories, getCategory, toSections } from '../data/catalog'
import NotFound from './NotFound'
import Seo, { breadcrumbLd } from '../components/Seo'

export default function Category() {
  const { category } = useParams()
  const c = getCategory(category)
  if (!c) return <NotFound />

  const sections = toSections(c.intro)
  const [lead, ...rest] = sections

  return (
    <>
      <Seo
        title={`${c.title} — Brands & Products in Ghaziabad`}
        path={`/collections/${c.slug}`}
        description={`${c.title} in Ghaziabad & Delhi NCR from ${c.brands.map((b) => b.name).join(', ')}. ${c.tagline}`.slice(0, 300)}
        image={c.image}
        jsonLd={breadcrumbLd([['Home', '/'], ['Brands', '/collections'], [c.title, `/collections/${c.slug}`]])}
      />
      <PageHero
        eyebrow={`Collection · ${c.brands.length} brands`}
        title={c.title}
        lead={c.tagline}
        image={c.image}
        crumbs={[['Collections', '/collections'], [c.title]]}
      />

      <section className="py-24 sm:py-32">
        <div className="container-luxe">
          <Reveal className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="eyebrow">We serve brands</p>
              <h2 className="mt-5 text-4xl sm:text-5xl">The houses we carry</h2>
            </div>
          </Reveal>
          <div className="mt-14 grid gap-x-6 gap-y-14 sm:grid-cols-2 lg:grid-cols-3">
            {c.brands.map((b, i) => (
              <Reveal key={b.slug} delay={(i % 3) * 100}>
                <Link to={`/collections/${c.slug}/${b.slug}`} className="group block">
                  <div className="relative aspect-[4/3] overflow-hidden bg-linen">
                    {b.image && (
                      <img
                        src={b.image}
                        alt={b.name}
                        loading="lazy"
                        className="h-full w-full object-cover transition-transform duration-[1.6s] ease-luxe group-hover:scale-105"
                      />
                    )}
                    {b.logo && (
                      <div className="absolute left-4 top-4 bg-white/95 p-2 shadow-sm">
                        <img src={b.logo} alt="" className="h-8 w-auto max-w-[96px] object-contain" />
                      </div>
                    )}
                  </div>
                  <div className="mt-5 flex items-start justify-between gap-4">
                    <h3 className="text-2xl leading-tight transition-colors group-hover:text-gold">{b.name}</h3>
                    <ArrowUpRight className="mt-1 size-5 shrink-0 text-gold transition-transform duration-500 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                  </div>
                  <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-muted">{brandSummary(b)}</p>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {lead && (
        <section className="bg-linen py-24 sm:py-32">
          <div className="container-luxe grid gap-14 lg:grid-cols-[1fr_1.6fr] lg:gap-24">
            <Reveal className="lg:sticky lg:top-32 lg:self-start">
              <p className="eyebrow">About this collection</p>
              <h2 className="mt-5 text-4xl leading-tight sm:text-5xl">{lead.heading}</h2>
              {lead.paragraphs.map((p, i) => (
                <p key={i} className="mt-6 leading-relaxed text-muted">{p}</p>
              ))}
            </Reveal>
            <Sections sections={rest} />
          </div>
        </section>
      )}

      <section className="py-20">
        <div className="container-luxe">
          <p className="eyebrow">More collections</p>
          <div className="mt-8 grid grid-cols-2 gap-4 md:grid-cols-5">
            {categories
              .filter((o) => o.slug !== c.slug)
              .map((o) => (
                <Link key={o.slug} to={`/collections/${o.slug}`} className="group relative block aspect-[3/4] overflow-hidden">
                  <img src={o.image} alt="" loading="lazy" className="h-full w-full object-cover transition-transform duration-1000 group-hover:scale-110" />
                  <div className="absolute inset-0 bg-gradient-to-t from-espresso/80 to-transparent" />
                  <p className="absolute inset-x-4 bottom-4 font-display text-xl text-ivory">{o.title}</p>
                </Link>
              ))}
          </div>
        </div>
      </section>
      <VisitCTA />
    </>
  )
}
