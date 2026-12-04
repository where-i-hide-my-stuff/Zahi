import { Link } from 'react-router-dom'
import { useLocalePath, usePageMeta, useT } from '../app/lang'

export default function NotFound({ product = false }: { product?: boolean }) {
  const t = useT()
  const to = useLocalePath()
  const title = product ? t.product.notFoundTitle : t.notFound.title
  usePageMeta(title)
  return (
    <div className="mx-auto max-w-xl rounded-3xl bg-surface p-8 text-center">
      <h1 className="text-3xl font-extrabold">{title}</h1>
      <p className="mt-2 text-muted">{product ? t.product.notFoundBody : t.notFound.body}</p>
      <Link to={to(product ? '/shop' : '/')} className="mt-5 inline-flex min-h-11 items-center rounded-full bg-brand px-6 font-bold text-on-brand">{product ? t.product.back : t.notFound.home}</Link>
    </div>
  )
}
