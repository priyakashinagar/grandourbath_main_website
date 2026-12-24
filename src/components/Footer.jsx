import { Link } from 'react-router-dom'
import Logo from './Logo'
import { useStore } from '../store/StoreContext'
import { contact, socials, whatsappLink } from '../data/site'
import { ShopNow } from './Header'
import { ArrowUpRight } from './Icons'

export default function Footer() {
  const { categories } = useStore()
  return (
    <footer className="grain bg-espresso text-ivory/80">
      <div className="container-luxe relative">
        <div className="grid gap-10 border-b border-ivory/10 py-16 md:grid-cols-[1.4fr_1fr] md:items-end md:py-20">
          <h2 className="font-display text-4xl leading-[1.05] text-ivory sm:text-5xl lg:text-6xl">
            A luxury <em className="text-gold-light">in itself.</em>
          </h2>
          <div className="flex flex-wrap items-center gap-4 md:justify-end">
            <ShopNow className="py-3.5" />
            <a
              href={whatsappLink()}
              target="_blank"
              rel="noreferrer"
              className="group inline-flex items-center gap-3 border border-ivory/25 px-6 py-4 text-[11px] uppercase tracking-[0.28em] text-ivory transition-colors hover:border-gold hover:bg-gold hover:text-espresso"
            >
              Chat on WhatsApp <ArrowUpRight className="size-4" />
            </a>
          </div>
        </div>

        <div className="grid gap-12 py-16 sm:grid-cols-2 lg:grid-cols-[1.3fr_1fr_1fr_1.2fr]">
          <div>
            <Logo light />
            <p className="mt-6 max-w-xs text-sm leading-relaxed text-ivory/60">
              Since 2005, bringing bathroom designs that were earlier not seen in Indian markets to homes, hotels and
              studios across Delhi NCR.
            </p>
            <div className="mt-8 flex flex-wrap gap-x-5 gap-y-2">
              {socials.map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  target="_blank"
                  rel="noreferrer"
                  className="link-underline text-[11px] uppercase tracking-[0.22em] text-ivory/70 hover:text-gold-light"
                >
                  {s.label}
                </a>
              ))}
            </div>
          </div>

          <div>
            <p className="text-[11px] uppercase tracking-[0.28em] text-gold-light">Products</p>
            <ul className="mt-6 space-y-3 text-sm">
              {categories.map((c) => (
                <li key={c.id}>
                  <Link to={`/products?category=${c.slug}`} className="transition-colors hover:text-gold-light">
                    {c.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="text-[11px] uppercase tracking-[0.28em] text-gold-light">Quick links</p>
            <ul className="mt-6 space-y-3 text-sm">
              {[
                ['/products', 'All products'],
                ['/collections', 'Our brands'],
                ['/about', 'About us'],
                ['/gallery', 'Gallery'],
                ['/testimonials', 'Testimonials'],
                ['/faq', 'FAQ'],
                ['/contact', 'Contact & enquiry'],
              ].map(([to, l]) => (
                <li key={to}><Link to={to} className="hover:text-gold-light">{l}</Link></li>
              ))}
            </ul>
          </div>

          <div>
            <p className="text-[11px] uppercase tracking-[0.28em] text-gold-light">Showroom</p>
            <address className="mt-6 space-y-3 text-sm not-italic leading-relaxed">
              <a href={contact.mapLink} target="_blank" rel="noreferrer" className="block hover:text-gold-light">
                {contact.address}
              </a>
              {contact.phones.map((p) => (
                <a key={p} href={`tel:${p.replace(/\s/g, '')}`} className="block hover:text-gold-light">
                  {p}
                </a>
              ))}
              <a href={`mailto:${contact.email}`} className="block hover:text-gold-light">
                {contact.email}
              </a>
              <p className="text-ivory/50">{contact.hours}</p>
            </address>
          </div>
        </div>

        <div className="flex flex-col gap-3 border-t border-ivory/10 py-8 text-xs text-ivory/45 sm:flex-row sm:justify-between">
          <p>© {new Date().getFullYear()} Grandeur Bath, Ghaziabad. All rights reserved.</p>
          <p className="flex gap-6">
            <Link to="/privacy-policy" className="hover:text-gold-light">Privacy Policy</Link>
            <Link to="/terms" className="hover:text-gold-light">Terms & Conditions</Link>
          </p>
        </div>
      </div>
    </footer>
  )
}
