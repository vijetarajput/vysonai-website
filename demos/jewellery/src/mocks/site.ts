/* All images are pre-compressed WebP at display resolution. */
export const manifesto = {
  label: 'Who we are',
  lineDark: 'Born from molten gold and a refusal to whisper,',
  lineGrey: 'AURÉLE makes jewelry that is meant to be noticed, kept and passed on.',
  body: 'We started with four pieces and one rule: every form must hold its own in a room. Hand-shaped in Paris from recycled 18k gold, each piece is finished by the same three artisans.',
  body2: 'Not quiet luxury. Not loud trend. Something that lasts.',
  founder: 'Inès Morel',
  founderRole: 'Founder of AURÉLE',
  object: '/demos/jewellery/media/e2.webp',
  portrait: '/demos/jewellery/media/e3.webp',
};

export const featured = {
  title: ['Not made to fit in', 'but to stand out'],
  meta: ['48.8566° N', 'LOT 2026-0412', 'REF. ARC-CUFF'],
  text: 'We make pieces for people who never planned to blend in. A single sheet of gold, tapered by hand into one continuous gesture. That is the whole collection, in every piece.',
  hero: '/demos/jewellery/media/e4.webp',
  detail: '/demos/jewellery/media/e5.webp',
};

export interface CategoryItem {
  name: string;
  product: number;
  note: string;
  image: string;
}

export const categories: CategoryItem[] = [
  { name: 'Necklaces', product: 0, note: 'Worn alone or layered, pendants built to sit right at the collarbone.', image: '/demos/jewellery/media/f1.webp' },
  { name: 'Earrings', product: 1, note: 'Folded, weightless forms that move with every turn of the head.', image: '/demos/jewellery/media/f2.webp' },
  { name: 'Rings', product: 2, note: 'Domed, generous bands. Stacked or worn alone, they hold the whole hand.', image: '/demos/jewellery/media/f3.webp' },
  { name: 'Bracelets', product: 3, note: 'Stacked, layered or worn solo. Our cuffs are built to hold weight, both on the wrist and in the room.', image: '/demos/jewellery/media/f4.webp' },
];

/** Macro detail tiles, one per category in the same order. */
export const categoryDetails: string[] = [
  '/demos/jewellery/media/g1.webp',
  '/demos/jewellery/media/g2.webp',
  '/demos/jewellery/media/g3.webp',
  '/demos/jewellery/media/g4.webp',
];

export const categoryDetail = '/demos/jewellery/media/g3.webp';

/** White-background still lifes for the product grid, one per product in products.ts order. */
export const productStills: string[] = [
  '/demos/jewellery/media/h1.webp',
  '/demos/jewellery/media/h2.webp',
  '/demos/jewellery/media/h3.webp',
  '/demos/jewellery/media/h4.webp',
];

export const gridEditorial = '/demos/jewellery/media/f5.webp';

export const holidayGarland = '/demos/jewellery/media/garland.webp';

export const newsletterObject = '/demos/jewellery/media/g5.webp';

export const footerObject = '/demos/jewellery/media/h5.webp';

export const footerLinks = [
  { title: 'Shop', links: ['All jewelry', 'Necklaces', 'Earrings', 'Rings', 'Bracelets'] },
  { title: 'Help', links: ['Shipping & returns', 'Track order', 'Size guide', 'FAQ'] },
  { title: 'Brand', links: ['Our story', 'Atelier', 'Recycled gold', 'Careers'] },
];