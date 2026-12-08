import { useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowLeft, ArrowRight, CalendarCheck, X } from 'lucide-react';
import type { GalleryItem } from '../../data/gallery';

interface LightboxProps {
  items: GalleryItem[];
  activeIndex: number | null;
  onClose: () => void;
  onNavigate: (newIndex: number) => void;
  onBookStyle: (serviceId: string) => void;
}

export function Lightbox({
  items,
  activeIndex,
  onClose,
  onNavigate,
  onBookStyle,
}: LightboxProps) {
  const activeItem = activeIndex !== null ? items[activeIndex] : null;

  useEffect(() => {
    if (activeIndex === null) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowRight') onNavigate((activeIndex + 1) % items.length);
      if (e.key === 'ArrowLeft') onNavigate((activeIndex - 1 + items.length) % items.length);
    };

    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [activeIndex, items.length, onClose, onNavigate]);

  return (
    <AnimatePresence>
      {activeItem && activeIndex !== null && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.22 }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#30231F]/88 p-4 backdrop-blur-sm sm:p-8"
          onClick={onClose}
          role="dialog"
          aria-modal="true"
          aria-label={activeItem.title}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 10 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 10 }}
            transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="relative grid w-full max-w-4xl overflow-hidden rounded-2xl border border-[#D9C2AE]/30 bg-[#FAF8F5] shadow-2xl md:grid-cols-12"
          >
            {/* Close Button */}
            <button
              type="button"
              onClick={onClose}
              aria-label="Close gallery preview"
              className="absolute top-3 right-3 z-20 flex h-10 w-10 cursor-pointer items-center justify-center rounded-full bg-[#FAF8F5]/90 text-[#30231F] shadow-sm transition-colors hover:bg-[#30231F] hover:text-[#FAF8F5]"
            >
              <X className="h-4 w-4" />
            </button>

            {/* Image Container */}
            <div className="relative flex max-h-[62vh] items-center justify-center bg-[#E9DED0]/45 md:col-span-7 md:max-h-[82vh]">
              <img
                src={activeItem.image}
                alt={activeItem.alt}
                className="h-full max-h-[62vh] w-full object-cover md:max-h-[82vh]"
              />

              {items.length > 1 && (
                <>
                  <button
                    type="button"
                    onClick={() => onNavigate((activeIndex - 1 + items.length) % items.length)}
                    aria-label="Previous look"
                    className="absolute top-1/2 left-3 flex h-10 w-10 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full bg-[#FAF8F5]/90 text-[#30231F] shadow-md transition-colors hover:bg-[#30231F] hover:text-[#FAF8F5]"
                  >
                    <ArrowLeft className="h-4 w-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() => onNavigate((activeIndex + 1) % items.length)}
                    aria-label="Next look"
                    className="absolute top-1/2 right-3 flex h-10 w-10 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full bg-[#FAF8F5]/90 text-[#30231F] shadow-md transition-colors hover:bg-[#30231F] hover:text-[#FAF8F5]"
                  >
                    <ArrowRight className="h-4 w-4" />
                  </button>
                </>
              )}
            </div>

            {/* Editorial Details */}
            <div className="flex flex-col justify-between p-6 sm:p-8 md:col-span-5">
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span className="text-[10px] font-semibold uppercase tracking-[0.22em] text-[#B69A70]">
                    {activeItem.category}
                  </span>
                  <span className="text-[11px] text-[#30231F]/50">
                    {activeIndex + 1} / {items.length}
                  </span>
                </div>

                <h3 className="mt-3 font-serif text-3xl leading-tight text-[#30231F]">
                  {activeItem.title}
                </h3>

                <p className="mt-3 text-sm leading-relaxed text-[#30231F]/75">
                  {activeItem.caption}
                </p>

                {activeItem.isBrandArchive && (
                  <p className="mt-4 inline-block rounded-full bg-[#E9DED0]/70 px-3 py-1 text-[10px] font-medium uppercase tracking-[0.16em] text-[#30231F]/80">
                    @styled_byoseh Client Work
                  </p>
                )}
              </div>

              <div className="mt-8 space-y-3 border-t border-[#D9C2AE]/50 pt-6">
                <button
                  type="button"
                  onClick={() => {
                    onBookStyle(activeItem.serviceId);
                    onClose();
                  }}
                  className="flex w-full cursor-pointer items-center justify-center gap-2 rounded-full bg-[#30231F] px-6 py-3.5 text-xs font-medium uppercase tracking-[0.18em] text-[#FAF8F5] transition-colors hover:bg-[#B69A70] hover:text-[#30231F]"
                >
                  <CalendarCheck className="h-4 w-4" />
                  Book This Style
                </button>
                <p className="text-center text-[11px] text-[#30231F]/60">
                  Pre-selects the matching service in your appointment request.
                </p>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
