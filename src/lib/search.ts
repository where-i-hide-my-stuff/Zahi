import type { Lang, Product } from '../data/types'
import { categoryById, collections } from '../data/catalog'

/** Arabic + English normalization: lowercases, strips diacritics/tatweel, unifies letter variants. */
export function normalize(input: string): string {
  return input
    .normalize('NFKD')
    .replace(/[\u064b-\u065f\u0670\u0640]/g, '') // tashkeel + tatweel
    .replace(/[\u0300-\u036f]/g, '') // latin accents
    .replace(/[أإآٱ]/g, 'ا')
    .replace(/ى/g, 'ي')
    .replace(/ة/g, 'ه')
    .replace(/ؤ/g, 'و')
    .replace(/ئ/g, 'ي')
    .toLowerCase()
    .replace(/\s+/g, ' ')
    .trim()
}

export function haystack(p: Product): string {
  const cat = categoryById(p.category)
  const cols = p.collections.map((id) => collections.find((c) => c.id === id)).filter(Boolean)
  return normalize(
    [p.name.ar, p.name.en, cat?.name.ar, cat?.name.en, ...cols.flatMap((c) => [c!.name.ar, c!.name.en])].join(' '),
  )
}

export function matches(p: Product, query: string, _lang?: Lang): boolean {
  const terms = normalize(query).split(' ').filter(Boolean)
  if (!terms.length) return true
  const h = haystack(p)
  return terms.every((t) => h.includes(t))
}
