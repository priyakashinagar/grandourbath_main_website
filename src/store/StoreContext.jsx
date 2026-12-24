import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react'
import { categories as collections } from '../data/catalog'
import { seedProducts } from '../data/seedProducts'

/*
 * Front-end data layer. Products and categories come from local data files for now;
 * enquiries are kept in the browser. When the backend / admin panel is built,
 * swap these for API calls — pages only use useStore(), so nothing else changes.
 */

const ENQUIRY_KEY = 'grandeur-enquiries-v1'

const categories = collections.map((c) => ({
  id: c.slug,
  slug: c.slug,
  name: c.title,
  description: c.tagline,
  image: c.image,
}))

const loadEnquiries = () => {
  try {
    return JSON.parse(localStorage.getItem(ENQUIRY_KEY)) || []
  } catch {
    return []
  }
}

const StoreContext = createContext(null)

export function StoreProvider({ children }) {
  const [enquiries, setEnquiries] = useState(loadEnquiries)

  useEffect(() => {
    try {
      localStorage.setItem(ENQUIRY_KEY, JSON.stringify(enquiries))
    } catch {
      /* storage unavailable — enquiry still shown as sent; WhatsApp is offered as backup */
    }
  }, [enquiries])

  // TODO(backend): POST the enquiry to the server here.
  const addEnquiry = useCallback((enquiry) => {
    setEnquiries((list) => [
      { ...enquiry, id: `e${Date.now().toString(36)}`, status: 'new', createdAt: new Date().toISOString() },
      ...list,
    ])
  }, [])

  const value = useMemo(
    () => ({
      categories,
      products: seedProducts,
      publicProducts: seedProducts.filter((p) => p.visibility === 'active'),
      categoryBySlug: (slug) => categories.find((c) => c.slug === slug),
      enquiries,
      addEnquiry,
    }),
    [enquiries, addEnquiry],
  )

  return <StoreContext.Provider value={value}>{children}</StoreContext.Provider>
}

// eslint-disable-next-line react-refresh/only-export-components
export const useStore = () => useContext(StoreContext)
