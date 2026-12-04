import { describe, expect, it } from 'vitest'
import { buildMessage, buildUrl, clean, isValidNumber, normalizeNumber } from './whatsapp'

const base = {
  lang: 'ar' as const, productName: 'تيشيرت قطن مريح', size: 'M', colorName: 'أصفر شمسي',
  quantity: 2, unitPrice: '$14.00', totalPrice: '$28.00', productUrl: 'https://example.com/product/easy-cotton-tee',
}

describe('whatsapp', () => {
  it('normalizes numbers to digits only', () => {
    expect(normalizeNumber('+961 70 769 793')).toBe('96170769793')
    expect(normalizeNumber('(961) 70-769-793')).toBe('96170769793')
    expect(normalizeNumber(undefined)).toBe('')
  })
  it('validates numbers', () => {
    expect(isValidNumber('96170769793')).toBe(true)
    expect(isValidNumber('')).toBe(false)
    expect(isValidNumber('123')).toBe(false)
  })
  it('returns null when the number is missing or invalid (never a fallback number)', () => {
    expect(buildUrl('', 'hi')).toBeNull()
    expect(buildUrl('abc', 'hi')).toBeNull()
  })
  it('encodes Arabic text and special characters', () => {
    const msg = buildMessage({ ...base, productName: 'قميص & "مميز" <b>50%</b> #1' })
    const url = buildUrl('96170769793', msg)!
    expect(url.startsWith('https://wa.me/96170769793?text=')).toBe(true)
    expect(url).not.toMatch(/[ \n"<>]/)
    expect(decodeURIComponent(url.split('?text=')[1])).toBe(msg)
  })
  it('contains every required field in both languages', () => {
    for (const lang of ['ar', 'en'] as const) {
      const msg = buildMessage({ ...base, lang })
      for (const part of ['M', '2', '$14.00', '$28.00', base.productUrl, base.productName, base.colorName]) {
        expect(msg).toContain(part)
      }
    }
  })
  it('clamps quantity to 1..10 and strips control characters', () => {
    expect(buildMessage({ ...base, quantity: 99 })).toContain('10')
    expect(buildMessage({ ...base, quantity: 0 })).toContain(': 1')
    expect(clean('a\n\tb\u202ec')).toBe('a b c')
  })
})
