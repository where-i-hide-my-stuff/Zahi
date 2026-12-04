import { BrowserRouter, useRoutes, type RouteObject } from 'react-router-dom'
import { LanguageProvider } from './app/lang'
import { PrefsProvider } from './app/prefs'
import { Layout } from './components/Layout'
import Collections from './pages/Collections'
import Home from './pages/Home'
import NotFound from './pages/NotFound'
import Product from './pages/Product'
import Shop from './pages/Shop'
import { SizeGuide, TextPage } from './pages/Static'
import type { Lang } from './data/types'

const children: RouteObject[] = [
  { index: true, element: <Home /> },
  { path: 'shop', element: <Shop /> },
  { path: 'product/:slug', element: <Product /> },
  { path: 'collections', element: <Collections /> },
  { path: 'size-guide', element: <SizeGuide /> },
  { path: 'delivery-returns', element: <TextPage page="delivery" /> },
  { path: 'about', element: <TextPage page="about" /> },
  { path: 'contact', element: <TextPage page="contact" /> },
  { path: 'privacy', element: <TextPage page="privacy" /> },
  { path: 'accessibility', element: <TextPage page="accessibility" /> },
  { path: 'limits', element: <TextPage page="limits" /> },
  { path: '*', element: <NotFound /> },
]
const shell = (lang: Lang) => (
  <LanguageProvider lang={lang}><Layout /></LanguageProvider>
)
const routes: RouteObject[] = [
  { path: '/en', element: shell('en'), children },
  { path: '/', element: shell('ar'), children },
]

function Routes() { return useRoutes(routes) }
export default function App() {
  return (
    <PrefsProvider>
      <BrowserRouter><Routes /></BrowserRouter>
    </PrefsProvider>
  )
}
