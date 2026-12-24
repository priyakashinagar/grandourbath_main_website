import { useEffect } from 'react'
import { SITE_URL } from '../data/site'

const DEFAULT_TITLE = 'Grandeur Bath | Luxury Bathroom Fittings & Sanitary Ware Showroom in Ghaziabad'
const DEFAULT_IMAGE = '/images/gallery/gallery-12.jpeg'

function upsert(selector, create, attrs) {
  let el = document.head.querySelector(selector)
  if (!el) {
    el = document.createElement(create)
    document.head.appendChild(el)
  }
  Object.entries(attrs).forEach(([k, v]) => el.setAttribute(k, v))
}

/**
 * Per-page SEO: title, description, canonical, Open Graph / Twitter tags and optional JSON-LD.
 * Tags are updated in <head> so there is never more than one of each.
 */
export default function Seo({ title, description, path, image = DEFAULT_IMAGE, type = 'website', noindex = false, jsonLd }) {
  const fullTitle = title ? `${title} | Grandeur Bath` : DEFAULT_TITLE
  const url = `${SITE_URL}${path ?? (typeof window !== 'undefined' ? window.location.pathname : '/')}`
  const img = image.startsWith('http') ? image : `${SITE_URL}${image}`

  useEffect(() => {
    document.title = fullTitle
    upsert('meta[name="description"]', 'meta', { name: 'description', content: description })
    upsert('meta[name="robots"]', 'meta', { name: 'robots', content: noindex ? 'noindex, follow' : 'index, follow, max-image-preview:large' })
    upsert('link[rel="canonical"]', 'link', { rel: 'canonical', href: url })
    const og = { 'og:title': fullTitle, 'og:description': description, 'og:url': url, 'og:image': img, 'og:type': type, 'og:site_name': 'Grandeur Bath', 'og:locale': 'en_IN' }
    Object.entries(og).forEach(([p, c]) => upsert(`meta[property="${p}"]`, 'meta', { property: p, content: c }))
    const tw = { 'twitter:card': 'summary_large_image', 'twitter:title': fullTitle, 'twitter:description': description, 'twitter:image': img }
    Object.entries(tw).forEach(([n, c]) => upsert(`meta[name="${n}"]`, 'meta', { name: n, content: c }))
  }, [fullTitle, description, url, img, type, noindex])

  if (!jsonLd) return null
  const blocks = Array.isArray(jsonLd) ? jsonLd : [jsonLd]
  return blocks.map((b, i) => (
    <script key={i} type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(b) }} />
  ))
}

export const breadcrumbLd = (items) => ({
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: items.map(([name, path], i) => ({
    '@type': 'ListItem',
    position: i + 1,
    name,
    item: `${SITE_URL}${path}`,
  })),
})
