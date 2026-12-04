import { useEffect, useRef, useState } from 'react'
import { MOTIONS, SIZES, THEMES, usePrefs } from '../app/prefs'
import { useT } from '../app/lang'

export function StylePanel() {
  const t = useT()
  const prefs = usePrefs()
  const [open, setOpen] = useState(false)
  const btn = useRef<HTMLButtonElement>(null)
  const panel = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (!open) return
    panel.current?.querySelector<HTMLElement>('input')?.focus()
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') { setOpen(false); btn.current?.focus() }
    }
    document.addEventListener('keydown', onKey)
    return () => document.removeEventListener('keydown', onKey)
  }, [open])

  const sizeLabel = { md: t.style.normal, lg: t.style.larger, xl: t.style.larger }
  const sizeText = { md: 'A', lg: 'A+', xl: 'A++' }
  const radio = 'flex min-h-11 cursor-pointer items-center gap-2 rounded-xl border border-line px-3 py-2 has-[:checked]:border-brand has-[:checked]:ring-2 has-[:checked]:ring-brand has-[:focus-visible]:outline has-[:focus-visible]:outline-3'

  return (
    <div className="relative">
      <button ref={btn} type="button" className="min-h-11 rounded-full border border-line bg-surface px-4 font-semibold" aria-expanded={open} aria-controls="style-panel" onClick={() => setOpen((o) => !o)}>
        {t.nav.openStyle}
      </button>
      {open && (
        <div ref={panel} id="style-panel" role="dialog" aria-label={t.style.title} className="enter enter-panel fixed inset-x-3 top-24 z-40 max-h-[80vh] overflow-y-auto rounded-2xl border border-line bg-surface p-4 shadow-lg sm:absolute sm:inset-x-auto sm:end-0 sm:top-full sm:mt-2 sm:w-[22rem]">
          <fieldset>
            <legend className="mb-2 font-bold">{t.style.theme}</legend>
            <div className="grid grid-cols-2 gap-2">
              {THEMES.map((id) => (
                <label key={id} className={radio}>
                  <input type="radio" name="theme" className="sr-only" checked={prefs.theme === id} onChange={() => prefs.setTheme(id)} />
                  <span data-theme={id} aria-hidden="true" className="inline-flex shrink-0 overflow-hidden rounded-full border border-line">
                    <span className="h-5 w-5 bg-page" /><span className="h-5 w-5 bg-brand" /><span className="h-5 w-5 bg-accent" />
                  </span>
                  <span className="text-sm">{t.style.themes[id]}</span>
                </label>
              ))}
            </div>
          </fieldset>
          <fieldset className="mt-4">
            <legend className="mb-2 font-bold">{t.style.textSize}</legend>
            <div className="flex gap-2">
              {SIZES.map((id) => (
                <label key={id} className={`${radio} flex-1 justify-center`}>
                  <input type="radio" name="size" className="sr-only" checked={prefs.size === id} onChange={() => prefs.setSize(id)} />
                  <span aria-hidden="true">{sizeText[id]}</span>
                  <span className="sr-only">{id === 'md' ? t.style.normal : id === 'lg' ? t.style.larger : sizeLabel[id] + ' +'}</span>
                </label>
              ))}
            </div>
          </fieldset>
          <fieldset className="mt-4">
            <legend className="mb-2 font-bold">{t.style.motion}</legend>
            <div className="grid grid-cols-2 gap-2">
              {MOTIONS.map((id) => (
                <label key={id} className={radio}>
                  <input type="radio" name="motion" className="sr-only" checked={prefs.motion === id} onChange={() => prefs.setMotion(id)} />
                  <span className="text-sm">{t.style.motions[id]}</span>
                </label>
              ))}
            </div>
            <p className="mt-2 text-sm text-muted">{t.style.motionNote}</p>
          </fieldset>
          <button type="button" className="mt-4 min-h-11 w-full rounded-xl bg-brand font-semibold text-on-brand" onClick={() => { setOpen(false); btn.current?.focus() }}>{t.style.close}</button>
        </div>
      )}
    </div>
  )
}
