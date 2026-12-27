// Writes public/sitemap.xml and public/robots.txt from the site data. Runs before every build.
import { readFileSync, writeFileSync } from 'node:fs'

// Product pages come from the ERP catalogue on the backend; if it cannot be reached the sitemap lists the other pages only
const API = `${(process.env.VITE_API_URL || 'https://eshop.grandeurbath.com').replace(/\/$/, '')}/api`
let productSlugs = []
try {
  const res = await fetch(`${API}/products`, { signal: AbortSignal.timeout(20000) })
  const { products = [] } = await res.json()
  productSlugs = products.filter((p) => p.images?.length).map((p) => encodeURIComponent(p.id)) // the site shows products with a photo
} catch (e) {
  console.warn(`sitemap: products not reachable (${e.message}), product pages left out`)
}

const site = readFileSync(new URL('../src/data/site.js', import.meta.url), 'utf8')
const SITE_URL = site.match(/SITE_URL = '([^']+)'/)[1]
const catalog = JSON.parse(readFileSync(new URL('../src/data/products.json', import.meta.url), 'utf8'))
const today = new Date().toISOString().slice(0, 10)

const urls = [
  ['/', '1.0', 'weekly'],
  ['/products', '0.9', 'weekly'],
  ['/collections', '0.8', 'monthly'],
  ['/about', '0.7', 'monthly'],
  ['/gallery', '0.7', 'monthly'],
  ['/contact', '0.8', 'yearly'],
  ['/testimonials', '0.5', 'monthly'],
  ['/faq', '0.6', 'monthly'],
  ['/privacy-policy', '0.2', 'yearly'],
  ['/terms', '0.2', 'yearly'],
  ...catalog.flatMap((c) => [
    [`/collections/${c.slug}`, '0.7', 'monthly'],
    ...c.brands.map((b) => [`/collections/${c.slug}/${b.slug}`, '0.6', 'monthly']),
  ]),
  ...productSlugs.map((slug) => [`/products/${slug}`, '0.8', 'weekly']),
]

const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls
  .map(([path, priority, freq]) => `  <url><loc>${SITE_URL}${path}</loc><lastmod>${today}</lastmod><changefreq>${freq}</changefreq><priority>${priority}</priority></url>`)
  .join('\n')}
</urlset>
`
writeFileSync(new URL('../public/sitemap.xml', import.meta.url), xml)
writeFileSync(new URL('../public/robots.txt', import.meta.url), `User-agent: *\nAllow: /\n\nSitemap: ${SITE_URL}/sitemap.xml\n`)
console.log(`sitemap.xml: ${urls.length} URLs`)
