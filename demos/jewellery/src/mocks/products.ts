export interface Product {
  id: string;
  index: string;
  name: string;
  type: string;
  description: string;
  material: string;
  originalPrice: number;
  promoPrice: number;
  discount: number;
  image: string;
  cutoutImage: string;
  wearImage: string;
}

/* All images are pre-compressed WebP at display resolution. */
export const products: Product[] = [
  {
    id: 'lumiere-pendant',
    index: '01',
    name: 'Lumière Pendant',
    type: 'Pendant Necklace',
    description: 'A single drop of molten light suspended on a fine curb chain. Hand-polished to catch candlelight at the collarbone, it is the quiet gift that is never taken off.',
    material: '18k recycled yellow gold · 45 cm adjustable chain',
    originalPrice: 1850,
    promoPrice: 1480,
    discount: 20,
    image: '/demos/jewellery/media/c4.webp',
    cutoutImage: '/demos/jewellery/media/cut-pendant.webp',
    wearImage: '/demos/jewellery/media/d3.webp',
  },
  {
    id: 'orbe-earrings',
    index: '02',
    name: 'Orbe Sculptural Earrings',
    type: 'Sculptural Earrings',
    description: 'Two softly folded gold forms that move like draped silk. Weightless on the ear, architectural in silhouette — designed for long December evenings.',
    material: '18k recycled yellow gold · hollow-formed, 3.4 g each',
    originalPrice: 2400,
    promoPrice: 1920,
    discount: 20,
    image: '/demos/jewellery/media/c5.webp',
    cutoutImage: '/demos/jewellery/media/cut-earring.webp',
    wearImage: '/demos/jewellery/media/d4.webp',
  },
  {
    id: 'solenne-ring',
    index: '03',
    name: 'Solenne Statement Ring',
    type: 'Statement Ring',
    description: 'A domed signet reimagined — a generous band of brushed and mirror gold that sits proudly on the hand. A modern heirloom in the making.',
    material: '18k recycled yellow gold · sizes 48 to 58',
    originalPrice: 1650,
    promoPrice: 1240,
    discount: 25,
    image: '/demos/jewellery/media/d1.webp',
    cutoutImage: '/demos/jewellery/media/cut-ring.webp',
    wearImage: '/demos/jewellery/media/wear3.webp',
  },
  {
    id: 'arc-cuff',
    index: '04',
    name: 'Arc Cuff Bracelet',
    type: 'Cuff Bracelet',
    description: 'One continuous sweep of gold, tapered by hand from a single sheet. Open at the wrist, bold in profile — the centerpiece of the season.',
    material: '18k recycled yellow gold · open cuff, one size',
    originalPrice: 3200,
    promoPrice: 2560,
    discount: 20,
    image: '/demos/jewellery/media/d2.webp',
    cutoutImage: '/demos/jewellery/media/cut-cuff.webp',
    wearImage: '/demos/jewellery/media/e1.webp',
  },
];

export interface GalleryImage {
  src: string;
  alt: string;
  ratio: number;
  /** Index of the product this photograph belongs to (0–3). Order cycles 0,1,2,3 so any four consecutive frames contain all four products. */
  product: number;
}

export const galleryImages: GalleryImage[] = [
  { product: 0, ratio: 0.78, alt: 'Lumière pendant on burgundy velvet', src: '/demos/jewellery/media/c4.webp' },
  { product: 1, ratio: 0.78, alt: 'Model wearing Orbe sculptural earrings', src: '/demos/jewellery/media/d4.webp' },
  { product: 2, ratio: 0.78, alt: 'Solenne statement ring on burgundy velvet', src: '/demos/jewellery/media/d1.webp' },
  { product: 3, ratio: 0.78, alt: 'Arc cuff worn on the wrist', src: '/demos/jewellery/media/e1.webp' },
  { product: 0, ratio: 0.78, alt: 'Lumière pendant worn at the collarbone', src: '/demos/jewellery/media/d3.webp' },
  { product: 1, ratio: 0.78, alt: 'Orbe sculptural earrings on burgundy velvet', src: '/demos/jewellery/media/c5.webp' },
  { product: 2, ratio: 0.78, alt: 'Solenne ring worn on the hand', src: '/demos/jewellery/media/wear3.webp' },
  { product: 3, ratio: 0.78, alt: 'Arc cuff bracelet on burgundy velvet', src: '/demos/jewellery/media/d2.webp' },
];

export const gallery = galleryImages;

/** Wide 2.2:1 campaign set for the curved hero gallery. Same 0,1,2,3 product cycle, alternating macro and worn shots. */
export const galleryWide: GalleryImage[] = [
  { product: 0, ratio: 2.2, alt: 'Lumière gold pendant macro on warm ivory silk', src: '/demos/jewellery/media/b1.webp' },
  { product: 1, ratio: 2.2, alt: 'Model wearing Orbe sculptural gold earrings', src: '/demos/jewellery/media/b2.webp' },
  { product: 2, ratio: 2.2, alt: 'Solenne domed gold ring macro on champagne linen', src: '/demos/jewellery/media/b3.webp' },
  { product: 3, ratio: 2.2, alt: 'Arc gold cuff worn on the wrist with red silk', src: '/demos/jewellery/media/b4.webp' },
  { product: 0, ratio: 2.2, alt: 'Lumière pendant worn at the collarbone', src: '/demos/jewellery/media/b5.webp' },
  { product: 1, ratio: 2.2, alt: 'Orbe sculptural earrings macro on berry velvet', src: '/demos/jewellery/media/c1.webp' },
  { product: 2, ratio: 2.2, alt: 'Solenne ring worn on the hand holding a ribbon', src: '/demos/jewellery/media/c2.webp' },
  { product: 3, ratio: 2.2, alt: 'Arc cuff bracelet macro on cream paper', src: '/demos/jewellery/media/c3.webp' },
];