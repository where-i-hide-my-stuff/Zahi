import { Link } from 'react-router-dom'
import { Art } from './Art'
import { categoryById, colorById, isFullySoldOut } from '../data/catalog'
import type { Product } from '../data/types'
import { formatPrice, useLang, useLocalePath, useT } from '../app/lang'

export function ProductCard({ p, wide = false, as: Heading = 'h3' }: { p: Product; wide?: boolean; as?: 'h2' | 'h3' }) {
  const lang = useLang()
  const t = useT()
  const to = useLocalePath()
  const art = categoryById(p.category)!.art
  const soldOut = isFullySoldOut(p)
  return (
    <Link to={to(`/product/${p.slug}`)} className={`lift block rounded-3xl border border-line bg-surface p-3 ${wide ? 'sm:col-span-2' : ''}`}>
      <div className={`flex items-center justify-center rounded-xl bg-page ${wide ? 'h-48 sm:h-56' : 'h-40 sm:h-48'}`}>
        <Art type={art} fill={colorById(p.colors[0]).hex} className="lift-art h-[85%] w-auto" />
      </div>
      <div className="mt-3 flex items-start justify-between gap-2">
        <Heading title={p.name[lang]} className="line-clamp-2 min-w-0 text-base font-semibold [overflow-wrap:anywhere]">{p.name[lang]}</Heading>
        <span className="shrink-0 font-bold" dir="ltr">{formatPrice(lang, p.priceUsd)}</span>
      </div>
      <p className="mt-1 text-sm text-muted">{t.card.colorsCount(p.colors.length)}{soldOut ? ` · ${t.card.unavailable}` : ''}</p>
    </Link>
  )
}
