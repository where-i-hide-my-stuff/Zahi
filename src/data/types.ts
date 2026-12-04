import { z } from 'zod'

export const localized = z.object({ ar: z.string().min(1), en: z.string().min(1) })
export type Localized = z.infer<typeof localized>
export type Lang = 'ar' | 'en'

export const colorSchema = z.object({ id: z.string(), name: localized, hex: z.string().regex(/^#[0-9a-fA-F]{6}$/) })
export const productSchema = z.object({
  slug: z.string().regex(/^[a-z0-9-]+$/),
  name: localized,
  description: localized,
  category: z.string(),
  collections: z.array(z.string()).min(1),
  priceUsd: z.number().positive(),
  colors: z.array(z.string()).min(1),
  sizes: z.array(z.string()).min(1),
  /** pairs "size|colorId" that are NOT available */
  unavailable: z.array(z.string()),
  isDemo: z.literal(true),
})
export type Color = z.infer<typeof colorSchema>
export type Product = z.infer<typeof productSchema>
export type Category = { id: string; name: Localized; art: ArtType; blurb: Localized }
export type Collection = { id: string; name: Localized; blurb: Localized }
export type ArtType = 'tee' | 'shirt' | 'hoodie' | 'dress' | 'pants' | 'jacket'
