
// Cinematic hero film (existing asset, kept so the scroll-scrub motion is preserved)
export const heroVideo = '/demos/interior/media/hero-scrub.mp4';

export const heroPoster = '/demos/interior/media/photo-01.jpg';

export const heroImage = '/demos/interior/media/photo-02.jpg';

export type GalleryItem = { type: 'video' | 'image'; src: string; alt: string };

export const gallery: GalleryItem[] = [
  { type: 'video', src: heroVideo, alt: 'ATELIER NOIR residential interior walkthrough' },
  { type: 'image', src: heroImage, alt: 'Sunlit living room with Kota stone floor and teak joinery' },
  {
    type: 'image',
    src: '/demos/interior/media/photo-03.jpg',
    alt: 'Travertine fireplace wall with brass trim',
  },
  {
    type: 'image',
    src: '/demos/interior/media/photo-04.jpg',
    alt: 'Teak and marble kitchen with open shelving',
  },
  {
    type: 'image',
    src: '/demos/interior/media/photo-05.jpg',
    alt: 'Primary bedroom with limewash walls and linen bedding',
  },
  {
    type: 'image',
    src: '/demos/interior/media/photo-06.jpg',
    alt: 'Stone bathroom with brass fittings and arched niche',
  },
];

export const chapters = [
  {
    dot: 'Residential',
    stamp: 'Residential Interiors',
    title: ['Quiet', 'Luxury'],
    sub: 'An interior architecture studio in Ahmedabad, shaping homes around light, material and the daily rituals of the people who live in them.',
    image: heroImage,
  },
  {
    dot: 'The Art of Living',
    stamp: 'The Art of Living',
    title: ['The Art', 'of Living'],
    sub: 'From carved old-city woodwork to the clean lines of a new build, we design rooms that feel inevitable rather than decorated.',
    image: '/demos/interior/media/photo-07.jpg',
  },
  {
    dot: 'The Craft of Detail',
    stamp: 'The Craft of Detail',
    title: ['Made', 'Slowly'],
    sub: 'Lime plaster, teak, Kota stone and hand-poured brass. Every detail is drawn, mocked up and finished on site by people we know by name.',
    image: '/demos/interior/media/photo-08.jpg',
  },
];

export type Project = {
  slug: string;
  name: string;
  city: string;
  year: string;
  area: string;
  scope: string;
  summary: string;
  brief: string[];
  materials: string[];
  images: string[];
  blocks: { h: string; p: string }[];
};

export const projects: Project[] = [
  {
    slug: 'bodakdev-residence',
    name: 'Bodakdev Residence',
    city: 'Ahmedabad',
    year: '2024',
    area: '4,200 sq ft',
    scope: 'Interior architecture, joinery, lighting',
    summary: 'A four-bedroom home organised around one long sightline from the front door to the garden.',
    brief: [
      'The apartment arrived as a series of small, disconnected rooms. We removed two partitions, held a single long axis from the entrance to the rear garden, and let everything else arrange itself around that line.',
      'Lime plaster, teak and honed Kota stone keep the palette restrained, so the harsh Gujarat daylight softens as it moves through the plan. Nothing in the room asks for attention; the afternoon does the work.',
    ],
    materials: ['Lime plaster', 'Teak joinery', 'Honed Kota stone', 'Hand-poured brass', 'Linen upholstery'],
    images: [
      '/demos/interior/media/photo-09.jpg',
      '/demos/interior/media/photo-10.jpg',
      '/demos/interior/media/photo-11.jpg',
    ],
    blocks: [
      { h: 'A Home for Gathering', p: 'The plan opens from entry to garden in one long sightline, so a family of three generations can host without ever feeling crowded.' },
      { h: 'Material Calm', p: 'Lime plaster, teak and honed Kota stone keep the palette restrained, letting the harsh Gujarat daylight soften as it moves through the rooms.' },
    ],
  },
  {
    slug: 'sabarmati-river-house',
    name: 'Sabarmati River House',
    city: 'Ahmedabad',
    year: '2023',
    area: '2,150 sq ft',
    scope: 'Interior architecture, kitchen, furniture',
    summary: 'A compact riverside apartment turned sideways, so every shared room faces the water.',
    brief: [
      'The building sits a hundred metres from the Sabarmati, but the original plan closed its best wall to the view. We turned the living and dining spaces ninety degrees and rebuilt the joinery around the new orientation.',
      'Low furniture, continuous oak floors and a single plaster colour stretch the apartment sideways, making a compact plan feel generous. The light off the water sets the mood from the first coffee to the last glass.',
    ],
    materials: ['Pale oak flooring', 'Lime plaster', 'Brushed brass', 'Rattan caning', 'Sheer linen curtains'],
    images: [
      '/demos/interior/media/photo-12.jpg',
      '/demos/interior/media/photo-13.jpg',
      '/demos/interior/media/photo-14.jpg',
    ],
    blocks: [
      { h: 'Facing the Water', p: 'Every shared room was reoriented toward the river, so the light off the water sets the mood from first coffee to last glass.' },
      { h: 'Long Horizontals', p: 'Low furniture, continuous oak floors and a single plaster colour stretch the apartment sideways, making a compact plan feel generous.' },
    ],
  },
  {
    slug: 'old-city-haveli',
    name: 'Old City Haveli',
    city: 'Ahmedabad',
    year: '2022',
    area: '3,600 sq ft',
    scope: 'Restoration, conservation joinery, interiors',
    summary: 'A pol house brought back to working order by the same hands that built it a century ago.',
    brief: [
      'The haveli had been partitioned into rental rooms for decades. Before any new work, we spent two months documenting what remained: carved brackets, a stone basin, three original doorways, and a courtyard that had been roofed over.',
      'Local karigars repaired the woodwork using the same joinery as the originals, then set it beside quiet new walls that let the old work speak. Cool by design, the house now needs very little else.',
    ],
    materials: ['Restored carved teak', 'Lime plaster', 'Aged brass', 'Block printed textiles', 'Kadappa stone'],
    images: [
      '/demos/interior/media/photo-15.jpg',
      '/demos/interior/media/photo-16.jpg',
      '/demos/interior/media/photo-17.jpg',
    ],
    blocks: [
      { h: 'Keeping the Craft', p: 'Original carved brackets and columns were repaired by local karigars, then set beside quiet new joinery that lets the old work speak.' },
      { h: 'Cool by Design', p: 'Shaded courtyards, thick lime walls and cross ventilation do the work of air conditioning, a lesson the building already knew.' },
    ],
  },
  {
    slug: 'adalaj-farmhouse',
    name: 'Adalaj Farmhouse',
    city: 'Gandhinagar',
    year: '2024',
    area: '5,800 sq ft',
    scope: 'Architecture, interiors, landscape',
    summary: 'A weekend house where the verandah, not the living room, does the living.',
    brief: [
      'The site is a flat field with two mature neem trees. We set the house back behind them and gave it a verandah deep enough to sit through a monsoon afternoon and wide enough for a long table at night.',
      'Local stone, reclaimed teak and lime were sourced within the district, so the house looks like it grew out of the field it stands in rather than being placed on it.',
    ],
    materials: ['Local sandstone', 'Reclaimed teak', 'Lime plaster', 'Terracotta flooring', 'Woven cane'],
    images: [
      '/demos/interior/media/photo-18.jpg',
      '/demos/interior/media/photo-19.jpg',
      '/demos/interior/media/photo-20.jpg',
    ],
    blocks: [
      { h: 'Indoors Out', p: 'The verandah is the real living room here, deep enough to sit through a monsoon afternoon and wide enough for a long table at night.' },
      { h: 'Of the Place', p: 'Local stone, reclaimed teak and lime were sourced within the district, so the house looks like it grew out of the field it stands in.' },
    ],
  },
  {
    slug: 'ambli-apartment',
    name: 'Ambli Apartment',
    city: 'Ahmedabad',
    year: '2023',
    area: '1,150 sq ft',
    scope: 'Interior architecture, custom storage, furniture',
    summary: 'Two rooms’ worth of storage drawn to the millimetre, so a small flat lives like a larger one.',
    brief: [
      'At eleven hundred square feet, there was no room for a bad decision. Every wardrobe, niche and ledge was drawn to the centimetre before a single sheet of ply was cut, and the joinery was built in one workshop to a single set of details.',
      'One mustard chair and one large artwork carry the colour. Everything else stays quiet enough to rest the eye, and the storage simply disappears into the walls.',
    ],
    materials: ['Teak veneer joinery', 'Wool rug', 'Brass wall lights', 'Linen headboard', 'Powder-coated steel'],
    images: [
      '/demos/interior/media/photo-21.jpg',
      '/demos/interior/media/photo-22.jpg',
      '/demos/interior/media/photo-23.jpg',
    ],
    blocks: [
      { h: 'Millimetre Work', p: 'Every wardrobe, niche and ledge was drawn to the centimetre so a 1,150 sq ft flat lives like a much larger one.' },
      { h: 'One Bold Note', p: 'A single mustard chair and one large artwork carry the colour, keeping everything else quiet enough to rest the eye.' },
    ],
  },
  {
    slug: 'narmada-retreat',
    name: 'Narmada Retreat',
    city: 'Vadodara',
    year: '2021',
    area: '2,900 sq ft',
    scope: 'Interiors, bath pavilion, furniture',
    summary: 'A riverside retreat that steps back, so the Narmada can do the talking.',
    brief: [
      'The brief was almost apologetic: somewhere to sit, somewhere to sleep, somewhere to bathe. We answered with three rooms and one long window, and resisted everything else.',
      'Raw silk, hand cut stone and oiled teak were chosen to weather the humidity and grow quieter with age. In the bath pavilion, louvred screens let the river appear and disappear as you move through.',
    ],
    materials: ['Hand cut stone', 'Raw silk', 'Oiled teak', 'Louvred screens', 'Lime wash'],
    images: [
      '/demos/interior/media/photo-24.jpg',
      '/demos/interior/media/photo-25.jpg',
      '/demos/interior/media/photo-26.jpg',
    ],
    blocks: [
      { h: 'Nothing Extra', p: 'Only what the view needs: a bench, a bed, a bath. The room steps back so the river can do the talking.' },
      { h: 'Slow Materials', p: 'Raw silk, hand cut stone and oiled teak were chosen to weather the humidity and grow quieter with age.' },
    ],
  },
];

export const cities = Array.from(new Set(projects.map((p) => p.city)));

export const findProject = (slug: string | undefined) => projects.find((p) => p.slug === slug);

export const nextProject = (slug: string) => {
  const i = projects.findIndex((p) => p.slug === slug);
  return projects[(i + 1) % projects.length];
};

export const prevProject = (slug: string) => {
  const i = projects.findIndex((p) => p.slug === slug);
  return projects[(i - 1 + projects.length) % projects.length];
};

/**
 * Selected press & recognition.
 * Intentionally unverified — every entry is a clearly marked placeholder until real
 * coverage is confirmed. Do not replace these with invented publications or awards.
 */
export type PressEntry = {
  outlet: string;
  kind: string;
  year: string;
  placeholder: boolean;
};

export const pressPlaceholders: PressEntry[] = [
  { outlet: 'Publication to be added', kind: 'Editorial feature', year: '—', placeholder: true },
  { outlet: 'Award to be added', kind: 'Design recognition', year: '—', placeholder: true },
];

export const teamImage = '/demos/interior/media/photo-27.jpg';

export const contact = {
  name: 'ATELIER NOIR',
  city: 'Ahmedabad',
  tagline: 'Interior architecture and design, rooted in Ahmedabad.',
  address: ['Address to be added', 'Ahmedabad, Gujarat, India'],
  phone: '+91 00000 00000',
  phoneHref: 'tel:+910000000000',
  email: 'viijetar@vysonai.com',
  instagram: 'https://www.instagram.com/',
};

export const stats = [
  { value: '22', label: 'Years of practice' },
  { value: '140+', label: 'Homes completed' },
  { value: '18', label: 'Karigars on call' },
  { value: '4', label: 'States built in' },
];