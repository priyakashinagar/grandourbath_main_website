import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react'
import { categories as collections } from '../data/catalog'
import { seedProducts } from '../data/seedProducts'
import { liveProducts } from '../data/liveProducts'
import { postJson } from '../lib/api'

/*
 * Front-end data layer. Categories come from the admin's content and products from the company ERP
 * (both loaded before the first render, see src/data/remote.js); the demo products are only used when the
 * backend cannot be reached. Enquiries go to the backend and show up in the admin panel (Enquiries).
 * A copy is kept in the browser so the visitor's sent enquiries survive a reload.
 */

const ENQUIRY_KEY = 'grandeur-enquiries-v1'

const loadEnquiries = () => {
  try {
    return JSON.parse(localStorage.getItem(ENQUIRY_KEY)) || []
  } catch {
    return []
  }
}

// The backend's enquiry shape (POST /api/enquiries)
const toBackend = (e) => ({
  source: 'main-site',
  kind: e.product ? 'quote' : 'contact',
  name: e.name.trim(),
  phone: e.phone.trim(),
  email: e.email?.trim() || undefined,
  message: [e.subject, e.message, e.variant && `Option: ${e.variant}`].filter(Boolean).join('\n').slice(0, 2000),
  items: e.product ? [{ code: String(e.product.sku || e.product.id).slice(0, 40), name: e.product.name.slice(0, 200), qty: 1 }] : undefined,
})

const StoreContext = createContext(null)

export function StoreProvider({ children }) {
  const [enquiries, setEnquiries] = useState(loadEnquiries)

  useEffect(() => {
    try {
      localStorage.setItem(ENQUIRY_KEY, JSON.stringify(enquiries))
    } catch {
      /* storage unavailable — the enquiry is still sent to the backend */
    }
  }, [enquiries])

  // Sends the enquiry to the admin panel; returns { ok, message }
  const addEnquiry = useCallback(async (enquiry) => {
    const res = await postJson('/enquiries', toBackend(enquiry))
    if (res.ok) {
      setEnquiries((list) => [{ ...enquiry, id: res.id || `e${Date.now().toString(36)}`, status: 'new', createdAt: new Date().toISOString() }, ...list])
    }
    return res
  }, [])

  const value = useMemo(() => {
    const categories = collections.map((c) => ({ id: c.slug, slug: c.slug, name: c.title, description: c.tagline, image: c.image }))
    const products = liveProducts.length ? liveProducts : seedProducts
    return {
      categories,
      products,
      publicProducts: products.filter((p) => p.visibility === 'active'),
      categoryBySlug: (slug) => categories.find((c) => c.slug === slug),
      enquiries,
      addEnquiry,
    }
  }, [enquiries, addEnquiry])

  return <StoreContext.Provider value={value}>{children}</StoreContext.Provider>
}

// eslint-disable-next-line react-refresh/only-export-components
export const useStore = () => useContext(StoreContext)
