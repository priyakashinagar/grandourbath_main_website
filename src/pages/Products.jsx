import { useEffect, useMemo, useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import PageHero from '../components/PageHero'
import Button from '../components/Button'
import { ProductCard } from '../components/product/ProductBits'
import { Close } from '../components/Icons'
import { useStore } from '../store/StoreContext'
import { effectivePrice } from '../lib/product'
import Seo, { breadcrumbLd } from '../components/Seo'

const PAGE = 12

const GridIcon = () => (
  <svg viewBox="0 0 24 24" className="size-4" fill="none" stroke="currentColor" strokeWidth="1.25" aria-hidden>
    <rect x="4" y="4" width="6" height="6" /><rect x="14" y="4" width="6" height="6" /><rect x="4" y="14" width="6" height="6" /><rect x="14" y="14" width="6" height="6" />
  </svg>
)
const ListIcon = () => (
  <svg viewBox="0 0 24 24" className="size-4" fill="none" stroke="currentColor" strokeWidth="1.25" aria-hidden>
    <rect x="4" y="5" width="5" height="5" /><rect x="4" y="14" width="5" height="5" /><path d="M12 7.5h8M12 16.5h8" />
  </svg>
)
const SearchIcon = () => (
  <svg viewBox="0 0 24 24" className="size-4" fill="none" stroke="currentColor" strokeWidth="1.25" aria-hidden>
    <circle cx="11" cy="11" r="6.5" /><path d="m16 16 4 4" />
  </svg>
)

export default function Products() {
  const { publicProducts, categories } = useStore()
  const [params, setParams] = useSearchParams()
  const category = params.get('category') || 'all'
  const q = params.get('q') || ''
  const sort = params.get('sort') || 'latest'
  const [view, setView] = useState(() => {
    try { return localStorage.getItem('gb-view') || 'grid' } catch { return 'grid' }
  })
  const [shown, setShown] = useState(PAGE)
  const [filtersOpen, setFiltersOpen] = useState(false)

  const update = (patch) => {
    const next = new URLSearchParams(params)
    Object.entries(patch).forEach(([k, v]) => (v && v !== 'all' && !(k === 'sort' && v === 'latest') ? next.set(k, v) : next.delete(k)))
    setParams(next, { replace: true })
  }

  useEffect(() => setShown(PAGE), [category, q, sort])
  useEffect(() => {
    try { localStorage.setItem('gb-view', view) } catch { /* ignore */ }
  }, [view])

  const pricesEnabled = publicProducts.some((p) => effectivePrice(p) != null)

  const counts = useMemo(() => {
    const m = {}
    publicProducts.forEach((p) => (m[p.category] = (m[p.category] || 0) + 1))
    return m
  }, [publicProducts])

  const results = useMemo(() => {
    const term = q.trim().toLowerCase()
    const list = publicProducts.filter(
      (p) =>
        (category === 'all' || p.category === category) &&
        (!term || [p.name, p.brand, p.sku, p.shortDescription].some((f) => f?.toLowerCase().includes(term))),
    )
    const byPrice = (dir) => (a, b) => {
      const pa = effectivePrice(a), pb = effectivePrice(b)
      if (pa == null) return 1
      if (pb == null) return -1
      return dir * (pa - pb)
    }
    const sorters = {
      // Newest first; ERP products added the same day show in-stock and best-selling ones first
      latest: (a, b) =>
        new Date(b.createdAt) - new Date(a.createdAt) ||
        (b.status === 'in-stock') - (a.status === 'in-stock') ||
        (b.sold || 0) - (a.sold || 0),
      'name-asc': (a, b) => a.name.localeCompare(b.name),
      'name-desc': (a, b) => b.name.localeCompare(a.name),
      'price-asc': byPrice(1),
      'price-desc': byPrice(-1),
    }
    return [...list].sort(sorters[sort] || sorters.latest)
  }, [publicProducts, category, q, sort])

  const activeCat = categories.find((c) => c.slug === category)

  const categoryList = () => (
    <ul className="space-y-1">
      {[{ slug: 'all', name: 'All products' }, ...categories].map((c) => {
        const n = c.slug === 'all' ? publicProducts.length : counts[c.slug] || 0
        const on = category === c.slug
        return (
          <li key={c.slug}>
            <button
              type="button"
              onClick={() => { update({ category: c.slug }); setFiltersOpen(false) }}
              className={`flex w-full items-center justify-between border-l py-2 pl-4 text-left text-sm transition-colors ${
                on ? 'border-gold text-ink' : 'border-ink/10 text-muted hover:border-ink/40 hover:text-ink'
              }`}
            >
              <span className={on ? 'font-normal' : ''}>{c.name}</span>
              <span className="text-xs text-stone">{n}</span>
            </button>
          </li>
        )
      })}
    </ul>
  )

  return (
    <>
      <Seo
        title={activeCat ? `${activeCat.name} — Bathroom Products in Ghaziabad` : 'Bathroom Products — Basins, Faucets, Showers & More'}
        path={activeCat ? `/products?category=${activeCat.slug}` : '/products'}
        description={
          activeCat
            ? `${activeCat.name} at Grandeur Bath, Ghaziabad. ${activeCat.description} Enquire for price and availability.`
            : 'Browse wash basins, faucets, rain showers, bathtubs, drains, water tanks and surfaces at Grandeur Bath, Ghaziabad. Enquire on WhatsApp for price and availability.'
        }
        jsonLd={breadcrumbLd([['Home', '/'], ['Products', '/products'], ...(activeCat ? [[activeCat.name, `/products?category=${activeCat.slug}`]] : [])])}
      />
      <PageHero
        eyebrow="Products"
        title={activeCat ? activeCat.name : <>The <em className="text-gold">product</em> catalogue</>}
        lead={activeCat?.description || 'Basins, showers, faucets, tanks and surfaces — browse the range, then enquire for price and availability.'}
        crumbs={activeCat ? [['Products', '/products'], [activeCat.name]] : [['Products']]}
      />

      <section className="pb-24 pt-10 sm:pb-32">
        <div className="container-luxe grid gap-12 lg:grid-cols-[230px_1fr] lg:gap-16">
          <aside className="hidden lg:block">
            <div className="sticky top-28">
              <p className="eyebrow">Categories</p>
              <div className="mt-6">{categoryList()}</div>
            </div>
          </aside>

          <div>
            {/* Toolbar */}
            <div className="flex flex-col gap-4 border-b border-ink/10 pb-6 md:flex-row md:items-center md:justify-between">
              <label className="relative block md:w-80">
                <span className="sr-only">Search products</span>
                <span className="absolute left-0 top-1/2 -translate-y-1/2 text-muted"><SearchIcon /></span>
                <input
                  type="search"
                  value={q}
                  onChange={(e) => update({ q: e.target.value })}
                  placeholder="Search by name, brand or code"
                  className="w-full border-0 border-b border-ink/20 bg-transparent py-3 pl-7 pr-2 text-sm placeholder:text-muted/70 focus:border-gold focus:outline-none focus:ring-0"
                />
              </label>
              <div className="flex items-center gap-3">
                <button
                  type="button"
                  onClick={() => setFiltersOpen(true)}
                  className="border border-ink/20 px-4 py-2.5 text-[11px] uppercase tracking-[0.22em] lg:hidden"
                >
                  Filter
                </button>
                <label className="flex items-center gap-2 text-[11px] uppercase tracking-[0.22em] text-muted">
                  <span className="hidden sm:inline">Sort</span>
                  <select
                    value={sort}
                    onChange={(e) => update({ sort: e.target.value })}
                    className="border border-ink/20 bg-transparent py-2 pl-3 pr-8 text-xs normal-case tracking-normal text-ink focus:border-gold focus:outline-none focus:ring-0"
                  >
                    <option value="latest">Latest</option>
                    <option value="name-asc">Name: A to Z</option>
                    <option value="name-desc">Name: Z to A</option>
                    {pricesEnabled && <option value="price-asc">Price: low to high</option>}
                    {pricesEnabled && <option value="price-desc">Price: high to low</option>}
                  </select>
                </label>
                <div className="flex border border-ink/20" role="group" aria-label="Layout">
                  {[['grid', GridIcon], ['list', ListIcon]].map(([v, Icon]) => (
                    <button
                      key={v}
                      type="button"
                      onClick={() => setView(v)}
                      aria-pressed={view === v}
                      aria-label={`${v} view`}
                      className={`grid size-10 place-items-center transition-colors ${view === v ? 'bg-espresso text-ivory' : 'text-muted hover:text-ink'}`}
                    >
                      <Icon />
                    </button>
                  ))}
                </div>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-3 py-5 text-sm text-muted">
              <span>
                {results.length} {results.length === 1 ? 'product' : 'products'}
              </span>
              {activeCat && (
                <button type="button" onClick={() => update({ category: 'all' })} className="inline-flex items-center gap-1 border border-ink/15 px-3 py-1 text-xs text-ink hover:border-gold">
                  {activeCat.name} <Close className="size-3" />
                </button>
              )}
              {q && (
                <button type="button" onClick={() => update({ q: '' })} className="inline-flex items-center gap-1 border border-ink/15 px-3 py-1 text-xs text-ink hover:border-gold">
                  “{q}” <Close className="size-3" />
                </button>
              )}
            </div>

            {results.length === 0 ? (
              <div className="border border-dashed border-ink/20 px-6 py-20 text-center">
                <p className="font-display text-3xl">No products found</p>
                <p className="mt-3 text-sm text-muted">Try another search or category — or ask us, we likely have it.</p>
                <Button to="/contact" variant="outline" className="mt-8">Ask our team</Button>
              </div>
            ) : view === 'grid' ? (
              <div className="grid grid-cols-2 gap-x-4 gap-y-12 sm:gap-x-6 xl:grid-cols-3">
                {results.slice(0, shown).map((p) => (
                  <ProductCard key={p.id} product={p} />
                ))}
              </div>
            ) : (
              <div className="border-t border-ink/10">
                {results.slice(0, shown).map((p) => (
                  <ProductCard key={p.id} product={p} view="list" />
                ))}
              </div>
            )}

            {shown < results.length && (
              <div className="mt-16 flex flex-col items-center gap-4">
                <p className="text-xs uppercase tracking-[0.22em] text-muted">
                  Showing {shown} of {results.length}
                </p>
                <div className="h-px w-48 bg-ink/10">
                  <div className="h-px bg-gold transition-all duration-700" style={{ width: `${(shown / results.length) * 100}%` }} />
                </div>
                <Button variant="outline" arrow={false} onClick={() => setShown((s) => s + PAGE)} className="mt-2">
                  Load more
                </Button>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Mobile filter sheet */}
      <div className={`fixed inset-0 z-[60] lg:hidden ${filtersOpen ? 'visible' : 'invisible'}`}>
        <div className={`absolute inset-0 bg-espresso/50 transition-opacity ${filtersOpen ? 'opacity-100' : 'opacity-0'}`} onClick={() => setFiltersOpen(false)} />
        <div className={`absolute inset-x-0 bottom-0 max-h-[80vh] overflow-y-auto bg-ivory p-6 transition-transform duration-500 ease-luxe ${filtersOpen ? 'translate-y-0' : 'translate-y-full'}`}>
          <div className="mb-6 flex items-center justify-between">
            <p className="eyebrow">Categories</p>
            <button type="button" onClick={() => setFiltersOpen(false)} aria-label="Close filters"><Close /></button>
          </div>
          {categoryList()}
        </div>
      </div>
    </>
  )
}
