import { devMode } from '../data/worstcase'

// DEV ONLY (rendered only when import.meta.env.DEV). Swaps the data fixture via ?data=...
const OPTIONS: [string, string][] = [['', 'Demo'], ['worst', 'Worst case'], ['empty', 'Empty'], ['one', 'One'], ['huge', '200 items']]

export function DevDataToggle() {
  const current = devMode() ?? ''
  return (
    <div role="group" aria-label="Dev data" dir="ltr" className="fixed bottom-3 left-1/2 z-50 flex -translate-x-1/2 gap-1 rounded-full bg-neutral-300 p-1 font-sans text-xs text-black shadow">
      {OPTIONS.map(([v, label]) => (
        <a key={label} href={v ? `?data=${v}` : window.location.pathname} aria-current={current === v} className={`rounded-full px-3 py-1 ${current === v ? 'bg-white font-semibold' : ''}`}>{label}</a>
      ))}
    </div>
  )
}
