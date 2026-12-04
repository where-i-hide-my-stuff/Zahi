import { createContext, useContext, useEffect, useMemo, useState, type ReactNode } from 'react'
import { readStore, writeStore } from './storage'

export const THEMES = ['coral', 'violet', 'plum', 'soft', 'contrast', 'night'] as const
export const SIZES = ['md', 'lg', 'xl'] as const
export const MOTIONS = ['off', 'subtle', 'balanced', 'expressive'] as const
export type Theme = (typeof THEMES)[number]
export type TextSize = (typeof SIZES)[number]
export type Motion = (typeof MOTIONS)[number]
interface Prefs { theme: Theme; size: TextSize; motion: Motion }

const DEFAULTS: Prefs = { theme: 'coral', size: 'md', motion: 'subtle' }
const KEY = 'zahi-prefs-v1'
const isPrefs = (v: unknown): v is Prefs => {
  if (typeof v !== 'object' || v === null) return false
  const o = v as Record<string, unknown>
  return THEMES.includes(o.theme as Theme) && SIZES.includes(o.size as TextSize) && MOTIONS.includes(o.motion as Motion)
}

interface Ctx extends Prefs { setTheme(t: Theme): void; setSize(s: TextSize): void; setMotion(m: Motion): void }
const PrefsContext = createContext<Ctx | null>(null)

export function PrefsProvider({ children }: { children: ReactNode }) {
  // Light by default, even when the device is in dark mode: we never read prefers-color-scheme.
  const [prefs, setPrefs] = useState<Prefs>(() => readStore(KEY, DEFAULTS, isPrefs))
  useEffect(() => {
    const root = document.documentElement
    root.dataset.theme = prefs.theme
    root.dataset.size = prefs.size
    root.dataset.motion = prefs.motion
    writeStore(KEY, prefs)
  }, [prefs])
  const value = useMemo<Ctx>(
    () => ({ ...prefs, setTheme: (theme) => setPrefs((p) => ({ ...p, theme })), setSize: (size) => setPrefs((p) => ({ ...p, size })), setMotion: (motion) => setPrefs((p) => ({ ...p, motion })) }),
    [prefs],
  )
  return <PrefsContext.Provider value={value}>{children}</PrefsContext.Provider>
}
export function usePrefs(): Ctx {
  const c = useContext(PrefsContext)
  if (!c) throw new Error('usePrefs outside PrefsProvider')
  return c
}
