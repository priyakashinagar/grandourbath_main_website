import { Link, useParams } from 'react-router-dom'
import Reveal from '../components/Reveal'
import Button from '../components/Button'
import Sections, { slugify } from '../components/Sections'
import VisitCTA from '../components/VisitCTA'
import { Download, WhatsApp } from '../components/Icons'
import { getBrand, getCategory, toSections } from '../data/catalog'
import { whatsappLink } from '../data/site'
import NotFound from './NotFound'
import Seo, { breadcrumbLd } from '../components/Seo'

export default function Brand() {
  const { category, brand } = useParams()
  const c = getCategory(category)
  const b = getBrand(category, brand)
  if (!c || !b) return <NotFound />

  const sections = toSections(b.blocks)
  const [lead, ...rest] = sections
  const toc = rest.filter((s) => s.heading)
  const siblings = c.brands.filter((o) => o.slug !== b.slug)

  return (
    <>
      <Seo
        title={`${b.name} in Ghaziabad — Sales, Installation & Service`}
        path={`/collections/${c.slug}/${b.slug}`}
        description={(lead?.paragraphs[0] || `${b.name} available at Grandeur Bath, Sahibabad, Ghaziabad.`).slice(0, 300)}
        image={b.image || undefined}
        jsonLd={breadcrumbLd([['Home', '/'], ['Brands', '/collections'], [c.title, `/collections/${c.slug}`], [b.name, `/collections/${c.slug}/${b.slug}`]])}
      />
      <section className="pt-6 sm:pt-8">
        <div className="container-luxe">
          <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-2 text-[11px] uppercase tracking-[0.22em] text-muted">
            <Link to="/" className="hover:text-gold">Home</Link>
            <span className="text-stone">/</span>
            <Link to="/collections" className="hover:text-gold">Collections</Link>
            <span className="text-stone">/</span>
            <Link to={`/collections/${c.slug}`} className="hover:text-gold">{c.title}</Link>
          </nav>

          <div className="mt-6 grid gap-12 lg:grid-cols-[1.1fr_1fr] lg:items-center lg:gap-20">
            <div className="animate-fade-up relative order-2 lg:order-1">
              <div className="aspect-[4/3] overflow-hidden bg-linen">
                {b.image && <img src={b.image} alt={b.name} className="animate-slow-zoom h-full w-full object-cover" />}
              </div>
              {b.logo && (
                <div className="absolute -bottom-8 right-6 bg-white p-4 shadow-[0_20px_40px_-20px_rgba(36,25,19,0.35)]">
                  <img src={b.logo} alt={`${b.name} logo`} className="h-12 w-auto max-w-[140px] object-contain" />
                </div>
              )}
            </div>
            <div className="animate-fade-up order-1 [animation-delay:150ms] lg:order-2">
              <p className="eyebrow">{c.title}</p>
              <h1 className="mt-5 text-5xl leading-[1] sm:text-6xl">{b.name}</h1>
              {lead?.heading && <p className="mt-6 font-display text-2xl italic text-gold">{lead.heading}</p>}
              {lead?.paragraphs[0] && <p className="mt-5 leading-relaxed text-muted">{lead.paragraphs[0]}</p>}
              <div className="mt-10 flex flex-wrap gap-4">
                <Button href={whatsappLink(`Hi, I'd like to know more about ${b.name}.`)} target="_blank" rel="noreferrer" arrow={false}>
                  <span className="flex items-center gap-3"><WhatsApp className="size-4" /> Enquire now</span>
                </Button>
                {b.brochure && (
                  <Button href={b.brochure} target="_blank" rel="noreferrer" variant="outline" arrow={false}>
                    <span className="flex items-center gap-3"><Download /> Brochure</span>
                  </Button>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-24 sm:py-32">
        <div className="container-luxe grid gap-14 lg:grid-cols-[260px_1fr] lg:gap-24">
          <aside className="hidden lg:block">
            <div className="sticky top-32">
              <p className="eyebrow">On this page</p>
              <ol className="mt-6 space-y-3 border-l border-ink/10">
                {toc.map((s) => (
                  <li key={s.heading}>
                    <a href={`#${slugify(s.heading)}`} className="-ml-px block border-l border-transparent pl-4 text-sm text-muted transition-colors hover:border-gold hover:text-ink">
                      {s.heading}
                    </a>
                  </li>
                ))}
              </ol>
            </div>
          </aside>
          <div className="max-w-3xl">
            {lead?.paragraphs.slice(1).map((p, i) => (
              <p key={i} className="mb-6 leading-relaxed text-muted">{p}</p>
            ))}
            <Sections sections={rest} />
          </div>
        </div>
      </section>

      {siblings.length > 0 && (
        <section className="bg-linen py-20 sm:py-24">
          <div className="container-luxe">
            <Reveal>
              <p className="eyebrow">Also in {c.title}</p>
            </Reveal>
            <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {siblings.map((o, i) => (
                <Reveal key={o.slug} delay={i * 80}>
                  <Link to={`/collections/${c.slug}/${o.slug}`} className="group block">
                    <div className="aspect-[4/3] overflow-hidden bg-ivory">
                      {o.image && <img src={o.image} alt="" loading="lazy" className="h-full w-full object-cover transition-transform duration-1000 group-hover:scale-105" />}
                    </div>
                    <p className="mt-4 font-display text-xl transition-colors group-hover:text-gold">{o.name}</p>
                  </Link>
                </Reveal>
              ))}
            </div>
          </div>
        </section>
      )}
      <VisitCTA />
    </>
  )
}
