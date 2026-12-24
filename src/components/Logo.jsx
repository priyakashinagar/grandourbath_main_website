import { Link } from 'react-router-dom'

export default function Logo({ light = false, className = '' }) {
  return (
    <Link to="/" className={`group flex items-center gap-3 ${className}`} aria-label="Grandeur Bath — home">
      <img src="/images/logo/grandeur-logo-icon.png" alt="" className="h-8 w-auto transition-transform duration-700 group-hover:rotate-[8deg] sm:h-9" />
      <span className={`font-display text-xl leading-none tracking-wide sm:text-2xl transition-colors duration-500 ${light ? 'text-ivory' : 'text-ink'}`}>
        Grandeur <span className="italic text-gold">Bath</span>
      </span>
    </Link>
  )
}
