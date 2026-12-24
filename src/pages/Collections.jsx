import { Link } from 'react-router-dom'
import PageHero from '../components/PageHero'
import Reveal from '../components/Reveal'
import Button from '../components/Button'
import VisitCTA from '../components/VisitCTA'
import { categories } from '../data/catalog'
import Seo, { breadcrumbLd } from '../components/Seo'

export default function Collections() {
  return (
    <>
      <Seo
        title="Our Brands — Duravit, Kohler, Roca, Brizo, Delta & Viega"
        path="/collections"
        description="Explore the international bathroom brands at Grandeur Bath, Ghaziabad: Duravit, Kohler, Brizo, Delta, Viega, ACO, Oyster, Neotra and more across sanitary ware, faucets, drainage, plumbing and surfaces."
        jsonLd={breadcrumbLd([['Home', '/'], ['Brands', '/collections']])}
      />
      <PageHero
        eyebrow="The collections"
        title={<>Everything for the <em className="text-gold">bath</em>, under one roof</>}
        lead="Six departments and twenty specialist brands — from the basin you see every morning to the drain you never will."
        crumbs={[['Collections']]}
      />

      <section className="py-20 sm:py-28">
        <div className="container-luxe space-y-24 sm:space-y-32">
          {categories.map((c, i) => (
            <div key={c.slug} className="grid items-center gap-10 lg:grid-cols-2 lg:gap-20">
              <Reveal className={i % 2 ? 'lg:order-2' : ''}>
                <Link to={`/collections/${c.slug}`} className="group block overflow-hidden">
                  <img
                    src={c.image}
                    alt={c.title}
                    loading="lazy"
                    className="aspect-[5/4] w-full object-cover transition-transform duration-[1.6s] ease-luxe group-hover:scale-105"
                  />
                </Link>
              </Reveal>
              <Reveal delay={120}>
                <p className="font-display text-6xl text-gold/50">0{i + 1}</p>
                <h2 className="mt-2 text-4xl sm:text-5xl">{c.title}</h2>
                <p className="mt-5 max-w-md leading-relaxed text-muted">{c.tagline}</p>
                <ul className="mt-8 flex flex-wrap gap-2">
                  {c.brands.map((b) => (
                    <li key={b.slug}>
                      <Link
                        to={`/collections/${c.slug}/${b.slug}`}
                        className="inline-block border border-ink/15 px-4 py-2 text-xs tracking-wide transition-colors hover:border-gold hover:text-gold"
                      >
                        {b.name}
                      </Link>
                    </li>
                  ))}
                </ul>
                <Button to={`/collections/${c.slug}`} variant="outline" className="mt-10">
                  Explore {c.title}
                </Button>
              </Reveal>
            </div>
          ))}
        </div>
      </section>
      <VisitCTA />
    </>
  )
}
