
import { useEffect, useRef } from 'react'
import { createBrowserRouter, Link, Outlet, RouterProvider, useLocation } from 'react-router'
import { Icon } from './components/Shared'
import PortfolioPage from './pages/PortfolioPage'
import WorkPage from './pages/WorkPage'
import AboutPage from './pages/AboutPage'
import ResumePage from './pages/ResumePage'
import ContactPage from './pages/ContactPage'
import { profile } from './portfolioData'

const pages = [
  { label: 'Home', to: '/', Component: PortfolioPage },
  { label: 'Work', to: '/work', Component: WorkPage },
  { label: 'About', to: '/about', Component: AboutPage },
  { label: 'Resume', to: '/resume', Component: ResumePage },
  { label: 'Contact', to: '/contact', Component: ContactPage },
]

function SiteLayout() {
  const { pathname, hash, key } = useLocation()
  const main = useRef(null)
  const lastPath = useRef(pathname)
  const path = pathname.replace(/\/+$/, '') || '/'
  const legacyPage = path === '/' && pages.find(page => page.to === `/${hash.slice(1)}` && hash.length > 1)
  const activePage = legacyPage?.to || path
  const pageTitle = path === '/' ? profile.role : pages.find(page => page.to === path)?.label ?? 'Page not found'

  useEffect(() => {
    document.title = `${pageTitle} — ${profile.name}`
    if (lastPath.current !== pathname) {
      main.current?.focus({ preventScroll: true })
      lastPath.current = pathname
    }
    if (hash && hash !== '#home') {
      const target = document.getElementById(hash.slice(1))
      if (target) {
        target.scrollIntoView()
        return
      }
    }
    window.scrollTo({ top: 0, behavior: 'instant' })
  }, [pathname, hash, key, pageTitle])

  return (
    <div className="min-h-screen overflow-x-clip">
      <a href="#main-content" className="sr-only z-50 rounded-lg bg-white px-4 py-3 text-sm font-bold text-accent focus:not-sr-only focus:fixed focus:top-2 focus:left-2">Skip to main content</a>
      <header className="border-b border-white/15 bg-night text-white">
        <div className="mx-auto flex min-h-18.25 max-w-312.5 flex-wrap items-center justify-between gap-x-4 px-5 sm:px-8 lg:px-10">
          <Link to="/" aria-label={`${profile.name} home`} className="inline-flex min-h-11 items-center font-display text-[28px] leading-none font-bold tracking-[-.085em]">{profile.initials}<span className="ml-0.5 text-night-accent">.</span></Link>
          <nav aria-label="Main navigation" className="order-last flex w-full flex-wrap justify-between gap-x-1 sm:order-0 sm:w-auto sm:justify-center sm:gap-x-4 lg:gap-x-7">
            {pages.map(({ label, to }) => {
              const active = activePage === to
              return <Link key={to} to={to} aria-current={active ? (legacyPage ? 'location' : 'page') : undefined} className={`relative inline-flex min-h-11 items-center px-1.5 text-sm font-semibold transition-colors hover:text-night-accent sm:px-2 ${active ? 'text-night-accent after:absolute after:inset-x-1.5 after:bottom-1 after:h-0.5 after:rounded-full after:bg-night-accent' : 'text-night-muted'}`}>{label}</Link>
            })}
          </nav>
          <Link to="/contact" className="inline-flex min-h-11 items-center gap-2 rounded-lg border border-white/30 px-3.5 text-sm font-semibold text-white transition-colors hover:bg-white/10">Let’s Talk <Icon name="upRight" className="size-4" /></Link>
        </div>
      </header>
      <main id="main-content" ref={main} tabIndex={-1}>
        <Outlet />
      </main>
      <footer className="border-t border-white/15 bg-night">
        <div className="mx-auto flex max-w-312.5 flex-wrap items-center justify-between gap-x-4 px-5 py-4 text-sm text-night-muted sm:px-8 lg:px-10">
          <p>© {new Date().getFullYear()} {profile.name}</p>
          <Link to={pathname} replace className="inline-flex min-h-11 items-center gap-2 transition-colors hover:text-night-accent">Back to top <Icon name="upRight" className="size-4" /></Link>
        </div>
      </footer>
    </div>
  )
}

function NotFound() {
  return <section className="mx-auto max-w-312.5 px-5 py-20 sm:px-8 lg:px-10"><h1 className="font-display text-4xl font-bold">Page not found</h1><Link to="/" className="mt-4 inline-flex min-h-11 items-center gap-2 font-semibold text-accent"><Icon name="left" className="size-4" /> Back to portfolio</Link></section>
}

const router = createBrowserRouter(
  [
    {
      path: '/',
      Component: SiteLayout,
      children: [
        ...pages.map(({ to, Component }) =>
          to === '/'
            ? { index: true, Component }
            : { path: to.slice(1), Component }
        ),
        { path: '*', Component: NotFound },
      ],
    },
  ],
  {
    basename: import.meta.env.BASE_URL,
  }
)

export default function App() {
  return <RouterProvider router={router} />
}
