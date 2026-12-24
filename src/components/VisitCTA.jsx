import Reveal from './Reveal'
import Button from './Button'
import { contact } from '../data/site'

/** "Come and see it in person" — arched showroom image with address. */
export default function VisitCTA() {
  return (
    <section className="py-24 sm:py-32">
      <div className="container-luxe grid items-center gap-14 md:grid-cols-2 lg:gap-24">
        <Reveal className="mx-auto w-full max-w-md">
          <div className="relative">
            <div className="absolute -inset-4 rounded-t-full border border-gold/40" aria-hidden />
            <div className="aspect-[4/5] overflow-hidden rounded-t-full">
              <img
                src="/images/gallery/gallery-08.jpeg"
                alt="Arched marble basin display at the Grandeur Bath showroom"
                className="h-full w-full object-cover transition-transform duration-[2s] ease-luxe hover:scale-105"
              />
            </div>
          </div>
        </Reveal>
        <Reveal delay={150}>
          <p className="eyebrow">The showroom</p>
          <h2 className="mt-6 text-5xl leading-[1.02] sm:text-6xl">
            Come and see it <em className="text-gold">in person</em>
          </h2>
          <p className="mt-8 max-w-md leading-relaxed text-muted">
            {contact.address}. {contact.hours}. Walk through full room settings, feel the finishes, and plan your
            bathroom with our design team.
          </p>
          <div className="mt-10 flex flex-wrap items-center gap-6">
            <Button to="/contact#visit">Book a visit</Button>
            <a href={contact.phoneHref} className="link-underline text-sm tracking-wide">
              {contact.phones[0]}
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
