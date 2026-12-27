// Loads the website's data from the backend before the first render (called in main.jsx):
// contact details, home page, FAQ/legal, category and brand pages (GET /api/main-site, edited in the admin panel)
// and the products (GET /api/products, from the company ERP).
// If the backend cannot be reached, the content built into the site is shown instead, so the site never goes blank.
import { getJson } from '../lib/api'
import { setSiteContent } from './site'
import { setPagesContent } from './pages'
import { setCatalog } from './catalog'
import { setLiveProducts } from './liveProducts'

export async function loadRemoteData() {
  const [content, products] = await Promise.allSettled([getJson('/main-site', 8000), getJson('/products', 12000)])
  if (content.status === 'fulfilled' && content.value?.content) {
    const c = content.value.content
    setSiteContent(c)
    setPagesContent(c.mainPages)
    setCatalog(c.mainCatalog)
  } else {
    console.warn('Website content not reachable, showing the built-in content.', content.reason)
  }
  // After the content, so the admin's category mapping and featured list are used
  if (products.status === 'fulfilled') setLiveProducts(products.value?.products)
  else console.warn('Products not reachable, showing the built-in products.', products.reason)
}
