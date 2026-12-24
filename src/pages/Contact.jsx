import PageHero from '../components/PageHero'
import Reveal from '../components/Reveal'
import EnquiryForm from '../components/EnquiryForm'
import { Clock, Mail, Phone, Pin, WhatsApp } from '../components/Icons'
import { contact, socials, whatsappLink } from '../data/site'
import Seo, { breadcrumbLd } from '../components/Seo'

export default function Contact() {
  const cards = [
    { icon: Phone, label: 'Call us', value: contact.phones.join('  ·  '), href: contact.phoneHref, cta: 'Tap to call' },
    { icon: WhatsApp, label: 'WhatsApp', value: contact.phones[0], href: whatsappLink(), cta: 'Start a chat' },
    { icon: Mail, label: 'Email', value: contact.email, href: `mailto:${contact.email}`, cta: 'Write to us' },
    { icon: Clock, label: 'Hours', value: contact.hours, cta: 'Walk-ins welcome' },
  ]

  return (
    <>
      <Seo
        title="Contact Us — Visit Our Bathroom Showroom in Sahibabad"
        path="/contact"
        description="Contact Grandeur Bath: Shop No. 43, Apollo Market, near Rajbagh Metro Station, Sahibabad, Ghaziabad. Call +91 88263 77525, WhatsApp or send an enquiry. Showroom open 7 days."
        jsonLd={breadcrumbLd([['Home', '/'], ['Contact', '/contact']])}
      />
      <PageHero
        eyebrow="Contact & enquiry"
        title={<>Let's plan your <em className="text-gold">bathroom</em></>}
        lead="Give us a call, drop us a line, or send an enquiry below — our team will get back to you shortly."
        crumbs={[['Contact']]}
      />

      <section className="py-16 sm:py-20">
        <div className="container-luxe grid gap-px bg-ink/10 sm:grid-cols-2 lg:grid-cols-4">
          {cards.map(({ icon: Icon, label, value, href, cta }, i) => {
            const Tag = href ? 'a' : 'div'
            return (
              <Reveal key={label} delay={i * 80} className="bg-ivory">
                <Tag
                  {...(href ? { href, target: href.startsWith('http') ? '_blank' : undefined, rel: 'noreferrer' } : {})}
                  className="group flex h-full flex-col p-8 transition-colors hover:bg-linen"
                >
                  <Icon className="size-6 text-gold" />
                  <p className="mt-6 text-[11px] uppercase tracking-[0.26em] text-muted">{label}</p>
                  <p className="mt-2 font-display text-xl leading-snug">{value}</p>
                  <p className="mt-auto pt-6 text-[11px] uppercase tracking-[0.22em] text-gold transition-transform group-hover:translate-x-1">{cta} →</p>
                </Tag>
              </Reveal>
            )
          })}
        </div>
      </section>

      <section id="visit" className="scroll-mt-24 pb-24 sm:pb-32">
        <div className="container-luxe grid gap-14 lg:grid-cols-[1.15fr_1fr] lg:gap-16">
          <Reveal className="bg-linen p-7 sm:p-12">
            <p className="eyebrow">Send an enquiry</p>
            <h2 className="mt-5 text-4xl leading-tight sm:text-5xl">
              Tell us what you're <em className="text-gold">dreaming</em> of
            </h2>
            <p className="mt-4 max-w-md text-sm leading-relaxed text-muted">
              Products, a complete bathroom, or a showroom visit — share a few details and we'll get back to you.
            </p>
            <div className="mt-10">
              <EnquiryForm defaultSubject="" />
            </div>
          </Reveal>

          <Reveal delay={120} className="flex flex-col gap-6">
            <div className="min-h-[340px] flex-1 overflow-hidden">
              <iframe
                title="Grandeur Bath on Google Maps"
                src={contact.mapEmbed}
                className="h-full min-h-[340px] w-full grayscale-[0.6] sepia-[0.2]"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
            <div className="grain bg-espresso p-8 text-ivory">
              <Pin className="size-6 text-gold-light" />
              <p className="mt-4 text-[11px] uppercase tracking-[0.26em] text-gold-light">Showroom</p>
              <p className="mt-2 font-display text-2xl leading-snug">{contact.address}</p>
              <div className="mt-6 flex flex-wrap gap-x-6 gap-y-2">
                <a href={contact.mapLink} target="_blank" rel="noreferrer" className="link-underline text-[11px] uppercase tracking-[0.22em]">
                  Get directions
                </a>
                {socials.slice(0, 2).map((s) => (
                  <a key={s.label} href={s.href} target="_blank" rel="noreferrer" className="link-underline text-[11px] uppercase tracking-[0.22em] text-ivory/70">
                    {s.label}
                  </a>
                ))}
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  )
}
