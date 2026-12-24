export const STATUS = {
  'in-stock': { label: 'In stock', dot: 'bg-emerald-600', badge: 'bg-emerald-50 text-emerald-800 ring-emerald-700/20' },
  'out-of-stock': { label: 'Out of stock', dot: 'bg-rose-600', badge: 'bg-rose-50 text-rose-800 ring-rose-700/20' },
  enquiry: { label: 'Enquiry only', dot: 'bg-gold', badge: 'bg-gold/10 text-gold-deep ring-gold/30' },
}

export const VISIBILITY = {
  active: { label: 'Active', badge: 'bg-emerald-50 text-emerald-800 ring-emerald-700/20' },
  draft: { label: 'Draft', badge: 'bg-amber-50 text-amber-800 ring-amber-700/20' },
  inactive: { label: 'Inactive', badge: 'bg-stone-100 text-stone-600 ring-stone-500/20' },
}

const inr = new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', maximumFractionDigits: 0 })

export const formatPrice = (n) => (n == null || n === '' ? null : inr.format(Number(n)))

/** The price a customer pays — discount when present and lower, else list price. */
export const effectivePrice = (p) => {
  const price = p.price == null || p.price === '' ? null : Number(p.price)
  const disc = p.discountPrice == null || p.discountPrice === '' ? null : Number(p.discountPrice)
  if (price != null && disc != null && disc < price) return disc
  return price
}

export const discountPercent = (p) => {
  const price = Number(p.price)
  const disc = Number(p.discountPrice)
  if (!price || !disc || disc >= price) return 0
  return Math.round(((price - disc) / price) * 100)
}

export const formatDate = (iso) =>
  new Date(iso).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' })

export const formatDateTime = (iso) =>
  new Date(iso).toLocaleString('en-IN', { day: 'numeric', month: 'short', hour: 'numeric', minute: '2-digit' })
