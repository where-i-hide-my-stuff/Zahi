import { Link } from 'react-router-dom'
import { Art } from '../components/Art'
import { ProductCard } from '../components/ProductCard'
import { collections, colorById, products } from '../data/catalog'
import { brand } from '../data/brand'
import { useLang, useLocalePath, usePageMeta, useT } from '../app/lang'

export default function Home() {
  const lang = useLang()
  const t = useT()
  const to = useLocalePath()
  usePageMeta(t.nav.home)
  return (
    <>
      <section className="grid items-center gap-6 rounded-3xl bg-surface p-6 md:grid-cols-2 md:p-10">
        <div className="min-w-0">
          <p className="enter font-semibold text-brand">{t.home.heroKicker}</p>
          <h1 style={{ transitionDelay: '50ms' }} className="enter mt-1 text-3xl font-extrabold leading-tight sm:text-4xl md:text-5xl">{brand.tagline[lang]}</h1>
          <Link to={to('/shop')} style={{ transitionDelay: '100ms' }} className="enter mt-5 inline-flex min-h-11 items-center rounded-full bg-brand px-6 font-bold text-on-brand">{t.home.heroCta}</Link>
        </div>
        <div className="flex w-full min-w-0 items-end justify-center gap-1 md:gap-2" aria-hidden="true">
          <div className="min-w-0 flex-1 rounded-full bg-page p-2 md:p-4"><Art type="dress" fill={colorById("coral").hex} className="mx-auto h-auto max-h-24 w-full md:max-h-36" /></div>
          <div className="min-w-0 flex-1 rounded-full bg-page p-2 md:p-4"><Art type="hoodie" fill={colorById("sun").hex} className="mx-auto h-auto max-h-32 w-full md:max-h-44" /></div>
          <div className="min-w-0 flex-1 rounded-full bg-page p-2 md:p-4"><Art type="tee" fill={colorById("sky").hex} className="mx-auto h-auto max-h-20 w-full md:max-h-32" /></div>
        </div>
      </section>

      <section className="mt-10" aria-labelledby="h-col">
        <h2 id="h-col" className="text-2xl font-bold">{t.home.collectionsTitle}</h2>
        <div className="mt-3 grid gap-3 md:grid-cols-3">
          {collections.map((c, i) => (
            <Link key={c.id} to={to(`/shop?col=${c.id}`)} className={`rounded-2xl border border-line bg-surface p-5 ${i === 0 ? 'md:col-span-2' : ''}`}>
              <h3 className="text-xl font-bold">{c.name[lang]}</h3>
              <p className="text-muted">{c.blurb[lang]}</p>
              <span className="mt-2 inline-block font-semibold underline underline-offset-4">{t.collections.see}</span>
            </Link>
          ))}
        </div>
      </section>

      <section className="mt-10" aria-labelledby="h-new">
        <div className="flex items-baseline justify-between">
          <h2 id="h-new" className="text-2xl font-bold">{t.home.newTitle}</h2>
          <Link to={to('/shop')} className="inline-flex min-h-11 items-center font-semibold underline underline-offset-4">{t.home.viewAll}</Link>
        </div>
        <div className="mt-3 grid grid-cols-2 gap-3 md:grid-cols-4">
          {products.slice(0, 4).map((p) => <ProductCard key={p.slug} p={p} />)}
        </div>
      </section>

      <section className="mt-10 rounded-3xl bg-surface p-6" aria-labelledby="h-how">
        <h2 id="h-how" className="text-2xl font-bold">{t.home.howTitle}</h2>
        <ol className="mt-3 grid gap-3 md:grid-cols-3">
          {t.home.how.map((s, i) => (
            <li key={s} className="flex items-center gap-3">
              <span aria-hidden="true" className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-ink font-bold text-page">{i + 1}</span>
              <span className="font-semibold">{s}</span>
            </li>
          ))}
        </ol>
      </section>
    </>
  )
}
