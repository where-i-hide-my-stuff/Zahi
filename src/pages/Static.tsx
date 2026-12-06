import { useLang, usePageMeta, useT } from '../app/lang'
import type { Dict } from '../i18n/en'

type TextKey = 'delivery' | 'about' | 'contact' | 'privacy' | 'accessibility' | 'limits'

export function TextPage({ page }: { page: TextKey }) {
  const t = useT()
  const d = t.pages[page]
  usePageMeta(d.title)
  return (
    <article className="mx-auto max-w-2xl">
      <h1 className="text-3xl font-extrabold">{d.title}</h1>
      <div className="mt-3 space-y-3 text-lg">{d.body.map((x) => <p key={x}>{x}</p>)}</div>
    </article>
  )
}

const ROWS: [string, number, number, number][] = [['XS', 82, 64, 88], ['S', 88, 70, 94], ['M', 94, 76, 100], ['L', 100, 82, 106], ['XL', 106, 88, 112]]
export function SizeGuide() {
  const t: Dict = useT()
  const lang = useLang()
  const d = t.pages.sizeGuide
  usePageMeta(d.title)
  return (
    <article className="mx-auto max-w-2xl">
      <h1 className="text-3xl font-extrabold">{d.title}</h1>
      <p className="mt-2 text-muted">{d.intro}</p>
      <div className="mt-4 overflow-x-auto rounded-2xl border border-line bg-surface">
        <table className="w-full text-center">
          <caption className="sr-only">{d.title} ({lang === 'ar' ? 'سم' : 'cm'})</caption>
          <thead><tr>{d.cols.map((c) => <th key={c} scope="col" className="border-b border-line p-2 sm:p-3">{c}</th>)}</tr></thead>
          <tbody>{ROWS.map(([s, a, b, c]) => <tr key={s}><th scope="row" className="p-2 sm:p-3" dir="ltr">{s}</th><td className="p-2 sm:p-3" dir="ltr">{a}</td><td className="p-2 sm:p-3" dir="ltr">{b}</td><td className="p-2 sm:p-3" dir="ltr">{c}</td></tr>)}</tbody>
        </table>
      </div>
      <p className="mt-3">{d.note}</p>
    </article>
  )
}
