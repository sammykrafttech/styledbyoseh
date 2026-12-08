export interface ServiceItem {
  id: string;
  name: string;
  category: 'Lace & Wigs' | 'Braids' | 'Cuts' | 'Editorial & Bridal' | 'Education';
  shortDescription: string;
  durationPlaceholder: string;
  /** Set a numeric amount (e.g. 65000) only when studio pricing is confirmed. */
  confirmedPrice: number | null;
  pricePlaceholder: string;
  image: string;
  imageAlt: string;
  featuredNote?: string;
}

export const servicesData: ServiceItem[] = [
  {
    id: 'frontal-installation',
    name: 'Frontal Installation',
    category: 'Lace & Wigs',
    shortDescription:
      'Seamless HD lace melting, custom hairline plucking, and tailored styling — from sleek ponytails to voluminous Hollywood waves.',
    durationPlaceholder: 'Est. 2.5 – 3.5 hrs (Editable)',
    confirmedPrice: null,
    pricePlaceholder: 'Rate provided upon inquiry',
    image: '/images/portfolio/hollywood-waves-side.jpg',
    imageAlt: 'Styled by Oseh seamless side-parted frontal installation with glossy waves',
    featuredNote: 'Signature Specialty',
  },
  {
    id: 'lace-wig-installation',
    name: 'Lace Wig Installation',
    category: 'Lace & Wigs',
    shortDescription:
      'Precision unit placement, flat foundation braiding, invisible lace melt, and refined finishing tailored to your face structure.',
    durationPlaceholder: 'Est. 2 – 3 hrs (Editable)',
    confirmedPrice: null,
    pricePlaceholder: 'Rate provided upon inquiry',
    image: '/images/portfolio/middle-part-sleek.jpg',
    imageAlt: 'Sleek middle-parted lace wig installation by Styled by Oseh',
  },
  {
    id: 'pixie-cut',
    name: 'Pixie Cut',
    category: 'Cuts',
    shortDescription:
      'Tailored short-cut sculpting and glossy feather-layered styling designed for effortless sophistication and movement.',
    durationPlaceholder: 'Est. 2 – 2.5 hrs (Editable)',
    confirmedPrice: null,
    pricePlaceholder: 'Rate provided upon inquiry',
    image: '/images/editorial/service-pixie-cut.jpg',
    imageAlt: 'Sculpted jet-black pixie cut styling editorial portrait',
  },
  {
    id: 'boho-braids',
    name: 'Boho Braids',
    category: 'Braids',
    shortDescription:
      'Lightweight, tension-free knotless braids woven with soft human-hair curls for an airy, sun-drenched luxury finish.',
    durationPlaceholder: 'Est. 4 – 6 hrs (Editable)',
    confirmedPrice: null,
    pricePlaceholder: 'Rate varies by length & fullness',
    image: '/images/editorial/service-boho-braids.jpg',
    imageAlt: 'Waist-length boho braids with soft curly tendrils',
  },
  {
    id: 'stitch-braids',
    name: 'Stitch Braids',
    category: 'Braids',
    shortDescription:
      'Clean, symmetrical parting with crisp stitch definition and sleek edges crafted for lasting comfort and polish.',
    durationPlaceholder: 'Est. 2.5 – 4 hrs (Editable)',
    confirmedPrice: null,
    pricePlaceholder: 'Rate varies by pattern & length',
    image: '/images/editorial/service-stitch-braids.jpg',
    imageAlt: 'Geometric stitch braids with crisp sleek parting',
  },
  {
    id: 'bridal-hairstyling',
    name: 'Bridal Hairstyling',
    category: 'Editorial & Bridal',
    shortDescription:
      'Bespoke traditional and white-wedding hair artistry with full day-of composure, veil or gele prep, and travel availability.',
    durationPlaceholder: 'Custom bridal schedule (Editable)',
    confirmedPrice: null,
    pricePlaceholder: 'Bespoke bridal quote on WhatsApp',
    image: '/images/portfolio/bridal-gele.jpg',
    imageAlt: 'Bridal beauty styling with black gele headwrap by Styled by Oseh',
    featuredNote: 'Lekki & Dubai Travel',
  },
  {
    id: 'photoshoot-hairstyling',
    name: 'Photoshoot Hairstyling',
    category: 'Editorial & Bridal',
    shortDescription:
      'Camera-ready editorial installations, sculptural updos, and on-set touch-ups for campaigns, birthdays, and lookbooks.',
    durationPlaceholder: 'Half-day / Session (Editable)',
    confirmedPrice: null,
    pricePlaceholder: 'Session rate on inquiry',
    image: '/images/portfolio/editorial-red-gown.jpg',
    imageAlt: 'Editorial photoshoot hairstyling in a luxury interior by Styled by Oseh',
  },
  {
    id: 'one-on-one-training',
    name: 'One-on-One Training',
    category: 'Education',
    shortDescription:
      'Private, hands-on mentorship covering lace customization, melting mastery, braided foundations, and luxury client finishing.',
    durationPlaceholder: 'Custom private curriculum (Editable)',
    confirmedPrice: null,
    pricePlaceholder: 'Tuition details on inquiry',
    image: '/images/editorial/service-training.jpg',
    imageAlt: 'Private one-on-one hairstyling training studio setup',
    featuredNote: 'Private Mentorship',
  },
];
