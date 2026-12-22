import { skills } from '../portfolioData'

const paths = {
  upRight: 'M7 17 17 7M7 7h10v10',
  left: 'M20 12H4m6-6-6 6 6 6',
  down: 'M12 4v15m-6-6 6 6 6-6',
  download: 'M12 3v12m-5-5 5 5 5-5M4 16v4h16v-4',
  code: 'm8 7-5 5 5 5m8-10 5 5-5 5m-3-14-2 18',
  mail: 'M4 5h16a1 1 0 0 1 1 1v12a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V6a1 1 0 0 1 1-1Zm0 2 8 6 8-6',
  close: 'm6 6 12 12M18 6 6 18',
  spark: 'M12 2v20M2 12h20M5 5l14 14M19 5 5 19',
  copy: 'M8 8h12v12H8zM16 4H4v12',
  file: 'M13 3H5v18h14V9Zm0 0v6h6M8 13h8m-8 4h6',
  linkedin: 'M4 9v10m0-14v.1M9 19V9m0 4a4 4 0 0 1 8 0v6',
  github: 'M9 19c-3 1-4-1-5-2m10 4v-3.5c0-.9.3-1.5.7-2 2.4-.3 4.8-1.2 4.8-5.5 0-1.2-.4-2.2-1.1-3 .1-.3.5-1.5-.1-3-1.2 0-2.2.5-3.1 1.1a11 11 0 0 0-6.4 0C7.9 4.5 6.9 4 5.7 4c-.6 1.5-.2 2.7-.1 3-.7.8-1.1 1.8-1.1 3 0 4.3 2.4 5.2 4.8 5.5-.4.5-.7 1.1-.7 2V21',
  phone: 'M21 16v3a2 2 0 0 1-2.2 2A17 17 0 0 1 3 5.2 2 2 0 0 1 5 3h3l1.5 5L7 10a14 14 0 0 0 7 7l2-2.5 5 1.5Z',
}

export function Icon({ name, className = 'size-5' }) {
  return <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.65" strokeLinecap="round" strokeLinejoin="round" className={className}><path d={paths[name]} /></svg>
}

export function SectionLabel({ number, children }) {
  return <p className="flex items-center gap-2.5 font-mono text-sm tracking-[.09em] text-accent">{number && <><span>{number}</span><span aria-hidden="true" className="h-px w-5 bg-accent" /></>}{children}</p>
}

export function SkillsList() {
  return <ul className="mt-4 flex flex-wrap gap-2">{skills.map(skill => <li key={skill} className="rounded-lg border border-line bg-soft px-3 py-2 text-sm text-accent">{skill}</li>)}</ul>
}
