import { useState } from 'react'
import Button from './Button'
import { useStore } from '../store/StoreContext'
import { whatsappLink } from '../data/site'

export const fieldCls =
  'w-full border-0 border-b border-ink/20 bg-transparent px-0 py-3 text-base text-ink placeholder:text-muted/60 focus:border-gold focus:outline-none focus:ring-0'

const Err = ({ msg }) => (msg ? <span className="mt-1 block text-xs text-rose-700">{msg}</span> : null)

const empty = { name: '', phone: '', email: '', subject: '', message: '' }

const validate = (f) => {
  const e = {}
  if (!f.name.trim()) e.name = 'Please enter your name'
  if (!/^[0-9+\s-]{10,15}$/.test(f.phone.trim())) e.phone = 'Enter a valid phone number'
  if (f.email && !/^\S+@\S+\.\S+$/.test(f.email)) e.email = 'Enter a valid email'
  if (!f.message.trim()) e.message = 'Tell us a little about your requirement'
  return e
}

/** Enquiry form — saves to the admin inbox and shows a success state. */
export default function EnquiryForm({ product, variant, defaultSubject = '', compact = false, onDone }) {
  const { addEnquiry } = useStore()
  const [form, setForm] = useState({
    ...empty,
    subject: product ? `Enquiry: ${product.name}` : defaultSubject,
    message: product ? `Hi, I'm interested in ${product.name}${variant ? ` (${variant})` : ''}. Please share price and availability.` : '',
  })
  const [errors, setErrors] = useState({})
  const [sent, setSent] = useState(null)
  const [sending, setSending] = useState(false)
  const [failed, setFailed] = useState('')

  const set = (k) => (e) => {
    setForm((f) => ({ ...f, [k]: e.target.value }))
    if (errors[k]) setErrors((er) => ({ ...er, [k]: undefined }))
  }

  const submit = async (e) => {
    e.preventDefault()
    const errs = validate(form)
    setErrors(errs)
    if (Object.keys(errs).length || sending) return
    const enquiry = {
      ...form,
      source: product ? 'product' : 'contact',
      product: product ? { id: product.id, name: product.name, sku: product.sku, slug: product.slug } : null,
      variant: variant || '',
    }
    setSending(true)
    setFailed('')
    const res = await addEnquiry(enquiry) // goes to the admin panel (Enquiries)
    setSending(false)
    if (!res.ok) return setFailed(res.message)
    setSent(enquiry)
    onDone?.()
  }

  if (sent) {
    return (
      <div className="animate-fade-up py-6 text-center" role="status">
        <div className="mx-auto grid size-16 place-items-center rounded-full border border-gold text-gold">
          <svg viewBox="0 0 24 24" className="size-7" fill="none" stroke="currentColor" strokeWidth="1.25" aria-hidden>
            <path d="m5 12 5 5L20 7" />
          </svg>
        </div>
        <h3 className="mt-6 text-3xl">Thank you, {sent.name.split(' ')[0]}</h3>
        <p className="mx-auto mt-3 max-w-sm text-sm leading-relaxed text-muted">
          Your enquiry has been received. Our team will call you back on {sent.phone} shortly.
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-4">
          <Button href={whatsappLink(`${sent.subject}\n\n${sent.message}\n\n— ${sent.name}, ${sent.phone}`)} target="_blank" rel="noreferrer" variant="outline">
            Also send on WhatsApp
          </Button>
          <button type="button" onClick={() => { setSent(null); setForm(empty) }} className="link-underline text-[11px] uppercase tracking-[0.24em] text-muted">
            Send another
          </button>
        </div>
      </div>
    )
  }

  const label = 'text-[11px] uppercase tracking-[0.24em] text-muted'

  return (
    <form onSubmit={submit} noValidate className={`grid gap-7 ${compact ? '' : 'sm:grid-cols-2'}`}>
      <label className="block">
        <span className={label}>Name *</span>
        <input value={form.name} onChange={set('name')} className={fieldCls} autoComplete="name" aria-invalid={!!errors.name} />
        <Err msg={errors.name} />
      </label>
      <label className="block">
        <span className={label}>Phone *</span>
        <input type="tel" value={form.phone} onChange={set('phone')} className={fieldCls} autoComplete="tel" aria-invalid={!!errors.phone} />
        <Err msg={errors.phone} />
      </label>
      <label className="block">
        <span className={label}>Email</span>
        <input type="email" value={form.email} onChange={set('email')} className={fieldCls} autoComplete="email" aria-invalid={!!errors.email} />
        <Err msg={errors.email} />
      </label>
      <label className="block">
        <span className={label}>Subject</span>
        <input value={form.subject} onChange={set('subject')} className={fieldCls} />
      </label>
      <label className={`block ${compact ? '' : 'sm:col-span-2'}`}>
        <span className={label}>Message *</span>
        <textarea rows={compact ? 3 : 4} value={form.message} onChange={set('message')} className={`${fieldCls} resize-none`} aria-invalid={!!errors.message} />
        <Err msg={errors.message} />
      </label>
      <div className={compact ? '' : 'sm:col-span-2'}>
        {failed && (
          <p className="mb-4 text-sm text-rose-700" role="alert">
            {failed}{' '}
            <a href={whatsappLink(`${form.subject}

${form.message}

— ${form.name}, ${form.phone}`)} target="_blank" rel="noreferrer" className="underline">Send it on WhatsApp instead</a>
          </p>
        )}
        <Button type="submit" className="w-full sm:w-auto" disabled={sending}>{sending ? 'Sending...' : 'Send enquiry'}</Button>
      </div>
    </form>
  )
}
