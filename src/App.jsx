import { Navigate, Route, Routes, useParams } from 'react-router-dom'
import Layout from './components/Layout'
import Home from './pages/Home'
import About from './pages/About'
import Collections from './pages/Collections'
import Category from './pages/Category'
import Brand from './pages/Brand'
import Products from './pages/Products'
import ProductDetail from './pages/ProductDetail'
import Gallery from './pages/Gallery'
import Contact from './pages/Contact'
import { Faq, Legal, Testimonials } from './pages/InfoPages'
import NotFound from './pages/NotFound'

/** Keeps old /products/<category>/<brand>/... URLs from the previous site working. */
function LegacyProduct() {
  const { category = '', brand } = useParams()
  const cat = category.replace('sanitary-ware-and-wellness', 'sanitary-ware-wellness')
  const slug = brand && brand !== 'index.html' && brand.replace(/-\d+$/, '').replace(/\s+/g, '-')
  return <Navigate to={slug ? `/collections/${cat}/${slug}` : `/products?category=${cat}`} replace />
}

export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route index element={<Home />} />
        <Route path="about" element={<About />} />
        <Route path="products" element={<Products />} />
        <Route path="products/:slug" element={<ProductDetail />} />
        <Route path="products/:category/:brand/*" element={<LegacyProduct />} />
        <Route path="collections" element={<Collections />} />
        <Route path="collections/:category" element={<Category />} />
        <Route path="collections/:category/:brand" element={<Brand />} />
        <Route path="gallery" element={<Gallery />} />
        <Route path="testimonials" element={<Testimonials />} />
        <Route path="faq" element={<Faq />} />
        <Route path="privacy-policy" element={<Legal doc="privacy" />} />
        <Route path="terms" element={<Legal doc="terms" />} />
        <Route path="contact" element={<Contact />} />
        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  )
}
