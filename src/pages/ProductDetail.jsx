import { useEffect, useState } from 'react'
import { Link, Navigate, useParams } from 'react-router-dom'
import Reveal from '../components/Reveal'
import Button from '../components/Button'
import EnquiryForm from '../components/EnquiryForm'
import { Price, ProductCard, StatusBadge } from '../components/product/ProductBits'
import { Close, Phone, WhatsApp } from '../components/Icons'
import { useStore } from '../store/StoreContext'
import { getCategory } from '../data/catalog'
import { SITE_URL, contact, whatsappLink } from '../data/site'
import { STATUS, effectivePrice } from '../lib/product'
import NotFound from './NotFound'
import Seo, { breadcrumbLd } from '../components/Seo'

function Gallery({ images, name }) {
  const [active, setActive] = useState(0)
  const [zoom, setZoom] = useState(null)
  useEffect(() => setActive(0), [images])

  return (
    <div className="grid gap-4 md:grid-cols-[84px_1fr]">
      <div className="order-2 flex gap-3 overflow-x-auto md:order-1 md:flex-col">
        {images.map((src, i) => (
          <button
            key={src + i}
            type="button"
            onClick={() => setActive(i)}
            aria-label={`Show image ${i + 1}`}
            className={`size-20 shrink-0 overflow-hidden bg-white ring-1 transition-all ${active === i ? 'ring-gold' : 'ring-ink/10 opacity-60 hover:opacity-100'}`}
          >
            <img src={src} alt="" className="h-full w-full object-contain p-1" />
          </button>
        ))}
      </div>
      <div
        className="relative order-1 aspect-square cursor-zoom-in overflow-hidden bg-white md:order-2"
        onMouseMove={(e) => {
          const r = e.currentTarget.getBoundingClientRect()
          setZoom({ x: ((e.clientX - r.left) / r.width) * 100, y: ((e.clientY - r.top) / r.height) * 100 })
        }}
        onMouseLeave={() => setZoom(null)}
      >
        <img
          key={active}
          src={images[active]}
          alt={name}
          className="animate-fade-up h-full w-full object-contain p-6 transition-transform duration-300"
          style={zoom ? { transform: 'scale(1.8)', transformOrigin: `${zoom.x}% ${zoom.y}%` } : undefined}
        />
        {images.length > 1 && (
          <span className="absolute bottom-4 left-4 bg-ivory/90 px-3 py-1 text-[10px] uppercase tracking-[0.22em]">
            {active + 1} / {images.length}
          </span>
        )}
      </div>
    </div>
  )
}

export default function ProductDetail() {
  const { slug } = useParams()
  const { publicProducts, categoryBySlug } = useStore()
  const product = publicProducts.find((p) => p.slug === slug)
  const [choice, setChoice] = useState({})
  const [tab, setTab] = useState('description')
  const [enquiring, setEnquiring] = useState(false)

  useEffect(() => {
    setChoice({})
    setTab('description')
  }, [slug])

  useEffect(() => {
    document.body.style.overflow = enquiring ? 'hidden' : ''
    return () => { document.body.style.overflow = '' }
  }, [enquiring])

  // Old site used /products/<category> — send those to the filtered listing.
  if (!product && getCategory(slug)) return <Navigate to={`/products?category=${slug}`} replace />
  if (!product) return <NotFound />

  const cat = categoryBySlug(product.category)
  const variantText = Object.entries(choice).map(([k, v]) => `${k}: ${v}`).join(', ')
  const related = publicProducts.filter((p) => p.category === product.category && p.id !== product.id).slice(0, 4)
  const waText = `Hi Grandeur Bath, I'm interested in *${product.name}* (${product.sku})${variantText ? ` — ${variantText}` : ''}. Please share price and availability.\n${window.location.href}`

  const specs = [
    ['Category', cat?.name],
    ['Brand', product.brand],
    ['Product code', product.sku],
    ['Availability', STATUS[product.status]?.label],
    ...product.variants.map((v) => [v.name, v.options.join(', ')]),
  ].filter(([, v]) => v)

  return (
    <>
      <Seo
        title={`${product.name}${product.brand ? ` by ${product.brand}` : ''} — ${cat?.name ?? 'Bathroom'}`}
        path={`/products/${product.slug}`}
        description={`${product.shortDescription} Available at Grandeur Bath, Sahibabad, Ghaziabad — enquire for price and availability.`}
        image={product.images[0]}
        type="product"
        jsonLd={[
          {
            '@context': 'https://schema.org',
            '@type': 'Product',
            name: product.name,
            sku: product.sku,
            description: product.description,
            image: product.images.map((i) => (i.startsWith('http') ? i : `${SITE_URL}${i}`)),
            category: cat?.name,
            ...(product.brand && { brand: { '@type': 'Brand', name: product.brand } }),
            ...(effectivePrice(product) != null && {
              offers: {
                '@type': 'Offer',
                priceCurrency: 'INR',
                price: effectivePrice(product),
                availability: product.status === 'out-of-stock' ? 'https://schema.org/OutOfStock' : 'https://schema.org/InStock',
                seller: { '@id': `${SITE_URL}/#business` },
              },
            }),
          },
          breadcrumbLd([['Home', '/'], ['Products', '/products'], ...(cat ? [[cat.name, `/products?category=${cat.slug}`]] : []), [product.name, `/products/${product.slug}`]]),
        ]}
      />
      <section className="pt-6 sm:pt-8">
        <div className="container-luxe">
          <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-2 text-[11px] uppercase tracking-[0.22em] text-muted">
            <Link to="/" className="hover:text-gold">Home</Link>
            <span className="text-stone">/</span>
            <Link to="/products" className="hover:text-gold">Products</Link>
            {cat && (
              <>
                <span className="text-stone">/</span>
                <Link to={`/products?category=${cat.slug}`} className="hover:text-gold">{cat.name}</Link>
              </>
            )}
          </nav>

          <div className="mt-6 grid gap-12 lg:grid-cols-[1.15fr_1fr] lg:gap-20">
            <div className="lg:sticky lg:top-28 lg:self-start">
              <Gallery images={product.images} name={product.name} />
            </div>

            <div className="animate-fade-up">
              <div className="flex flex-wrap items-center gap-3">
                <p className="eyebrow">{product.brand || cat?.name}</p>
                <StatusBadge status={product.status} />
              </div>
              <h1 className="mt-5 text-5xl leading-[1] sm:text-6xl">{product.name}</h1>
              <p className="mt-3 text-xs uppercase tracking-[0.22em] text-muted">Code · {product.sku}</p>
              <div className="mt-8"><Price product={product} size="lg" /></div>
              <p className="mt-8 leading-relaxed text-muted">{product.shortDescription}</p>

              {product.variants.map((v) => (
                <fieldset key={v.name} className="mt-8">
                  <legend className="text-[11px] uppercase tracking-[0.24em] text-muted">
                    {v.name}
                    {choice[v.name] && <span className="ml-2 normal-case tracking-normal text-ink">— {choice[v.name]}</span>}
                  </legend>
                  <div className="mt-3 flex flex-wrap gap-2">
                    {v.options.map((o) => (
                      <button
                        key={o}
                        type="button"
                        onClick={() => setChoice((c) => ({ ...c, [v.name]: c[v.name] === o ? undefined : o }))}
                        aria-pressed={choice[v.name] === o}
                        className={`border px-4 py-2 text-sm transition-colors ${
                          choice[v.name] === o ? 'border-espresso bg-espresso text-ivory' : 'border-ink/20 hover:border-ink'
                        }`}
                      >
                        {o}
                      </button>
                    ))}
                  </div>
                </fieldset>
              ))}

              <div className="mt-10 grid gap-3 sm:grid-cols-2">
                <Button href={whatsappLink(waText)} target="_blank" rel="noreferrer" arrow={false} className="w-full">
                  <span className="flex items-center gap-3"><WhatsApp className="size-4" /> Enquire on WhatsApp</span>
                </Button>
                <Button variant="outline" arrow={false} onClick={() => setEnquiring(true)} className="w-full">
                  Send enquiry
                </Button>
              </div>
              {product.shopUrl && (
                <Button href={product.shopUrl} target="_blank" rel="noreferrer" variant="gold" className="mt-3 w-full">
                  {product.status === 'in-stock' ? 'Buy online on our store' : 'View on our online store'}
                </Button>
              )}
              <a href={contact.phoneHref} className="mt-5 inline-flex items-center gap-2 text-sm text-muted hover:text-gold">
                <Phone className="size-4" /> Prefer to talk? Call {contact.phones[0]}
              </a>

              <div className="mt-12 grid grid-cols-3 border-y border-ink/10 text-center text-[10px] uppercase tracking-[0.2em] text-muted">
                {['Genuine brand products', 'Installation support', 'After-sales service'].map((t, i) => (
                  <p key={t} className={`px-2 py-5 ${i ? 'border-l border-ink/10' : ''}`}>{t}</p>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 sm:py-28">
        <div className="container-luxe">
          <div className="flex gap-8 border-b border-ink/10" role="tablist">
            {[['description', 'Description'], ['specs', 'Specifications']].map(([k, l]) => (
              <button
                key={k}
                role="tab"
                aria-selected={tab === k}
                onClick={() => setTab(k)}
                className={`-mb-px border-b py-4 text-[11px] uppercase tracking-[0.26em] transition-colors ${tab === k ? 'border-gold text-ink' : 'border-transparent text-muted hover:text-ink'}`}
              >
                {l}
              </button>
            ))}
          </div>
          <div className="max-w-3xl py-10">
            {tab === 'description' ? (
              <p className="animate-fade-up whitespace-pre-line font-display text-2xl leading-relaxed text-ink/90">{product.description}</p>
            ) : (
              <dl className="animate-fade-up divide-y divide-ink/10 border-y border-ink/10">
                {specs.map(([k, v]) => (
                  <div key={k} className="grid grid-cols-[160px_1fr] gap-4 py-4 text-sm">
                    <dt className="text-muted">{k}</dt>
                    <dd>{v}</dd>
                  </div>
                ))}
              </dl>
            )}
          </div>
        </div>
      </section>

      {related.length > 0 && (
        <section className="bg-linen py-20 sm:py-28">
          <div className="container-luxe">
            <Reveal className="flex items-end justify-between gap-6">
              <div>
                <p className="eyebrow">You may also like</p>
                <h2 className="mt-4 text-4xl sm:text-5xl">Related products</h2>
              </div>
              <Link to={`/products?category=${product.category}`} className="link-underline hidden text-[11px] uppercase tracking-[0.24em] sm:inline-block">
                View all
              </Link>
            </Reveal>
            <div className="mt-12 grid grid-cols-2 gap-x-4 gap-y-12 sm:gap-x-6 lg:grid-cols-4">
              {related.map((p) => <ProductCard key={p.id} product={p} />)}
            </div>
          </div>
        </section>
      )}

      {/* Enquiry modal */}
      {enquiring && (
        <div className="fixed inset-0 z-[70] flex items-end justify-center sm:items-center sm:p-6" role="dialog" aria-modal="true" aria-label="Send enquiry">
          <div className="absolute inset-0 bg-espresso/60 backdrop-blur-sm" onClick={() => setEnquiring(false)} />
          <div className="animate-fade-up relative max-h-[92vh] w-full max-w-lg overflow-y-auto bg-ivory p-7 sm:p-10">
            <button type="button" onClick={() => setEnquiring(false)} className="absolute right-5 top-5 text-muted hover:text-ink" aria-label="Close">
              <Close />
            </button>
            <div className="flex items-center gap-4 border-b border-ink/10 pb-6">
              <img src={product.images[0]} alt="" className="size-16 bg-white object-contain p-1" />
              <div>
                <p className="text-[11px] uppercase tracking-[0.22em] text-gold">Enquiry</p>
                <p className="font-display text-2xl leading-tight">{product.name}</p>
                {variantText && <p className="text-xs text-muted">{variantText}</p>}
              </div>
            </div>
            <div className="mt-6">
              <EnquiryForm product={product} variant={variantText} compact />
            </div>
          </div>
        </div>
      )}
    </>
  )
}
