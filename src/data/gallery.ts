export type GalleryCategory =
  | 'All'
  | 'Frontal Installation'
  | 'Braids'
  | 'Pixie Cuts'
  | 'Bridal'
  | 'Transformations';

export interface GalleryItem {
  id: string;
  title: string;
  category: Exclude<GalleryCategory, 'All'>;
  serviceId: string;
  image: string;
  alt: string;
  aspect: 'portrait' | 'tall' | 'editorial';
  caption: string;
  isBrandArchive: boolean;
}

export const galleryCategories: GalleryCategory[] = [
  'All',
  'Frontal Installation',
  'Braids',
  'Pixie Cuts',
  'Bridal',
  'Transformations',
];

export const galleryItems: GalleryItem[] = [
  {
    id: 'gal-hollywood-robe',
    title: 'Glossy Hollywood Waves',
    category: 'Frontal Installation',
    serviceId: 'frontal-installation',
    image: '/images/portfolio/hollywood-waves-robe.jpg',
    alt: 'Side-swept glossy Hollywood waves frontal installation by Styled by Oseh',
    aspect: 'tall',
    caption: 'Seamless HD lace melt styled into luminous side-swept Hollywood waves.',
    isBrandArchive: true,
  },
  {
    id: 'gal-bridal-gele',
    title: 'Traditional Bridal Elegance',
    category: 'Bridal',
    serviceId: 'bridal-hairstyling',
    image: '/images/portfolio/bridal-gele.jpg',
    alt: 'Nigerian bridal hairstyling and headwrap elegance by Styled by Oseh',
    aspect: 'portrait',
    caption: 'Clean bridal hairline preparation styled beneath a structured black gele.',
    isBrandArchive: true,
  },
  {
    id: 'gal-ponytail-gold',
    title: 'Sculpted High Ponytail',
    category: 'Frontal Installation',
    serviceId: 'frontal-installation',
    image: '/images/portfolio/sleek-ponytail-gold.jpg',
    alt: 'Sleek high ponytail frontal installation with swooped baby hairs',
    aspect: 'editorial',
    caption: 'Glass-smooth frontal high ponytail with delicate feathered edges.',
    isBrandArchive: true,
  },
  {
    id: 'gal-boho-braids',
    title: 'Sunlit Boho Knotless',
    category: 'Braids',
    serviceId: 'boho-braids',
    image: '/images/editorial/service-boho-braids.jpg',
    alt: 'Waist-length boho braids with soft goddess curls',
    aspect: 'tall',
    caption: 'Featherlight knotless braids layered with soft cascading curls.',
    isBrandArchive: false,
  },
  {
    id: 'gal-copper-bun',
    title: 'Copper Sculpted Updo',
    category: 'Transformations',
    serviceId: 'photoshoot-hairstyling',
    image: '/images/portfolio/copper-sculpted-bun.jpg',
    alt: 'Copper ginger sleek sculpted updo transformation by Styled by Oseh',
    aspect: 'portrait',
    caption: 'Vibrant copper colour transformation finished in an architectural swoop bun.',
    isBrandArchive: true,
  },
  {
    id: 'gal-pixie-cut',
    title: 'Tailored Silk Pixie',
    category: 'Pixie Cuts',
    serviceId: 'pixie-cut',
    image: '/images/editorial/service-pixie-cut.jpg',
    alt: 'Tailored glossy black pixie cut with side-swept bangs',
    aspect: 'portrait',
    caption: 'Precision-cut short silhouette with soft feathered movement.',
    isBrandArchive: false,
  },
  {
    id: 'gal-hollywood-side',
    title: 'Velvet Side-Part Waves',
    category: 'Frontal Installation',
    serviceId: 'frontal-installation',
    image: '/images/portfolio/hollywood-waves-side.jpg',
    alt: 'Voluminous side-parted waves frontal installation by Styled by Oseh',
    aspect: 'editorial',
    caption: 'Deep side-parted lace installation with plush retro wave volume.',
    isBrandArchive: true,
  },
  {
    id: 'gal-staircase-glam',
    title: 'Evening Gala Waves',
    category: 'Bridal',
    serviceId: 'bridal-hairstyling',
    image: '/images/portfolio/staircase-glam-waves.jpg',
    alt: 'Evening reception glam waves on staircase by Styled by Oseh',
    aspect: 'tall',
    caption: 'Reception and gala styling designed to move effortlessly all evening.',
    isBrandArchive: true,
  },
  {
    id: 'gal-stitch-braids',
    title: 'Precision Stitch Braids',
    category: 'Braids',
    serviceId: 'stitch-braids',
    image: '/images/editorial/service-stitch-braids.jpg',
    alt: 'Geometric stitch braids with sleek edges',
    aspect: 'portrait',
    caption: 'Razor-clean stitch parting crafted for symmetry and longevity.',
    isBrandArchive: false,
  },
  {
    id: 'gal-middle-sleek',
    title: 'Centre-Part Silk Melt',
    category: 'Transformations',
    serviceId: 'lace-wig-installation',
    image: '/images/portfolio/middle-part-sleek.jpg',
    alt: 'Centre-parted sleek frontal installation by Styled by Oseh',
    aspect: 'portrait',
    caption: 'Ultra-flat centre parting with undetectable lace blending.',
    isBrandArchive: true,
  },
  {
    id: 'gal-editorial-red',
    title: 'Editorial Campaign Look',
    category: 'Transformations',
    serviceId: 'photoshoot-hairstyling',
    image: '/images/portfolio/editorial-red-gown.jpg',
    alt: 'Full-length editorial birthday photoshoot styling by Styled by Oseh',
    aspect: 'tall',
    caption: 'Full-glam photoshoot updo styled for luxury editorial portraits.',
    isBrandArchive: true,
  },
  {
    id: 'gal-mirror-updo',
    title: 'Sculpted Mirror Updo',
    category: 'Bridal',
    serviceId: 'bridal-hairstyling',
    image: '/images/portfolio/sculpted-updo-mirror.jpg',
    alt: 'Sleek sculpted updo framed in mirror by Styled by Oseh',
    aspect: 'portrait',
    caption: 'Refined bridal and event updo with symmetrical sculpted hairline.',
    isBrandArchive: true,
  },
];
