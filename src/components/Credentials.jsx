
import { useId } from 'react'
import { certifications, recognitions } from '../portfolioData'
import { Icon } from './Shared'

const groups = [
  {
    title: 'Certifications',
    icon: 'award',
    color: 'bg-[#e9f3ff]',
    items: certifications,
  },
  {
    title: 'Achievements & Research',
    icon: 'trophy',
    color: 'bg-[#fff0f0]',
    items: recognitions,
  },
]

export default function Credentials() {
  const id = useId()

  return (
    <section aria-labelledby={id}>
      <h2
        id={id}
        className="font-display text-[clamp(1.75rem,4vw,2.5rem)] leading-tight font-bold tracking-tight"
      >
        Certifications &amp; Achievements
        <span className="text-accent">.</span>
      </h2>

      <div className="mt-5 grid items-start gap-4 @container">
        <div className="grid items-start gap-4 @3xl:grid-cols-[1.25fr_1fr]">
          {groups.map(group => (
            <div
              key={group.title}
              className="rounded-2xl border border-line bg-white p-4 sm:p-5"
            >
              <div className="flex items-center gap-3">
                <span
                  className={`grid size-10 shrink-0 place-items-center rounded-xl text-accent ${group.color}`}
                >
                  <Icon name={group.icon} />
                </span>

                <h3 className="font-display text-xl font-bold">
                  {group.title}
                </h3>
              </div>

              <ul className="mt-3 divide-y divide-line">
                {group.items.map(item => (
                  <li
                    key={`${item.title}-${item.issuer}`}
                    className="py-3 last:pb-0"
                  >
                    <p className="text-sm leading-relaxed font-bold">
                      {item.title}
                    </p>

                    <p className="mt-0.5 text-sm text-muted">
                      {item.issuer}
                    </p>

                   {item.link && (
  <a
    href={item.link}
    target="_blank"
    rel="noopener noreferrer"
className="mt-2 inline-flex items-center gap-1 rounded-md bg-green-100 px-2 py-1 text-xs font-bold text-green-700 shadow-sm transition-all duration-200 hover:bg-green-600 hover:text-white hover:shadow-md focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-green-600"    aria-label={`Open ${item.title}`}
  >
    <Icon name="external-link" />
    {item.issuer.includes('IRE Journals')
      ? 'View Publication'
      : 'Verify Certificate'}
  </a>
)}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
