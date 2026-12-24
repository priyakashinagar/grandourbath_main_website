import { Link } from 'react-router-dom'
import { ArrowRight } from './Icons'

const variants = {
  dark: 'bg-espresso text-ivory hover:bg-gold-deep',
  gold: 'btn-gold',
  outline: 'border border-ink/25 text-ink hover:border-ink hover:bg-ink hover:text-ivory',
  'outline-light': 'border border-ivory/50 text-ivory hover:border-ivory hover:bg-ivory hover:text-espresso',
}

export default function Button({ to, href, variant = 'dark', arrow = true, className = '', children, ...rest }) {
  const cls = `group inline-flex items-center justify-center gap-3 rounded-full px-7 py-3.5 text-[15px] font-medium tracking-wide transition-all duration-500 ease-luxe hover:-translate-y-0.5 ${variants[variant]} ${className}`
  const inner = (
    <>
      <span>{children}</span>
      {arrow && <ArrowRight className="size-4 transition-transform duration-500 group-hover:translate-x-1" />}
    </>
  )
  if (to) return <Link to={to} className={cls} {...rest}>{inner}</Link>
  if (href) return <a href={href} className={cls} {...rest}>{inner}</a>
  return <button className={cls} {...rest}>{inner}</button>
}
