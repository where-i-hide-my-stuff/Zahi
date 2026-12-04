import { createContext, useContext, useEffect, type ReactNode } from 'react'
import { useLocation } from 'react-router-dom'
import { ar } from '../i18n/ar'
import { en, type Dict } from '../i18n/en'
import type { Lang } from '../data/types'
import { brand } from '../data/brand'

const dicts: Record<Lang, Dict> = { ar, en }
const LangContext = createContext<Lang>('ar')

export function LanguageProvider({ lang, children }: { lang: Lang; children: ReactNode }) {
  useEffect(() => {
    document.documentElement.lang = lang
    document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr'
  }, [lang])
  return <LangContext.Provider value={lang}>{children}</LangContext.Provider>
}

export const useLang = (): Lang => useContext(LangContext)
export const useT = (): Dict => dicts[useLang()]

/** Prefix a path with the language prefix: ar has none, en uses /en. */
export function localePath(lang: Lang, path: string): string {
  if (lang === 'ar') return path
  return path === '/' ? '/en' : `/en${path}`
}
export const useLocalePath = () => {
  const lang = useLang()
  return (path: string) => localePath(lang, path)
}
/** Same page in the other language. */
export function switchedPath(lang: Lang, pathname: string): string {
  if (lang === 'ar') return pathname === '/' ? '/en' : `/en${pathname}`
  return pathname.replace(/^\/en/, '') || '/'
}

/** Sets the page title and hreflang alternates. NOTE: client-side only until prerendering is added. */
export function usePageMeta(title: string) {
  const lang = useLang()
  const { pathname } = useLocation()
  useEffect(() => {
    document.title = `${title} | ${brand.name[lang]}`
    const head = document.head
    head.querySelectorAll('link[data-zahi-alt]').forEach((n) => n.remove())
    const add = (hreflang: string, path: string) => {
      const l = document.createElement('link')
      l.rel = 'alternate'
      l.hreflang = hreflang
      l.href = `${window.location.origin}${path}`
      l.dataset.zahiAlt = '1'
      head.appendChild(l)
    }
    const arPath = lang === 'ar' ? pathname : switchedPath('en', pathname)
    add('ar', arPath)
    add('en', localePath('en', arPath))
    add('x-default', arPath)
  }, [title, lang, pathname])
}
/** Prices always show as $36.00 (Latin digits, symbol first) in both languages, for clarity on phones. */
export const formatPrice = (_lang: Lang, n: number): string =>
  new Intl.NumberFormat('en-US', { style: 'currency', currency: brand.currency }).format(n)
