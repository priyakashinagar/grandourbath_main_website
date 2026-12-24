import { useState } from 'react'
import PageHero from '../components/PageHero'
import Reveal from '../components/Reveal'
import Button from '../components/Button'
import VisitCTA from '../components/VisitCTA'
import { faqs, legal } from '../data/pages'
import { testimonials, whatsappLink } from '../data/site'
import Seo, { breadcrumbLd } from '../components/Seo'

export function Testimonials() {
  return (
    <>
      <Seo
        title="Testimonials — What Our Clients Say"
        path="/testimonials"
        description="Read what clients say about Grandeur Bath, the luxury bathroom fittings showroom in Sahibabad, Ghaziabad."
        jsonLd={breadcrumbLd([['Home', '/'], ['Testimonials', '/testimonials']])}
      />
      <PageHero
        eyebrow="Testimonials"
        title={<>Kind <em className="text-gold">words</em></>}
        lead="What clients say after walking through our showroom and living with their new bathrooms."
        crumbs={[['Testimonials']]}
      />
      <section className="py-20 sm:py-28">
        <div className="container-luxe grid gap-6 md:grid-cols-2">
          {testimonials.map((t, i) => (
            <Reveal key={t.name} delay={i * 100} className={`grain relative bg-espresso p-10 text-ivory sm:p-14 ${testimonials.length === 1 ? 'md:col-span-2' : ''}`}>
              <span className="font-display text-8xl leading-none text-gold-light" aria-hidden>“</span>
              <blockquote className="-mt-4 font-display text-3xl leading-snug sm:text-4xl">{t.quote}</blockquote>
              <div className="mt-10 flex items-center gap-4">
                <span className="grid size-12 place-items-center rounded-full border border-gold-light/50 font-display text-xl text-gold-light">
                  {t.name[0]}
                </span>
                <div>
                  <p className="text-sm">{t.name}</p>
                  <p className="text-xs text-ivory/55">{t.role}</p>
                </div>
              </div>
            </Reveal>
          ))}
          <Reveal className="flex flex-col items-start justify-center border border-dashed border-ink/20 p-10 sm:p-14 md:col-span-2 md:flex-row md:items-center md:justify-between">
            <div>
              <p className="font-display text-3xl">Bought from us?</p>
              <p className="mt-2 text-sm text-muted">We would love to hear about your new bathroom.</p>
            </div>
            <Button href={whatsappLink('Hi Grandeur Bath, I would like to share my experience: ')} target="_blank" rel="noreferrer" variant="outline" className="mt-6 md:mt-0">
              Share your experience
            </Button>
          </Reveal>
        </div>
      </section>
      <VisitCTA />
    </>
  )
}

function FaqItem({ q, a }) {
  const [open, setOpen] = useState(false)
  return (
    <div className="border-b border-ink/10">
      <button type="button" onClick={() => setOpen((o) => !o)} aria-expanded={open} className="flex w-full items-center justify-between gap-6 py-6 text-left">
        <span className="font-display text-2xl leading-snug">{q}</span>
        <span className={`grid size-9 shrink-0 place-items-center rounded-full border border-ink/20 text-gold transition-transform duration-500 ${open ? 'rotate-45' : ''}`} aria-hidden>
          +
        </span>
      </button>
      <div className={`grid transition-all duration-500 ease-luxe ${open ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'}`}>
        <p className="overflow-hidden pr-14 text-sm leading-relaxed text-muted">
          <span className="block pb-6">{a}</span>
        </p>
      </div>
    </div>
  )
}

export function Faq() {
  return (
    <>
      <Seo
        title="FAQ — Bathroom Fittings, Showroom Visits & Installation"
        path="/faq"
        description="Answers about brands, prices, showroom visits, installation and after-sales service at Grandeur Bath, Ghaziabad."
        jsonLd={[
          {
            '@context': 'https://schema.org',
            '@type': 'FAQPage',
            mainEntity: faqs.flatMap((g) => g.items).map((it) => ({
              '@type': 'Question',
              name: it.q,
              acceptedAnswer: { '@type': 'Answer', text: it.a },
            })),
          },
          breadcrumbLd([['Home', '/'], ['FAQ', '/faq']]),
        ]}
      />
      <PageHero
        eyebrow="FAQ"
        title={<>Questions, <em className="text-gold">answered</em></>}
        lead="Everything you might want to know before visiting the showroom or placing an order."
        crumbs={[['FAQ']]}
      />
      <section className="py-20 sm:py-28">
        <div className="container-luxe grid gap-14 lg:grid-cols-[1fr_2fr] lg:gap-24">
          <Reveal className="lg:sticky lg:top-32 lg:self-start">
            <p className="eyebrow">Still curious?</p>
            <p className="mt-5 font-display text-3xl leading-snug">Can't find your answer? Our team is a message away.</p>
            <Button to="/contact" className="mt-8">Ask a question</Button>
          </Reveal>
          <div className="space-y-16">
            {faqs.map((g) => (
              <Reveal key={g.group}>
                <p className="text-[11px] uppercase tracking-[0.28em] text-gold">{g.group}</p>
                <div className="mt-4 border-t border-ink/10">
                  {g.items.map((it) => <FaqItem key={it.q} {...it} />)}
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}

export function Legal({ doc }) {
  const d = legal[doc]
  return (
    <>
      <Seo title={d.title} path={doc === 'privacy' ? '/privacy-policy' : '/terms'} description={`${d.title} of Grandeur Bath, Sahibabad, Ghaziabad.`} />
      <PageHero eyebrow={`Last updated · ${d.updated}`} title={d.title} crumbs={[[d.title]]} />
      <section className="py-20 sm:py-24">
        <div className="container-luxe max-w-3xl space-y-12">
          {d.sections.map((s, i) => (
            <div key={s.h}>
              <h2 className="flex gap-4 text-3xl">
                <span className="pt-1.5 text-base text-gold">{String(i + 1).padStart(2, '0')}</span>
                {s.h}
              </h2>
              <p className="mt-4 leading-relaxed text-muted sm:pl-10">{s.p}</p>
            </div>
          ))}
        </div>
      </section>
    </>
  )
}
