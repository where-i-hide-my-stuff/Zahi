// English UI text. DEMO CONTENT. The Arabic file must have the same keys (checked by TypeScript).
export const en = {
  skip: 'Skip to content',
  demoBanner: 'DEMO CONTENT: this is a demo catalog, not a real shop.',
  nav: { home: 'Home', shop: 'Shop', collections: 'Collections', sizeGuide: 'Size guide', menu: 'Menu', search: 'Search', openStyle: 'Style', language: 'العربية', languageLabel: 'Switch to Arabic' },
  footer: { delivery: 'Delivery and returns', about: 'About', contact: 'Contact', privacy: 'Privacy', accessibility: 'Accessibility', limits: 'What this site does not do', note: 'Demo site. Nothing here can be bought online; orders are requests sent in WhatsApp.' },
  style: {
    title: 'Style', theme: 'Color style', textSize: 'Text size', smaller: 'Smaller text', normal: 'Normal text', larger: 'Larger text', motion: 'Animation', close: 'Close',
    themes: { coral: 'Coral Sun', violet: 'Violet Pop', plum: 'Plum Mint', soft: 'Soft', contrast: 'High contrast', night: 'Night' },
    motions: { off: 'Off', subtle: 'Subtle', balanced: 'Balanced', expressive: 'Expressive' },
    motionNote: 'Animation is also turned off automatically if your device asks for reduced motion.',
  },
  home: { heroKicker: 'Demo collection', heroCta: 'Shop now', collectionsTitle: 'Collections', newTitle: 'Fresh picks', viewAll: 'View all', howTitle: 'How ordering works', how: ['Pick a piece', 'Choose size and color', 'Send the ready message in WhatsApp'] },
  shop: {
    title: 'Shop', searchLabel: 'Search products', searchPlaceholder: 'Search by name or category', filters: 'Filters', category: 'Category', collection: 'Collection', size: 'Size', color: 'Color', price: 'Price',
    all: 'All', sort: 'Sort', sorts: { newest: 'Newest', low: 'Price: low to high', high: 'Price: high to low', name: 'Name' },
    clear: 'Clear all filters', results: (n: number) => (n === 1 ? '1 product' : `${n} products`), emptyTitle: 'No products match', emptyBody: 'Try fewer filters or a different word.', showFilters: 'Show filters', hideFilters: 'Hide filters',
    priceUnder: (n: number) => `Up to $${n}`,
  },
  card: { unavailable: 'Unavailable', colorsCount: (n: number) => `${n} colors`, from: 'Price' },
  product: {
    back: 'Back to shop', size: 'Size', color: 'Color', quantity: 'Quantity', more: 'Increase quantity', less: 'Decrease quantity', chosen: 'Your choice', none: 'not chosen yet',
    sizeGuideLink: 'Not sure about your size? See the size guide', prepare: 'Prepare WhatsApp message', needSize: 'Please choose a size.', needColor: 'Please choose a color.', needBoth: 'Please choose a size and a color.',
    unavailableLabel: 'unavailable', notFoundTitle: 'Product not found', notFoundBody: 'This product does not exist or was removed.', details: 'Details', total: 'Total',
  },
  order: {
    ready: 'Your message is ready. Press send in WhatsApp to place your request.', preview: 'Message preview', open: 'Open WhatsApp', copy: 'Copy message', copied: 'Message copied.', copyFail: 'Could not copy. Select the text and copy it by hand.',
    notConfigured: 'Ordering is turned off in this demo because no WhatsApp number is set. The site owner can add one in the .env file.',
    fallback: 'If WhatsApp does not open, copy the message and send it to the number below.', number: 'WhatsApp number', demoNote: 'Demo: opening WhatsApp only prepares a message. Nothing is ordered until you press send there.',
  },
  collections: { title: 'Collections', intro: 'Browse by mood.', see: 'See pieces' },
  notFound: { title: 'Page not found', body: 'The page you wanted is not here.', home: 'Back to home' },
  pages: {
    sizeGuide: { title: 'Size guide', intro: 'DEMO CONTENT: placeholder measurements in centimeters. Replace with the real brand chart.', cols: ['Size', 'Chest', 'Waist', 'Hips'], note: 'Between two sizes? Choose the larger one for a relaxed fit.' },
    delivery: { title: 'Delivery and returns', body: ['DEMO CONTENT: this page is a placeholder.', 'Delivery areas, times and fees: to be written by the brand.', 'Returns and exchanges: to be written by the brand.'] },
    about: { title: 'About', body: ['Zahi is a demo clothing brand used to show a bilingual catalog with WhatsApp ordering.', 'Everything here is DEMO CONTENT and can be replaced by a real brand.'] },
    contact: { title: 'Contact', body: ['DEMO CONTENT: contact details go here.', 'Orders are requests prepared for WhatsApp from each product page.'] },
    privacy: { title: 'Privacy', body: ['This site has no accounts and no payments.', 'It does not send your choices anywhere. Your style choices (language, color style, text size) are saved only on your device, and only if your browser allows it.', 'When you press "Open WhatsApp", WhatsApp opens with a message prepared from your choices. WhatsApp handles it under its own terms.', 'Fonts are served from this site, not from a third party.'] },
    accessibility: { title: 'Accessibility statement', body: ['We aim to meet WCAG 2.2 level AA.', 'You can use the whole site with a keyboard, change the color style, enlarge the text and turn animation off.', 'This is a demo; testing is described in the project documents. Tell us if something does not work.'] },
    limits: { title: 'What this site does not do', body: ['It does not take payments, hold stock, create accounts, apply coupons or track parcels.', 'Each of those needs a backend, a database, a payment provider, security work and a privacy review before it could be real.', 'Opening WhatsApp is not a placed order. The seller replies in the chat.'] },
  },
}
export type Dict = typeof en
