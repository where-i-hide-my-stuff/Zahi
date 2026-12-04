import type { Lang } from '../data/types'

export interface OrderInput {
  lang: Lang
  productName: string
  size: string
  colorName: string
  quantity: number
  unitPrice: string // already formatted with currency, e.g. "$24.00"
  totalPrice: string
  productUrl: string
}

/** Remove control characters and collapse whitespace so product text cannot break the message. */
export const clean = (s: string): string =>
  s.replace(/[\u0000-\u001f\u007f\u200e\u200f\u202a-\u202e]/g, ' ').replace(/\s+/g, ' ').trim()

const lines = {
  ar: (o: OrderInput) => [
    'مرحباً، أود طلب هذه القطعة (طلب تجريبي):',
    `المنتج: ${o.productName}`,
    `المقاس: ${o.size}`,
    `اللون: ${o.colorName}`,
    `الكمية: ${o.quantity}`,
    `السعر: ${o.unitPrice} للقطعة، المجموع ${o.totalPrice}`,
    `الرابط: ${o.productUrl}`,
  ],
  en: (o: OrderInput) => [
    'Hello, I would like to order this item (demo request):',
    `Product: ${o.productName}`,
    `Size: ${o.size}`,
    `Color: ${o.colorName}`,
    `Quantity: ${o.quantity}`,
    `Price: ${o.unitPrice} each, total ${o.totalPrice}`,
    `Link: ${o.productUrl}`,
  ],
}

export function buildMessage(o: OrderInput): string {
  const safe: OrderInput = {
    ...o,
    productName: clean(o.productName), size: clean(o.size), colorName: clean(o.colorName),
    unitPrice: clean(o.unitPrice), totalPrice: clean(o.totalPrice), productUrl: clean(o.productUrl),
    quantity: Math.min(10, Math.max(1, Math.trunc(o.quantity) || 1)),
  }
  return lines[o.lang](safe).join('\n')
}

/** Keep digits only. WhatsApp wants international format with no +, spaces, dashes or leading zeros. */
export const normalizeNumber = (raw: string | undefined): string => (raw ?? '').replace(/\D/g, '').replace(/^0+/, '')
export const isValidNumber = (n: string): boolean => /^[1-9]\d{7,14}$/.test(n)

export function buildUrl(number: string, message: string): string | null {
  const n = normalizeNumber(number)
  if (!isValidNumber(n)) return null
  return `https://wa.me/${n}?text=${encodeURIComponent(message)}`
}

export const configuredNumber = (): string => normalizeNumber(import.meta.env.VITE_WHATSAPP_NUMBER)
