// Products from the company ERP, served by the backend (GET /api/products) — the same catalogue as the online store.
// Filled once at start-up (src/data/remote.js); empty when the backend cannot be reached, and the demo products are used.
import { categoryGroups, featuredIds, shopUrl } from './site'

export const liveProducts = []

// Never load photos from a computer or the local network; http photos are asked for over https
const LOCAL_HOST = /^(https?:)?\/\/(localhost|127(\.\d{1,3}){3}|0\.0\.0\.0|10(\.\d{1,3}){3}|192\.168(\.\d{1,3}){2}|172\.(1[6-9]|2\d|3[01])(\.\d{1,3}){2}|\[::1\])(?=[:/]|$)/i
const safeImg = (src) => (src && !LOCAL_HOST.test(src) ? src.replace(/^http:\/\//i, 'https://') : null)
const NOT_BRANDS = /^(general|misc\s*\/?\s*local|local)$/i

function toProduct(p, categoryOf) {
  const brand = NOT_BRANDS.test(p.brand || '') ? '' : p.brand || ''
  const finish = p.finish || p.color
  const extra = [p.type, finish && `${finish} finish`].filter(Boolean).join(', ')
  return {
    id: p.id,
    slug: p.id,
    name: p.name,
    category: categoryOf[p.group] || 'other',
    brand,
    sku: p.code,
    shortDescription: [p.type, finish].filter(Boolean).join(' · ') || brand,
    description: p.highlights?.length
      ? p.highlights.join('. ')
      : `${p.name}${brand ? ` by ${brand}` : ''}${extra ? ` (${extra})` : ''}. A genuine product with the manufacturer's warranty, available at the Grandeur Bath showroom in Sahibabad and on our online store.`,
    images: (p.images || []).map(safeImg).filter(Boolean),
    price: p.mrp || null,
    discountPrice: p.price && p.mrp && p.price < p.mrp ? p.price : null,
    status: p.stock > 0 ? 'in-stock' : 'out-of-stock',
    visibility: 'active',
    featured: false,
    variants: [],
    createdAt: p.added ? new Date(p.added).toISOString() : new Date(0).toISOString(),
    sold: p.sold || 0,
    shopUrl: `${shopUrl}/product/${encodeURIComponent(p.id)}`, // the same product on the online store
  }
}

export function setLiveProducts(list) {
  if (!Array.isArray(list) || !list.length) return
  const categoryOf = {}
  for (const [slug, groups] of Object.entries(categoryGroups)) groups.forEach((g) => (categoryOf[g] = slug))
  // This is a showroom site: products without a photo stay on the online store only
  const mapped = list.map((p) => toProduct(p, categoryOf)).filter((p) => p.images.length)
  // Home page picks: the admin's list, or the best-selling in-stock products
  const picked = featuredIds.length
    ? featuredIds.map((id) => mapped.find((p) => p.id === id)).filter(Boolean)
    : mapped.filter((p) => p.status === 'in-stock').sort((a, b) => b.sold - a.sold || b.createdAt.localeCompare(a.createdAt)).slice(0, 6)
  picked.forEach((p) => (p.featured = true))
  liveProducts.splice(0, liveProducts.length, ...mapped)
}
