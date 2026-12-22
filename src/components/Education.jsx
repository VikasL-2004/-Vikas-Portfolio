import { useId } from 'react'
import { education } from '../portfolioData'

export default function Education({ compact = false }) {
  const id = useId()
  const Heading = compact ? 'h3' : 'h2'
  const EntryHeading = compact ? 'h4' : 'h3'

  return (
    <section aria-labelledby={id}>
      <Heading id={id} className={`font-display leading-tight font-bold tracking-tight ${compact ? 'text-2xl' : 'text-[clamp(1.75rem,4vw,2.5rem)]'}`}>
        Education<span className="text-accent">.</span>
      </Heading>
      <ol className={compact ? 'mt-3 divide-y divide-line' : 'mt-5 ml-2 space-y-4 border-l-2 border-[#d8c4f2] pl-5 sm:ml-3 sm:pl-7'}>
        {education.map(entry => (
          <li key={entry.id} className={compact ? 'py-4 last:pb-0' : 'relative rounded-2xl border border-line bg-white p-5 sm:p-6'}>
            {!compact && <span aria-hidden="true" className="absolute top-6 -left-[27px] size-3 rounded-full border-2 border-white bg-accent ring-1 ring-[#d8c4f2] sm:-left-[35px]" />}
            <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
              <EntryHeading className="font-display text-lg font-bold">{entry.title}</EntryHeading>
              <span className="font-mono text-sm font-semibold text-accent">{entry.period}</span>
            </div>
            {entry.specialization && <p className="mt-1 text-sm font-bold">{entry.specialization}</p>}
            <p className="mt-1 text-sm leading-relaxed text-muted">
              {entry.institution}{entry.medium && <> · {entry.medium}</>}
            </p>
            <p className="mt-2 inline-flex rounded-full bg-soft px-2.5 py-1 text-sm font-semibold text-accent">{entry.resultLabel}: {entry.result}</p>
          </li>
        ))}
      </ol>
    </section>
  )
}
