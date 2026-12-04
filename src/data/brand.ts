// Editable brand and contact settings. DEMO CONTENT: replace for a real brand.
export const brand = {
  name: { ar: 'زاهي', en: 'Zahi' },
  tagline: { ar: 'اختر مقاسك ولونك بلمسة', en: 'Pick your size and color with a touch' },
  currency: 'USD' as const,
  // The WhatsApp number is NOT stored here. Put it in .env as VITE_WHATSAPP_NUMBER
  // (international format, digits only, e.g. 961XXXXXXXX). Blank = order button disabled.
  maxQuantity: 10,
  demoLabel: { ar: 'محتوى تجريبي', en: 'DEMO CONTENT' },
}
