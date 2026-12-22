import { Link } from 'react-router'
import { Icon } from './Shared'

export default function BackToPortfolio() {
  return (
    <div className="mx-auto max-w-[1250px] px-5 pt-7 sm:px-8 lg:px-10">
      <Link to="/" className="inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-muted hover:text-accent">
        <Icon name="left" className="size-4" /> Back to portfolio
      </Link>
    </div>
  )
}
