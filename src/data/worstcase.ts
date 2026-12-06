// DEV ONLY. Realistic worst-case fixtures used with ?data=worst|empty|one|huge (see DevDataToggle).
// In production builds import.meta.env.DEV is false and none of this is used.
import type { Color, Product } from './types'

export type DevMode = 'worst' | 'empty' | 'one' | 'huge'
const S = ['XS', 'S', 'M', 'L', 'XL']

export const worstColors: Color[] = [
  { id: 'olive', name: { ar: 'أخضر زيتوني غامق مائل للرمادي', en: 'Dark grayish olive green' }, hex: '#5b6b4a' },
]

const worst: Product[] = [
  { slug: 'worst-long-name', name: { ar: 'فستان سهرة طويل مطرز بالخرز والدانتيل بأكمام شفافة ونقشة زهور', en: 'Embroidered Long Sleeve Evening Maxi Dress with Beaded Lace Trim and Floral Pattern' },
    description: { ar: 'وصف طويل جداً لقطعة تحتوي على تفاصيل كثيرة، وهو يستمر لسطرين أو ثلاثة أسطر حتى نرى كيف يتصرف التصميم (نموذج تجريبي).', en: 'A very long description for a piece with many details that runs on for two or three lines so we can see how the layout copes (demo).' },
    category: 'dresses', collections: ['weekend'], priceUsd: 1249.99, colors: ['olive', 'rose', 'ivory'], sizes: S, unavailable: ['XL|olive', 'XS|rose'], isDemo: true },
  { slug: 'worst-emoji-markup', name: { ar: 'تيشيرت 🌸 ربيع "مميز" & <b>50%</b>', en: 'Tee 🌸 "Spring" & <b>50%</b>' },
    description: { ar: 'اسم يحتوي رموزاً وعلامات اقتباس وشيفرة (نموذج تجريبي).', en: 'A name with emoji, quotes and markup (demo).' },
    category: 'tees', collections: ['spring-pop'], priceUsd: 0.5, colors: ['sun'], sizes: ['M'], unavailable: [], isDemo: true },
  { slug: 'worst-one-letter', name: { ar: 'ز', en: 'Z' }, description: { ar: 'اسم من حرف واحد.', en: 'A one-letter name.' },
    category: 'pants', collections: ['everyday'], priceUsd: 12999.5, colors: ['ivory', 'navy'], sizes: ['XS', 'XL'], unavailable: [], isDemo: true },
  { slug: 'worst-sold-out', name: { ar: 'جاكيت غير متوفر بالكامل', en: 'Fully Unavailable Jacket' }, description: { ar: 'كل المقاسات والألوان غير متوفرة.', en: 'Every size and color is unavailable.' },
    category: 'jackets', collections: ['weekend'], priceUsd: 59, colors: ['teal', 'navy'], sizes: ['S', 'M'],
    unavailable: ['S|teal', 'S|navy', 'M|teal', 'M|navy'], isDemo: true },
]

export function devData(base: Product[], mode: string | null): Product[] {
  if (!import.meta.env.DEV) return base
  if (mode === 'worst') return [...worst, ...base]
  if (mode === 'empty') return []
  if (mode === 'one') return base.slice(0, 1)
  if (mode === 'huge') return Array.from({ length: 200 }, (_, i) => ({ ...base[i % base.length], slug: `${base[i % base.length].slug}-${i}` }))
  return base
}
export const devMode = (): string | null => (import.meta.env.DEV && typeof window !== 'undefined' ? new URLSearchParams(window.location.search).get('data') : null)
