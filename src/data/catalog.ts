// Editable catalog. DEMO CONTENT: 18 demo products. Prices are USD.
import { colorSchema, productSchema, type Category, type Collection, type Color, type Product } from './types'
import { devData, devMode, worstColors } from './worstcase'

export const colors: Color[] = [
  ...(import.meta.env.DEV && devMode() === 'worst' ? worstColors : []),
  { id: 'sun', name: { ar: 'أصفر شمسي', en: 'Sun yellow' }, hex: '#f2b01e' },
  { id: 'coral', name: { ar: 'مرجاني', en: 'Coral' }, hex: '#e8604c' },
  { id: 'teal', name: { ar: 'تيل', en: 'Teal' }, hex: '#1f9e89' },
  { id: 'sky', name: { ar: 'سماوي', en: 'Sky blue' }, hex: '#6bb6e8' },
  { id: 'lilac', name: { ar: 'ليلكي', en: 'Lilac' }, hex: '#b79ae8' },
  { id: 'ivory', name: { ar: 'عاجي', en: 'Ivory' }, hex: '#f4ebdd' },
  { id: 'navy', name: { ar: 'كحلي', en: 'Navy' }, hex: '#2b2840' },
  { id: 'rose', name: { ar: 'وردي', en: 'Rose' }, hex: '#f28da6' },
]

export const categories: Category[] = [
  { id: 'tees', art: 'tee', name: { ar: 'تيشيرتات', en: 'T-shirts' }, blurb: { ar: 'قطعة أساسية مريحة (نموذج تجريبي).', en: 'An easy everyday piece (demo).' } },
  { id: 'shirts', art: 'shirt', name: { ar: 'قمصان', en: 'Shirts' }, blurb: { ar: 'قميص بأزرار بقصّة مرتبة (نموذج تجريبي).', en: 'A neat button-up shirt (demo).' } },
  { id: 'hoodies', art: 'hoodie', name: { ar: 'هوديز', en: 'Hoodies' }, blurb: { ar: 'دفء وراحة (نموذج تجريبي).', en: 'Warm and comfortable (demo).' } },
  { id: 'dresses', art: 'dress', name: { ar: 'فساتين', en: 'Dresses' }, blurb: { ar: 'فستان لكل مناسبة (نموذج تجريبي).', en: 'A dress for any occasion (demo).' } },
  { id: 'pants', art: 'pants', name: { ar: 'بناطيل', en: 'Pants' }, blurb: { ar: 'بنطلون بقصّة مريحة (نموذج تجريبي).', en: 'A comfortable fit (demo).' } },
  { id: 'jackets', art: 'jacket', name: { ar: 'جاكيتات', en: 'Jackets' }, blurb: { ar: 'طبقة إضافية بأسلوب (نموذج تجريبي).', en: 'An extra layer with style (demo).' } },
]

export const collections: Collection[] = [
  { id: 'spring-pop', name: { ar: 'ألوان الربيع', en: 'Spring Pop' }, blurb: { ar: 'ألوان مبهجة للأيام المشمسة.', en: 'Cheerful colors for sunny days.' } },
  { id: 'everyday', name: { ar: 'كل يوم', en: 'Everyday' }, blurb: { ar: 'قطع نلبسها كل يوم.', en: 'Pieces you reach for daily.' } },
  { id: 'weekend', name: { ar: 'عطلة نهاية الأسبوع', en: 'Weekend' }, blurb: { ar: 'راحة وأسلوب للخروج.', en: 'Relaxed looks for time off.' } },
]

const S = ['XS', 'S', 'M', 'L', 'XL']
type Row = [slug: string, ar: string, en: string, cat: string, col: string[], price: number, colors: string[], unavailable: string[]]
const rows: Row[] = [
  ['easy-cotton-tee', 'تيشيرت قطن مريح', 'Easy Cotton Tee', 'tees', ['everyday'], 14, ['sun', 'ivory', 'teal', 'navy'], ['XS|navy']],
  ['dotty-graphic-tee', 'تيشيرت مطبوع بنقاط', 'Dotty Graphic Tee', 'tees', ['spring-pop'], 18, ['coral', 'sky', 'ivory'], []],
  ['oversized-tee', 'تيشيرت أوفر سايز', 'Oversized Tee', 'tees', ['weekend'], 19, ['lilac', 'ivory', 'navy'], ['XL|lilac']],
  ['light-linen-shirt', 'قميص كتان خفيف', 'Light Linen Shirt', 'shirts', ['everyday'], 34, ['ivory', 'sky', 'teal'], ['S|sky']],
  ['striped-shirt', 'قميص مخطط', 'Striped Shirt', 'shirts', ['spring-pop'], 32, ['sky', 'rose', 'sun'], []],
  ['pocket-shirt', 'قميص بجيب أمامي', 'Pocket Shirt', 'shirts', ['weekend'], 29, ['ivory', 'coral', 'navy'], ['XS|coral', 'XS|navy']],
  ['soft-hoodie', 'هودي ناعم', 'Soft Hoodie', 'hoodies', ['everyday'], 38, ['lilac', 'navy', 'ivory'], []],
  ['zip-hoodie', 'هودي بسحاب', 'Zip Hoodie', 'hoodies', ['weekend'], 42, ['teal', 'navy', 'coral'], ['M|coral']],
  ['oversized-hoodie', 'هودي أوفر سايز', 'Oversized Hoodie', 'hoodies', ['weekend', 'spring-pop'], 44, ['sun', 'rose', 'sky'], []],
  ['summer-dress', 'فستان صيفي', 'Summer Dress', 'dresses', ['spring-pop'], 36, ['sun', 'rose', 'sky', 'ivory'], ['XL|rose']],
  ['shirt-dress', 'فستان قميص', 'Shirt Dress', 'dresses', ['everyday'], 46, ['navy', 'teal', 'ivory'], []],
  ['long-sleeve-maxi-dress', 'فستان طويل بأكمام', 'Long Sleeve Maxi Dress', 'dresses', ['weekend'], 58, ['coral', 'lilac', 'navy'], ['XS|lilac']],
  ['wide-leg-pants', 'بنطلون واسع', 'Wide-Leg Pants', 'pants', ['everyday'], 39, ['ivory', 'navy', 'teal'], []],
  ['cargo-pants', 'بنطلون كارغو', 'Cargo Pants', 'pants', ['weekend'], 45, ['teal', 'navy', 'sun'], ['L|sun']],
  ['straight-jeans', 'بنطلون جينز مستقيم', 'Straight Jeans', 'pants', ['everyday'], 48, ['sky', 'navy'], []],
  ['light-jacket', 'جاكيت خفيف', 'Light Jacket', 'jackets', ['spring-pop'], 52, ['sun', 'sky', 'coral'], []],
  ['denim-jacket', 'جاكيت دنيم', 'Denim Jacket', 'jackets', ['everyday'], 55, ['sky', 'navy'], ['XS|navy']],
  ['padded-jacket', 'جاكيت مبطن', 'Padded Jacket', 'jackets', ['weekend'], 58, ['rose', 'navy', 'teal'], []],
]

// Validated at load time: a typo in this file fails loudly instead of breaking the page.
const demoProducts: Product[] = rows.map(([slug, ar, en, category, cols, priceUsd, clr, unavailable]) => {
  const cat = categories.find((c) => c.id === category)
  if (!cat) throw new Error(`Unknown category: ${category}`)
  return productSchema.parse({
    slug, name: { ar, en }, description: cat.blurb, category, collections: cols,
    priceUsd, colors: clr, sizes: S, unavailable, isDemo: true,
  })
})
export const products: Product[] = devData(demoProducts, devMode())
colors.forEach((c) => colorSchema.parse(c))
products.forEach((p) => p.colors.forEach((id) => { if (!colors.some((c) => c.id === id)) throw new Error(`Unknown color ${id} in ${p.slug}`) }))

export const colorById = (id: string) => colors.find((c) => c.id === id)!
export const categoryById = (id: string) => categories.find((c) => c.id === id)
export const isAvailable = (p: Product, size: string, colorId: string) => !p.unavailable.includes(`${size}|${colorId}`)
export const isFullySoldOut = (p: Product) => p.sizes.every((s) => p.colors.every((c) => !isAvailable(p, s, c)))
