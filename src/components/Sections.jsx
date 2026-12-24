import Reveal from './Reveal'

export const slugify = (s) => s.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '')

/** Long-form content from the catalogue, set as an editorial article. */
export default function Sections({ sections }) {
  return (
    <div className="space-y-16">
      {sections.map((s, i) => (
        <Reveal key={i} as="section" id={s.heading ? slugify(s.heading) : undefined} className="scroll-mt-28">
          {s.heading && (
            <h2 className="flex gap-5 text-3xl leading-tight sm:text-4xl">
              <span className="pt-2 font-display text-base text-gold">{String(i + 1).padStart(2, '0')}</span>
              <span>{s.heading}</span>
            </h2>
          )}
          <div className="mt-5 space-y-4 pl-0 sm:pl-10">
            {s.paragraphs.map((p, j) => (
              <p key={j} className="leading-relaxed text-muted">{p}</p>
            ))}
            {s.points.length > 0 && (
              <ul className="mt-6 grid gap-x-8 gap-y-3 border-t border-ink/10 pt-6 sm:grid-cols-2">
                {s.points.map((pt, j) => (
                  <li key={j} className="flex gap-3 text-sm leading-relaxed">
                    <span className="mt-2.5 h-px w-4 shrink-0 bg-gold" aria-hidden />
                    {pt}
                  </li>
                ))}
              </ul>
            )}
          </div>
        </Reveal>
      ))}
    </div>
  )
}
