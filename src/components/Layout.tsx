import { useEffect, useState } from 'react'
import { Link, NavLink, Outlet, useLocation } from 'react-router-dom'
import { StylePanel } from './StylePanel'
import { DevDataToggle } from './DevDataToggle'
import { brand } from '../data/brand'
import { switchedPath, useLang, useLocalePath, useT } from '../app/lang'

export function Layout() {
  const lang = useLang()
  const t = useT()
  const to = useLocalePath()
  const { pathname, search } = useLocation()
  const [menu, setMenu] = useState(false)
  useEffect(() => { setMenu(false); window.scrollTo(0, 0) }, [pathname])

  const link = ({ isActive }: { isActive: boolean }) => `inline-flex min-h-11 items-center px-3 font-semibold ${isActive ? 'underline decoration-2 underline-offset-8' : ''}`
  const items: [string, string][] = [['/', t.nav.home], ['/shop', t.nav.shop], ['/collections', t.nav.collections], ['/size-guide', t.nav.sizeGuide]]

  return (
    <>
      <a href="#main" className="skip-link rounded-lg bg-brand px-4 py-2 text-on-brand">{t.skip}</a>
      <header className="border-b border-line bg-surface">
        <p className="bg-ink px-4 py-2 text-center text-sm text-page">{t.demoBanner}</p>
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-2 px-4 py-2">
          <Link to={to('/')} className="inline-flex min-h-11 items-center gap-1 text-2xl font-extrabold" aria-label={brand.name[lang]}>
            {brand.name[lang]}<span aria-hidden="true" className="inline-block h-2.5 w-2.5 rounded-full bg-accent" />
          </Link>
          <nav aria-label={t.nav.menu} className="hidden md:block">
            {items.map(([p, label]) => <NavLink key={p} to={to(p)} end={p === '/'} className={link}>{label}</NavLink>)}
          </nav>
          <div className="flex flex-wrap items-center gap-2">
            <StylePanel />
            <Link to={switchedPath(lang, pathname) + search} className="inline-flex min-h-11 items-center rounded-full border border-line px-4 font-semibold" lang={lang === 'ar' ? 'en' : 'ar'} hrefLang={lang === 'ar' ? 'en' : 'ar'}>{t.nav.language}</Link>
            <button type="button" className="min-h-11 rounded-full border border-line px-4 font-semibold md:hidden" aria-expanded={menu} aria-controls="mobile-nav" onClick={() => setMenu((m) => !m)}>{t.nav.menu}</button>
          </div>
        </div>
        {menu && (
          <nav id="mobile-nav" aria-label={t.nav.menu} className="flex flex-col border-t border-line px-4 py-2 md:hidden">
            {items.map(([p, label]) => <NavLink key={p} to={to(p)} end={p === '/'} className={link}>{label}</NavLink>)}
          </nav>
        )}
      </header>
      <main id="main" tabIndex={-1} className="mx-auto min-h-[60vh] max-w-6xl px-4 py-6"><Outlet /></main>
      <footer className="mt-10 border-t border-line bg-surface">
        <div className="mx-auto max-w-6xl px-4 py-6">
          <nav aria-label="Footer" className="flex flex-wrap gap-x-4">
            {([['/delivery-returns', t.footer.delivery], ['/about', t.footer.about], ['/contact', t.footer.contact], ['/privacy', t.footer.privacy], ['/accessibility', t.footer.accessibility], ['/limits', t.footer.limits]] as const).map(([p, label]) => (
              <Link key={p} to={to(p)} className="inline-flex min-h-11 items-center underline underline-offset-4">{label}</Link>
            ))}
          </nav>
          <p className="mt-2 text-sm text-muted">{t.footer.note}</p>
        </div>
      </footer>
      {import.meta.env.DEV && <DevDataToggle />}
    </>
  )
}
