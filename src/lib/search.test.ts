import { describe, expect, it } from 'vitest'
import { products } from '../data/catalog'
import { matches, normalize } from './search'

describe('search normalization', () => {
  it('unifies Arabic letter variants and strips marks', () => {
    expect(normalize('فُسْتَان')).toBe(normalize('فستان'))
    expect(normalize('أوفر')).toBe(normalize('اوفر'))
    expect(normalize('مريحة')).toBe(normalize('مريحه'))
  })
  it('finds products in both languages', () => {
    const find = (q: string) => products.filter((p) => matches(p, q)).map((p) => p.slug)
    expect(find('فستان')).toContain('summer-dress')
    expect(find('hoodie')).toContain('soft-hoodie')
    expect(find('اوفر سايز')).toContain('oversized-tee')
    expect(find('zzzz')).toEqual([])
  })
  it('returns everything for an empty query', () => {
    expect(products.filter((p) => matches(p, '  '))).toHaveLength(18)
  })
})
