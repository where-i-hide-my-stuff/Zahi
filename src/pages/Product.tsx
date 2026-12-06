import { useRef, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { Art } from '../components/Art'
import { brand } from '../data/brand'
import { categoryById, colorById, isAvailable, isFullySoldOut, products } from '../data/catalog'
import { buildMessage, buildUrl, configuredNumber } from '../lib/whatsapp'
import { formatPrice, useLang, useLocalePath, usePageMeta, useT } from '../app/lang'
import NotFound from './NotFound'

export default function Product() {
  const { slug } = useParams()
  const product = products.find((p) => p.slug === slug)
  return product ? <ProductView key={product.slug} slug={product.slug} /> : <NotFound product />
}

function ProductView({ slug }: { slug: string }) {
  const p = products.find((x) => x.slug === slug)!
  const lang = useLang()
  const t = useT()
  const to = useLocalePath()
  usePageMeta(p.name[lang])
  const [size, setSize] = useState('')
  const [colorId, setColorId] = useState('')
  const [qty, setQty] = useState(1)
  const [error, setError] = useState('')
  const [prepared, setPrepared] = useState<{ message: string; url: string } | null>(null)
  const [copyMsg, setCopyMsg] = useState('')
  const sizeRef = useRef<HTMLFieldSetElement>(null)
  const colorRef = useRef<HTMLFieldSetElement>(null)
  const number = configuredNumber()
  const configured = number.length > 0
  const soldOut = isFullySoldOut(p)
  const art = categoryById(p.category)!.art

  const change = (fn: () => void) => { fn(); setPrepared(null); setError(''); setCopyMsg('') }
  const sizeOff = (s: string) => (colorId ? !isAvailable(p, s, colorId) : p.colors.every((c) => !isAvailable(p, s, c)))
  const colorOff = (c: string) => (size ? !isAvailable(p, size, c) : p.sizes.every((s) => !isAvailable(p, s, c)))

  function prepare() {
    if (!size || !colorId) {
      setError(!size && !colorId ? t.product.needBoth : !size ? t.product.needSize : t.product.needColor)
      ;(!size ? sizeRef : colorRef).current?.querySelector<HTMLElement>('input:not(:disabled)')?.focus()
      return
    }
    const message = buildMessage({
      lang, productName: p.name[lang], size, colorName: colorById(colorId).name[lang], quantity: qty,
      unitPrice: formatPrice(lang, p.priceUsd), totalPrice: formatPrice(lang, p.priceUsd * qty),
      productUrl: `${window.location.origin}${to(`/product/${p.slug}`)}`,
    })
    const url = buildUrl(number, message)
    if (!url) return
    setError('')
    setPrepared({ message, url })
  }

  async function copy() {
    try {
      await navigator.clipboard.writeText(prepared!.message)
      setCopyMsg(t.order.copied)
    } catch {
      setCopyMsg(t.order.copyFail)
    }
  }

  const chosenColor = colorId ? colorById(colorId) : null
  const key = 'key pop flex min-h-11 min-w-12 cursor-pointer items-center justify-center rounded-xl border-2 border-line bg-surface px-3 font-bold select-none has-[:checked]:border-brand has-[:checked]:bg-brand has-[:checked]:text-on-brand has-[:disabled]:cursor-not-allowed has-[:disabled]:text-muted has-[:disabled]:line-through has-[:focus-visible]:outline has-[:focus-visible]:outline-3 has-[:focus-visible]:outline-offset-2'

  return (
    <>
      <Link to={to('/shop')} className="inline-flex min-h-11 items-center font-semibold underline underline-offset-4">{t.product.back}</Link>
      <div className="mt-2 grid gap-6 md:grid-cols-2">
        <div className="flex min-w-0 items-center justify-center rounded-3xl bg-surface p-6">
          <Art type={art} fill={chosenColor ? chosenColor.hex : 'var(--line)'} label={`${p.name[lang]}${chosenColor ? ` - ${chosenColor.name[lang]}` : ''}`} className="h-72 w-auto md:h-96" />
        </div>
        <div className="min-w-0">
          <p className="text-sm font-semibold text-muted">{brand.demoLabel[lang]}</p>
          <h1 className="text-3xl font-extrabold [overflow-wrap:anywhere]">{p.name[lang]}</h1>
          <p className="mt-1 text-2xl font-bold" dir="ltr">{formatPrice(lang, p.priceUsd)}</p>
          <p className="mt-2 text-muted">{p.description[lang]}</p>

          <fieldset ref={sizeRef} className="mt-5 min-w-0">
            <legend className="mb-2 font-bold">{t.product.size}</legend>
            <div className="flex flex-wrap gap-2">
              {p.sizes.map((s) => (
                <label key={s} className={key}>
                  <input type="radio" name="size" value={s} className="sr-only" checked={size === s} disabled={sizeOff(s)} onChange={() => change(() => setSize(s))} />
                  <span dir="ltr">{s}</span>
                  {sizeOff(s) && <span className="sr-only"> ({t.product.unavailableLabel})</span>}
                </label>
              ))}
            </div>
          </fieldset>

          <fieldset ref={colorRef} className="mt-5 min-w-0">
            <legend className="mb-2 font-bold">{t.product.color}</legend>
            <div className="flex flex-wrap gap-3">
              {p.colors.map((c) => {
                const col = colorById(c)
                const off = colorOff(c)
                return (
                  <label key={c} data-checked={colorId === c} className={`swatch pop flex w-20 cursor-pointer flex-col items-center gap-1 text-center text-sm has-[:disabled]:cursor-not-allowed has-[:disabled]:opacity-60 has-[:focus-visible]:outline has-[:focus-visible]:outline-3 has-[:focus-visible]:outline-offset-2 rounded-xl p-1`}>
                    <input type="radio" name="color" value={c} className="sr-only" checked={colorId === c} disabled={off} onChange={() => change(() => setColorId(c))} />
                    <span aria-hidden="true" className={`relative block h-11 w-11 rounded-full border-2 ${colorId === c ? 'border-ink ring-4 ring-brand' : 'border-line'}`} style={{ background: col.hex }}>
                      {off && <span className="absolute inset-0 flex items-center justify-center text-xl font-bold text-ink">/</span>}
                    </span>
                    <span className={off ? 'line-through' : ''}>{col.name[lang]}</span>
                    {off && <span className="sr-only">({t.product.unavailableLabel})</span>}
                  </label>
                )
              })}
            </div>
          </fieldset>

          <div className="mt-5">
            <p className="mb-2 font-bold" id="qty-label">{t.product.quantity}</p>
            <div role="group" aria-labelledby="qty-label" className="inline-flex items-center gap-2">
              <button type="button" className="key pop min-h-11 min-w-11 rounded-xl border-2 border-line bg-surface text-xl font-bold disabled:opacity-50" aria-label={t.product.less} disabled={qty <= 1} onClick={() => change(() => setQty((q) => q - 1))}>-</button>
              <output className="min-w-10 text-center text-xl font-bold" aria-live="polite" dir="ltr">{qty}</output>
              <button type="button" className="key pop min-h-11 min-w-11 rounded-xl border-2 border-line bg-surface text-xl font-bold disabled:opacity-50" aria-label={t.product.more} disabled={qty >= brand.maxQuantity} onClick={() => change(() => setQty((q) => q + 1))}>+</button>
            </div>
          </div>

          <p className="mt-4 text-muted">
            {t.product.chosen}: <span dir="auto">{size || t.product.none}</span> / <span dir="auto">{chosenColor ? chosenColor.name[lang] : t.product.none}</span> · {t.product.total}: <span dir="ltr">{formatPrice(lang, p.priceUsd * qty)}</span>
          </p>

          {error && <p role="alert" className="mt-3 rounded-xl border-2 border-brand bg-surface p-3 font-semibold">{error}</p>}
          {soldOut && <p className="mt-3 rounded-xl border border-line bg-surface p-3 font-semibold">{t.card.unavailable}</p>}
          {!configured && <p className="mt-3 rounded-xl border border-line bg-surface p-3">{t.order.notConfigured}</p>}

          <button type="button" className="key pop mt-4 min-h-12 w-full rounded-full bg-brand px-6 text-lg font-bold text-on-brand disabled:cursor-not-allowed disabled:opacity-50" disabled={!configured || soldOut} onClick={prepare}>
            {t.product.prepare}
          </button>
          <p className="mt-2 text-sm text-muted">{t.order.demoNote}</p>

          <div aria-live="polite">
            {prepared && (
              <section className="enter mt-4 rounded-2xl border-2 border-accent bg-surface p-4" aria-label={t.order.preview}>
                <p className="font-bold">{t.order.ready}</p>
                <label htmlFor="msg" className="mt-3 block text-sm font-semibold">{t.order.preview}</label>
                <textarea id="msg" readOnly rows={8} value={prepared.message} className="mt-1 w-full rounded-xl border border-line bg-page p-3" />
                <div className="mt-3 flex flex-wrap gap-2">
                  <a href={prepared.url} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center rounded-full bg-brand px-5 font-bold text-on-brand">{t.order.open}</a>
                  <button type="button" className="min-h-11 rounded-full border-2 border-line px-5 font-bold" onClick={copy}>{t.order.copy}</button>
                </div>
                {copyMsg && <p className="mt-2" role="status">{copyMsg}</p>}
                <p className="mt-2 text-sm text-muted">{t.order.fallback} {t.order.number}: <span dir="ltr">+{number}</span></p>
              </section>
            )}
          </div>

          <p className="mt-5"><Link to={to('/size-guide')} className="inline-flex min-h-11 items-center font-semibold underline underline-offset-4">{t.product.sizeGuideLink}</Link></p>
        </div>
      </div>
    </>
  )
}
