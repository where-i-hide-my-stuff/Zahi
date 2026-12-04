import { Link } from 'react-router-dom'
import { collections, products } from '../data/catalog'
import { useLang, useLocalePath, usePageMeta, useT } from '../app/lang'

export default function Collections() {
  const lang = useLang()
  const t = useT()
  const to = useLocalePath()
  usePageMeta(t.collections.title)
  return (
    <>
      <h1 className="text-3xl font-extrabold">{t.collections.title}</h1>
      <p className="text-muted">{t.collections.intro}</p>
      <div className="mt-4 space-y-3">
        {collections.map((c) => (
          <Link key={c.id} to={to(`/shop?col=${c.id}`)} className="block rounded-2xl border border-line bg-surface p-5">
            <h2 className="text-2xl font-bold">{c.name[lang]}</h2>
            <p className="text-muted">{c.blurb[lang]}</p>
            <p className="mt-1 font-semibold underline underline-offset-4">{t.collections.see} ({t.shop.results(products.filter((p) => p.collections.includes(c.id)).length)})</p>
          </Link>
        ))}
      </div>
    </>
  )
}
