import { Link } from 'react-router-dom'
import { STATUS, discountPercent, effectivePrice, formatPrice } from '../../lib/product'
import { useStore } from '../../store/StoreContext'
import { ArrowUpRight } from '../Icons'

export function StatusBadge({ status, className = '' }) {
  const s = STATUS[status] ?? STATUS.enquiry
  return (
    <span className={`inline-flex items-center gap-2 rounded-full px-3 py-1 text-[10px] font-normal uppercase tracking-[0.18em] ring-1 ring-inset ${s.badge} ${className}`}>
      <span className={`size-1.5 rounded-full ${s.dot}`} />
      {s.label}
    </span>
  )
}

export function Price({ product, size = 'sm' }) {
  const final = effectivePrice(product)
  if (final == null) {
    return <span className={`${size === 'lg' ? 'text-lg' : 'text-sm'} italic text-muted`}>Price on request</span>
  }
  const off = discountPercent(product)
  return (
    <span className="inline-flex flex-wrap items-baseline gap-x-3 gap-y-1">
      <span className={`font-display ${size === 'lg' ? 'text-4xl' : 'text-2xl'} text-ink`}>{formatPrice(final)}</span>
      {off > 0 && (
        <>
          <span className="text-sm text-muted line-through">{formatPrice(product.price)}</span>
          <span className="text-[11px] uppercase tracking-[0.18em] text-gold-deep">{off}% off</span>
        </>
      )}
    </span>
  )
}

export function ProductCard({ product, view = 'grid' }) {
  const { categoryBySlug } = useStore()
  const cat = categoryBySlug(product.category)
  const href = `/products/${product.slug}`

  if (view === 'list') {
    return (
      <Link to={href} className="group grid gap-6 border-b border-ink/10 py-8 sm:grid-cols-[220px_1fr_auto] sm:items-center">
        <div className="relative aspect-square overflow-hidden bg-white">
          <img src={product.images[0]} alt={product.name} loading="lazy" className="h-full w-full object-cover transition-transform duration-[1.2s] ease-luxe group-hover:scale-105" />
        </div>
        <div>
          <p className="text-[11px] uppercase tracking-[0.24em] text-gold">{product.brand || cat?.name}</p>
          <h3 className="mt-2 text-3xl leading-tight transition-colors group-hover:text-gold">{product.name}</h3>
          <p className="mt-3 max-w-xl text-sm leading-relaxed text-muted">{product.shortDescription}</p>
          <div className="mt-4 flex flex-wrap items-center gap-4">
            <StatusBadge status={product.status} />
            <span className="text-xs text-muted">{product.sku}</span>
          </div>
        </div>
        <div className="flex items-center gap-6 sm:flex-col sm:items-end">
          <Price product={product} />
          <span className="inline-flex items-center gap-2 text-[11px] uppercase tracking-[0.24em]">
            View <ArrowUpRight className="size-4 text-gold" />
          </span>
        </div>
      </Link>
    )
  }

  return (
    <Link to={href} className="group block">
      <div className="relative aspect-square overflow-hidden bg-white">
        <img
          src={product.images[0]}
          alt={product.name}
          loading="lazy"
          className={`absolute inset-0 h-full w-full object-cover transition-all duration-[1.2s] ease-luxe group-hover:scale-105 ${product.images[1] ? 'group-hover:opacity-0' : ''}`}
        />
        {product.images[1] && (
          <img
            src={product.images[1]}
            alt=""
            loading="lazy"
            className="absolute inset-0 h-full w-full scale-105 object-cover opacity-0 transition-all duration-[1.2s] ease-luxe group-hover:scale-100 group-hover:opacity-100"
          />
        )}
        <div className="absolute left-3 top-3 flex flex-col items-start gap-2">
          {product.featured && (
            <span className="bg-espresso px-2.5 py-1 text-[10px] uppercase tracking-[0.2em] text-gold-light">Featured</span>
          )}
          {discountPercent(product) > 0 && (
            <span className="bg-gold px-2.5 py-1 text-[10px] uppercase tracking-[0.2em] text-espresso">−{discountPercent(product)}%</span>
          )}
        </div>
        <span className="absolute inset-x-3 bottom-3 translate-y-3 bg-ivory/95 py-3 text-center text-[11px] uppercase tracking-[0.24em] opacity-0 backdrop-blur transition-all duration-500 group-hover:translate-y-0 group-hover:opacity-100">
          View details
        </span>
      </div>
      <div className="mt-5">
        <div className="flex items-center justify-between gap-3">
          <p className="truncate text-[11px] uppercase tracking-[0.22em] text-gold">{product.brand || cat?.name}</p>
          <span className={`size-1.5 shrink-0 rounded-full ${STATUS[product.status]?.dot}`} title={STATUS[product.status]?.label} />
        </div>
        <h3 className="mt-2 text-2xl leading-tight transition-colors group-hover:text-gold">{product.name}</h3>
        <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-muted">{product.shortDescription}</p>
        <div className="mt-3">
          <Price product={product} />
        </div>
      </div>
    </Link>
  )
}
