import { useEffect, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { ArrowRight, Close, Mail, Menu, Phone } from './Icons'
import { useStore } from '../store/StoreContext'
import { contact, shopUrl } from '../data/site'

const HomeIcon = () => (
  <svg viewBox="0 0 24 24" className="size-4" fill="currentColor" aria-hidden>
    <path d="M12 3 2.5 11.2l1.3 1.5L5 11.7V20a1 1 0 0 0 1 1h4.5v-6h3v6H18a1 1 0 0 0 1-1v-8.3l1.2 1 1.3-1.5z" />
  </svg>
)

const Chevron = ({ open }) => (
  <svg viewBox="0 0 24 24" className={`size-3.5 transition-transform ${open ? 'rotate-180' : ''}`} fill="none" stroke="currentColor" strokeWidth="2" aria-hidden>
    <path d="m6 9 6 6 6-6" />
  </svg>
)

const links = [
  ['/', 'Home'],
  ['/about', 'About Us'],
  ['/products', 'Our Products'],
  ['/gallery', 'Our Gallery'],
  ['/contact', 'Contact Us'],
]

const mobileExtra = [
  ['/collections', 'Our Brands'],
  ['/testimonials', 'Testimonials'],
  ['/faq', 'FAQ'],
]

export function ShopNow({ className = '' }) {
  return (
    <a
      href={shopUrl}
      target="_blank"
      rel="noopener noreferrer"
      className={`btn-gold group inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-[15px] font-semibold transition-all hover:-translate-y-0.5 ${className}`}
    >
      Shop Now <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" />
    </a>
  )
}

export default function Header() {
  const [scrolled, setScrolled] = useState(false)
  const [mega, setMega] = useState(false)
  const [drawer, setDrawer] = useState(false)
  const { pathname, search } = useLocation()
  const { categories, publicProducts } = useStore()
  const count = (slug) => publicProducts.filter((p) => p.category === slug).length

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    setMega(false)
    setDrawer(false)
  }, [pathname, search])

  useEffect(() => {
    document.body.style.overflow = drawer ? 'hidden' : ''
  }, [drawer])

  const isActive = (to) => (to === '/' ? pathname === '/' : pathname.startsWith(to))

  return (
    <header className="sticky top-0 z-50 px-3 pt-3 sm:px-5 sm:pt-4" onMouseLeave={() => setMega(false)}>
      <div
        className={`mx-auto flex max-w-[1440px] items-center gap-4 rounded-[28px] border border-black/5 px-3 py-2 transition-all duration-500 sm:px-4 ${
          scrolled || mega
            ? 'bg-white shadow-[0_14px_40px_-18px_rgba(60,40,20,0.35)]'
            : 'bg-white shadow-[0_10px_30px_-20px_rgba(60,40,20,0.3)]'
        }`}
      >
        {/* Logo */}
        <Link to="/" className="flex shrink-0 flex-col items-center px-2 leading-none" aria-label="Grandeur Bath — home">
          <img src="/images/logo/grandeur-logo-icon.png" alt="" className="h-9 w-auto sm:h-10" />
          <span className="mt-1 font-display text-[13px] font-medium tracking-wide text-ink">Grandeur <span className="text-gold-deep">Bath</span></span>
        </Link>

        {/* Desktop nav */}
        <nav className="ml-2 hidden items-center gap-1 lg:flex xl:ml-6" aria-label="Primary">
          {links.map(([to, label]) => {
            const active = isActive(to)
            const cls = `inline-flex items-center gap-2 rounded-full px-4 py-2.5 text-[15px] font-medium transition-all ${
              active ? 'btn-gold' : 'text-ink hover:bg-ink/5'
            }`
            if (to === '/products') {
              return (
                <div key={to} className="relative" onMouseEnter={() => setMega(true)}>
                  <Link to={to} className={cls} aria-expanded={mega}>
                    {label} <Chevron open={mega} />
                  </Link>
                </div>
              )
            }
            return (
              <NavLink key={to} to={to} end={to === '/'} className={cls} onMouseEnter={() => setMega(false)}>
                {to === '/' && <HomeIcon />}
                {label}
              </NavLink>
            )
          })}
        </nav>

        {/* Right */}
        <div className="ml-auto flex items-center gap-3 xl:gap-5">
          <a href={contact.phoneHref} className="hidden items-center gap-2 text-sm font-medium text-ink hover:text-gold-deep xl:flex">
            <Phone className="size-4" /> +91-882 637 7525
          </a>
          <span className="hidden h-6 w-px bg-ink/20 2xl:block" />
          <a href={`mailto:${contact.email}`} className="hidden items-center gap-2 text-sm font-medium text-ink hover:text-gold-deep 2xl:flex">
            <Mail className="size-4" /> {contact.email}
          </a>
          <ShopNow className="hidden sm:inline-flex" />
          <button type="button" className="grid size-11 place-items-center rounded-full bg-ink/5 lg:hidden" onClick={() => setDrawer(true)} aria-label="Open menu">
            <Menu className="size-5" />
          </button>
        </div>
      </div>

      {/* Products dropdown */}
      <div
        className={`absolute inset-x-3 top-full mx-auto hidden max-w-[1100px] pt-3 transition-all duration-500 ease-luxe sm:inset-x-5 lg:block ${
          mega ? 'visible translate-y-0 opacity-100' : 'invisible -translate-y-2 opacity-0'
        }`}
      >
        <div className="grid grid-cols-3 gap-3 rounded-3xl border border-white/60 bg-white p-5 shadow-[0_30px_60px_-30px_rgba(60,40,20,0.45)]">
          {categories.map((c) => (
            <Link key={c.id} to={`/products?category=${c.slug}`} className="group flex items-center gap-4 rounded-2xl p-3 transition-colors hover:bg-ivory">
              <div className="size-16 shrink-0 overflow-hidden rounded-xl bg-linen">
                {c.image && <img src={c.image} alt="" className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110" />}
              </div>
              <div>
                <p className="font-display text-lg leading-tight group-hover:text-gold-deep">{c.name}</p>
                <p className="mt-0.5 text-xs text-muted">{count(c.slug)} products</p>
              </div>
            </Link>
          ))}
          <Link to="/products" className="col-span-3 mt-1 flex items-center justify-between rounded-2xl bg-espresso px-5 py-3.5 text-sm text-ivory hover:bg-gold-deep">
            <span>Browse the full catalogue</span>
            <ArrowRight className="size-4" />
          </Link>
        </div>
      </div>

      {/* Mobile drawer */}
      <div className={`fixed inset-0 z-[60] lg:hidden ${drawer ? 'visible' : 'invisible'}`}>
        <div className={`absolute inset-0 bg-espresso/50 backdrop-blur-sm transition-opacity duration-500 ${drawer ? 'opacity-100' : 'opacity-0'}`} onClick={() => setDrawer(false)} />
        <div
          className={`absolute inset-y-0 right-0 flex w-[86%] max-w-sm flex-col overflow-y-auto bg-ivory p-6 transition-transform duration-500 ease-luxe ${
            drawer ? 'translate-x-0' : 'translate-x-full'
          }`}
        >
          <div className="flex items-center justify-between">
            <img src="/images/logo/grandeur-logo-icon.png" alt="" className="h-10" />
            <button type="button" onClick={() => setDrawer(false)} className="grid size-11 place-items-center rounded-full bg-ink/5" aria-label="Close menu">
              <Close className="size-5" />
            </button>
          </div>
          <nav className="mt-8 flex flex-col gap-1">
            {[...links, ...mobileExtra].map(([to, label]) => (
              <NavLink
                key={to}
                to={to}
                end={to === '/'}
                className={({ isActive: a }) => `rounded-full px-5 py-3 text-base font-medium ${a ? 'btn-gold' : 'hover:bg-ink/5'}`}
              >
                {label}
              </NavLink>
            ))}
          </nav>
          <ShopNow className="mt-6 justify-center py-3.5" />
          <div className="mt-auto space-y-3 pt-10 text-sm">
            <a href={contact.phoneHref} className="flex items-center gap-3"><Phone className="size-4 text-gold" /> {contact.phones[0]}</a>
            <a href={`mailto:${contact.email}`} className="flex items-center gap-3"><Mail className="size-4 text-gold" /> {contact.email}</a>
          </div>
        </div>
      </div>
    </header>
  )
}
