import { useMemo, useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { Expand } from 'lucide-react';
import { siteConfig } from '../../config/siteConfig';
import {
  galleryCategories,
  galleryItems,
  type GalleryCategory,
} from '../../data/gallery';
import { Lightbox } from '../ui/Lightbox';
import { InstagramIcon } from '../ui/SocialIcons';

interface GallerySectionProps {
  onBookStyle: (serviceId: string) => void;
}

function getAspectClass(aspect: 'portrait' | 'tall' | 'editorial'): string {
  switch (aspect) {
    case 'tall':
      return 'aspect-[3/4] sm:aspect-[2/3]';
    case 'editorial':
      return 'aspect-[3/4] sm:aspect-[4/5]';
    default:
      return 'aspect-[3/4]';
  }
}

export function GallerySection({ onBookStyle }: GallerySectionProps) {
  const [selectedCategory, setSelectedCategory] = useState<GalleryCategory>('All');
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const shouldReduceMotion = useReducedMotion();

  const filteredItems = useMemo(() => {
    if (selectedCategory === 'All') return galleryItems;
    return galleryItems.filter((item) => item.category === selectedCategory);
  }, [selectedCategory]);

  return (
    <section
      id="gallery"
      className="border-t border-[#D9C2AE]/40 bg-white py-20 sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        {/* Header */}
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div>
            <p className="text-[11px] font-medium uppercase tracking-[0.24em] text-[#B69A70]">
              Editorial Lookbook
            </p>
            <h2 className="mt-3 font-serif text-4xl leading-[1.08] font-normal text-[#30231F] sm:text-5xl">
              The Portfolio
            </h2>
          </div>

          <a
            href={siteConfig.contact.instagramUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex w-fit items-center gap-2 rounded-full border border-[#D9C2AE] bg-[#FAF8F5] px-4 py-2 text-xs font-medium text-[#30231F] transition-colors hover:border-[#30231F] hover:bg-[#E9DED0]"
          >
            <InstagramIcon className="h-3.5 w-3.5 text-[#B69A70]" />
            <span>View Full Feed {siteConfig.brand.handle}</span>
          </a>
        </div>

        {/* Category Filter Pills */}
        <div
          className="mt-8 flex flex-wrap gap-2 border-b border-[#E9DED0] pb-6"
          role="tablist"
          aria-label="Filter hairstyle portfolio"
        >
          {galleryCategories.map((category) => {
            const active = selectedCategory === category;
            return (
              <button
                key={category}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => {
                  setSelectedCategory(category);
                  setLightboxIndex(null);
                }}
                className={`cursor-pointer rounded-full px-4 py-2 text-xs font-medium tracking-[0.1em] transition-all duration-200 ${
                  active
                    ? 'bg-[#30231F] text-[#FAF8F5]'
                    : 'border border-[#D9C2AE]/70 bg-[#FAF8F5] text-[#30231F]/75 hover:border-[#B69A70] hover:text-[#30231F]'
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>

        {/* Editorial Masonry / Mixed Portrait Grid */}
        <div className="mt-10 columns-1 gap-5 space-y-5 sm:columns-2 lg:columns-3">
          {filteredItems.map((item, idx) => (
            <motion.button
              key={item.id}
              type="button"
              onClick={() => setLightboxIndex(idx)}
              initial={shouldReduceMotion ? false : { opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ duration: 0.5, delay: shouldReduceMotion ? 0 : (idx % 3) * 0.06 }}
              className="group relative block w-full cursor-pointer break-inside-avoid overflow-hidden rounded-2xl bg-[#E9DED0]/45 text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-[#B69A70]"
              aria-label={`Open ${item.title} preview`}
            >
              <div className={`overflow-hidden ${getAspectClass(item.aspect)}`}>
                <img
                  src={item.image}
                  alt={item.alt}
                  loading="lazy"
                  className="h-full w-full object-cover object-top transition-transform duration-700 ease-out group-hover:scale-105"
                />
              </div>

              {/* Hover / Touch Overlay */}
              <div className="absolute inset-0 flex flex-col justify-between bg-gradient-to-t from-[#30231F]/80 via-[#30231F]/15 to-transparent p-5 opacity-100 transition-opacity duration-300 sm:opacity-0 sm:group-hover:opacity-100">
                <div className="flex justify-end">
                  <span className="flex h-9 w-9 items-center justify-center rounded-full bg-[#FAF8F5]/90 text-[#30231F] shadow-sm">
                    <Expand className="h-4 w-4" />
                  </span>
                </div>

                <div>
                  <span className="text-[10px] font-medium uppercase tracking-[0.2em] text-[#E9DED0]">
                    {item.category}
                  </span>
                  <h3 className="mt-1 font-serif text-2xl text-white">{item.title}</h3>
                </div>
              </div>
            </motion.button>
          ))}
        </div>
      </div>

      {/* Lightbox Modal */}
      <Lightbox
        items={filteredItems}
        activeIndex={lightboxIndex}
        onClose={() => setLightboxIndex(null)}
        onNavigate={(nextIdx) => setLightboxIndex(nextIdx)}
        onBookStyle={onBookStyle}
      />
    </section>
  );
}
