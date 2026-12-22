
import { useState } from 'react'
import { Icon } from './Shared'
import { profile } from '../portfolioData'
import { emailHref, phoneHref, socialProfileHref } from '../safeLinks'

const channels = [
  {
    name: 'LinkedIn',
    icon: 'linkedin',
    tint: 'bg-[#e7efff] text-[#254e92]',
    value: profile.linkedinName,
    href: socialProfileHref(
      'https://www.linkedin.com/in/vikas-lagad-840759341',
      'linkedin'
    ),
    missing: 'Profile link not added',
  },
  {
    name: 'GitHub',
    icon: 'github',
    tint: 'bg-[#eee9f8] text-[#4f386e]',
    value: profile.githubUsername,
    href: socialProfileHref(
      'https://github.com/VikasL-2004',
      'github'
    ),
    missing: 'Profile link not added',
  },
  {
    name: 'Phone',
    icon: 'phone',
    tint: 'bg-[#e0f3e8] text-[#245942]',
    value: profile.phone,
    href: phoneHref(profile.phone),
    missing: 'Phone number not added',
  },
  {
    name: 'Email',
    icon: 'mail',
    tint: 'bg-[#f8e7f1] text-[#7f3061]',
    value: profile.email,
    href: emailHref(profile.email),
    missing: 'Email address not added',
  },
]

function ContactCard({ channel, onCopy }) {
  const { name, icon, tint, href, value, missing } = channel

  return (
    <li className="flex min-w-0 flex-col rounded-2xl border border-line bg-white p-4 transition-colors hover:border-[#b494e5]">
      <div className="flex items-center gap-3">
        <span className={`grid size-10 shrink-0 place-items-center rounded-xl ${tint}`}>
          <Icon name={icon} />
        </span>

        <h3 className="font-display text-xl font-semibold">
          {name}
        </h3>
      </div>

      {href ? (
        <div className="mt-2 flex min-w-0 flex-wrap items-center gap-x-1">
          <a
            href={href}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-11 min-w-0 max-w-full items-center gap-2 rounded-md text-sm font-bold break-all text-accent hover:underline"
          >
            {value}
            <Icon name="upRight" className="size-4 shrink-0" />
          </a>

          {name === 'Email' && (
            <button
              type="button"
              aria-label="Copy email address"
              onClick={onCopy}
              className="grid size-11 shrink-0 cursor-pointer place-items-center rounded-lg text-accent hover:bg-soft"
            >
              <Icon name="copy" className="size-4" />
            </button>
          )}
        </div>
      ) : (
        <div className="mt-3 text-sm">
          {value && <p className="font-bold text-ink">{value}</p>}
          <p className="text-muted">{missing}</p>
        </div>
      )}
    </li>
  )
}

export default function ContactCards() {
  const [status, setStatus] = useState('')

  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(profile.email)
      setStatus('Email copied.')
    } catch {
      setStatus(
        'Couldn’t copy automatically. You can select and copy the address above.'
      )
    }
  }

  return (
    <div className="mt-5 w-full min-w-0">
      <ul className="grid grid-cols-1 gap-3 sm:grid-cols-2 xl:grid-cols-4">
        {channels.map(channel => (
          <ContactCard
            key={channel.name}
            channel={channel}
            onCopy={copyEmail}
          />
        ))}
      </ul>

      <p
        role="status"
        className={status ? 'mt-2 text-sm text-accent' : 'sr-only'}
      >
        {status}
      </p>
    </div>
  )
}
