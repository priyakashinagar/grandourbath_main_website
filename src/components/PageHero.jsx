import { Link } from 'react-router-dom'

/** Compact page header: breadcrumb, title and lead in one band, optional image below. */
export default function PageHero({ eyebrow, title, lead, image, crumbs = [] }) {
  return (
    <section className="pt-6 sm:pt-8">
      <div className="container-luxe">
        <div className="grid gap-4 border-b border-ink/10 pb-8 lg:grid-cols-[1.4fr_1fr] lg:items-end lg:gap-10">
          <div className="animate-fade-up">
            {crumbs.length > 0 && (
              <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-2 text-xs uppercase tracking-[0.18em] text-muted">
                <Link to="/" className="hover:text-gold-deep">Home</Link>
                {crumbs.map(([label, to]) => (
                  <span key={label} className="flex items-center gap-2">
                    <span className="text-stone">/</span>
                    {to ? <Link to={to} className="hover:text-gold-deep">{label}</Link> : <span className="text-gold-deep">{label}</span>}
                  </span>
                ))}
              </nav>
            )}
            <h1 className="mt-3 text-4xl font-semibold leading-tight text-espresso sm:text-5xl">{title}</h1>
            {eyebrow && !crumbs.length && <p className="mt-2 text-sm text-muted">{eyebrow}</p>}
          </div>
          {lead && (
            <p className="animate-fade-up max-w-md text-[15px] leading-relaxed text-muted [animation-delay:150ms] lg:justify-self-end">{lead}</p>
          )}
        </div>
      </div>
      {image && (
        <div className="container-luxe mt-8">
          <div className="relative h-[34vh] max-h-[420px] min-h-[220px] overflow-hidden rounded-[28px]">
            <img src={image} alt="" className="h-full w-full object-cover" />
          </div>
        </div>
      )}
    </section>
  )
}
