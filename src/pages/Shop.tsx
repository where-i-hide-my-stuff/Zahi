import { useMemo, useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import { ProductCard } from '../components/ProductCard'
import { categories, collections, colors, isAvailable, products } from '../data/catalog'
import { matches } from '../lib/search'
import { useLang, usePageMeta, useT } from '../app/lang'

const SIZES = ['XS', 'S', 'M', 'L', 'XL']
const PRICES = [20, 30, 40, 50]
type Sort = 'newest' | 'low' | 'high' | 'name'
const SORTS: Sort[] = ['newest', 'low', 'high', 'name']

export default function Shop() {
  const lang = useLang()
  const t = useT()
  usePageMeta(t.shop.title)
  const [sp, setSp] = useSearchParams()
  const [open, setOpen] = useState(false)
  const q = sp.get('q') ?? ''
  const cat = sp.get('cat') ?? ''
  const col = sp.get('col') ?? ''
  const size = sp.get('size') ?? ''
  const color = sp.get('color') ?? ''
  const max = Number(sp.get('max')) || 0
  const sortParam = sp.get('sort')
  const sort: Sort = SORTS.includes(sortParam as Sort) ? (sortParam as Sort) : 'newest'

  const set = (key: string, value: string) => {
    const next = new URLSearchParams(sp)
    if (value) next.set(key, value); else next.delete(key)
    setSp(next, { replace: true })
  }

  const list = useMemo(() => {
    const out = products.filter((p) =>
      matches(p, q) && (!cat || p.category === cat) && (!col || p.collections.includes(col)) &&
      (!color || p.colors.includes(color)) && (!max || p.priceUsd <= max) &&
      (!size || p.colors.some((c) => isAvailable(p, size, c))))
    if (sort === 'low') out.sort((a, b) => a.priceUsd - b.priceUsd)
    if (sort === 'high') out.sort((a, b) => b.priceUsd - a.priceUsd)
    if (sort === 'name') out.sort((a, b) => a.name[lang].localeCompare(b.name[lang], lang))
    return out
  }, [q, cat, col, size, color, max, sort, lang])

  const active: [string, string, string][] = []
  if (cat) active.push(['cat', t.shop.category, categories.find((c) => c.id === cat)?.name[lang] ?? cat])
  if (col) active.push(['col', t.shop.collection, collections.find((c) => c.id === col)?.name[lang] ?? col])
  if (size) active.push(['size', t.shop.size, size])
  if (color) active.push(['color', t.shop.color, colors.find((c) => c.id === color)?.name[lang] ?? color])
  if (max) active.push(['max', t.shop.price, t.shop.priceUnder(max)])

  const field = 'min-h-11 w-full rounded-xl border border-line bg-surface px-3'
  const clearAll = () => { const n = new URLSearchParams(); if (q) n.set('q', q); setSp(n, { replace: true }) }

  return (
    <>
      <h1 className="text-3xl font-extrabold">{t.shop.title}</h1>
      <div className="mt-4 grid gap-3 md:grid-cols-[1fr_auto_auto]">
        <div>
          <label htmlFor="q" className="sr-only">{t.shop.searchLabel}</label>
          <input id="q" type="search" value={q} onChange={(e) => set('q', e.target.value)} placeholder={t.shop.searchPlaceholder} className={field} />
        </div>
        <div>
          <label htmlFor="sort" className="sr-only">{t.shop.sort}</label>
          <select id="sort" value={sort} onChange={(e) => set('sort', e.target.value === 'newest' ? '' : e.target.value)} className={field}>
            {SORTS.map((s) => <option key={s} value={s}>{t.shop.sorts[s]}</option>)}
          </select>
        </div>
        <button type="button" className="min-h-11 rounded-xl border border-line bg-surface px-4 font-semibold md:hidden" aria-expanded={open} aria-controls="filters" onClick={() => setOpen((o) => !o)}>
          {open ? t.shop.hideFilters : t.shop.showFilters}
        </button>
      </div>

      <div className="mt-4 grid gap-6 md:grid-cols-[16rem_1fr]">
        <form id="filters" aria-label={t.shop.filters} className={`${open ? 'block' : 'hidden'} space-y-3 rounded-2xl border border-line bg-surface p-4 md:block md:self-start`} onSubmit={(e) => e.preventDefault()}>
          <div>
            <label htmlFor="f-cat" className="font-semibold">{t.shop.category}</label>
            <select id="f-cat" className={field} value={cat} onChange={(e) => set('cat', e.target.value)}>
              <option value="">{t.shop.all}</option>
              {categories.map((c) => <option key={c.id} value={c.id}>{c.name[lang]}</option>)}
            </select>
          </div>
          <div>
            <label htmlFor="f-col" className="font-semibold">{t.shop.collection}</label>
            <select id="f-col" className={field} value={col} onChange={(e) => set('col', e.target.value)}>
              <option value="">{t.shop.all}</option>
              {collections.map((c) => <option key={c.id} value={c.id}>{c.name[lang]}</option>)}
            </select>
          </div>
          <div>
            <label htmlFor="f-size" className="font-semibold">{t.shop.size}</label>
            <select id="f-size" className={field} value={size} onChange={(e) => set('size', e.target.value)}>
              <option value="">{t.shop.all}</option>
              {SIZES.map((s) => <option key={s} value={s}>{s}</option>)}
            </select>
          </div>
          <div>
            <label htmlFor="f-color" className="font-semibold">{t.shop.color}</label>
            <select id="f-color" className={field} value={color} onChange={(e) => set('color', e.target.value)}>
              <option value="">{t.shop.all}</option>
              {colors.map((c) => <option key={c.id} value={c.id}>{c.name[lang]}</option>)}
            </select>
          </div>
          <div>
            <label htmlFor="f-price" className="font-semibold">{t.shop.price}</label>
            <select id="f-price" className={field} value={max || ''} onChange={(e) => set('max', e.target.value)}>
              <option value="">{t.shop.all}</option>
              {PRICES.map((n) => <option key={n} value={n}>{t.shop.priceUnder(n)}</option>)}
            </select>
          </div>
          <button type="button" className="min-h-11 w-full rounded-xl border border-line font-semibold" onClick={clearAll}>{t.shop.clear}</button>
        </form>

        <section aria-label={t.shop.title}>
          {active.length > 0 && (
            <ul className="mb-3 flex flex-wrap gap-2">
              {active.map(([key, label, value]) => (
                <li key={key}>
                  <button type="button" className="inline-flex min-h-11 items-center gap-2 rounded-full border border-brand bg-surface px-3" onClick={() => set(key, '')}>
                    <span>{label}: {value}</span><span aria-hidden="true">×</span><span className="sr-only">{t.shop.clear}</span>
                  </button>
                </li>
              ))}
            </ul>
          )}
          <p className="mb-3 text-muted" role="status" aria-live="polite">{t.shop.results(list.length)}</p>
          {list.length === 0 ? (
            <div className="rounded-2xl border border-line bg-surface p-8 text-center">
              <h2 className="text-xl font-bold">{t.shop.emptyTitle}</h2>
              <p className="text-muted">{t.shop.emptyBody}</p>
              <button type="button" className="mt-4 min-h-11 rounded-full bg-brand px-6 font-bold text-on-brand" onClick={() => setSp(new URLSearchParams(), { replace: true })}>{t.shop.clear}</button>
            </div>
          ) : (
            <div className="grid grid-cols-2 gap-3 lg:grid-cols-3">
              {list.map((p, i) => <ProductCard key={p.slug} p={p} as="h2" wide={i % 7 === 0 && list.length > 3} />)}
            </div>
          )}
        </section>
      </div>
    </>
  )
}
