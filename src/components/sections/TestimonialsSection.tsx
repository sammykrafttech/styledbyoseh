import { motion, useReducedMotion } from 'framer-motion';
import { Quote } from 'lucide-react';
import { siteConfig } from '../../config/siteConfig';
import { reviewHighlightSlots } from '../../data/testimonials';
import { InstagramIcon } from '../ui/SocialIcons';

export function TestimonialsSection() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section className="border-t border-[#D9C2AE]/40 bg-white py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <p className="text-[11px] font-medium uppercase tracking-[0.24em] text-[#B69A70]">
              Client Reflections
            </p>
            <h2 className="mt-3 font-serif text-4xl leading-[1.1] font-normal text-[#30231F] sm:text-5xl">
              From the Chair
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[#30231F]/75">
              Client reviews are archived in our Instagram &ldquo;Review&rdquo; highlight. Verified
              testimonials can be added directly into these editorial slots as they are curated.
            </p>
          </div>

          <a
            href={siteConfig.contact.instagramReviewsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex w-fit items-center gap-2 rounded-full border border-[#30231F]/25 px-5 py-2.5 text-xs font-medium uppercase tracking-[0.16em] text-[#30231F] transition-colors hover:border-[#30231F] hover:bg-[#E9DED0]/60"
          >
            <InstagramIcon className="h-3.5 w-3.5 text-[#B69A70]" />
            <span>See Reviews on {siteConfig.brand.handle}</span>
          </a>
        </div>

        {/* Tasteful Editable Placeholder Cards */}
        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {reviewHighlightSlots.map((slot, idx) => (
            <motion.div
              key={slot.id}
              initial={shouldReduceMotion ? false : { opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ duration: 0.5, delay: shouldReduceMotion ? 0 : idx * 0.08 }}
              className="flex flex-col justify-between rounded-2xl border border-dashed border-[#D9C2AE] bg-[#FAF8F5] p-6"
            >
              <div>
                <div className="flex items-center justify-between">
                  <Quote className="h-5 w-5 text-[#B69A70]/75" />
                  <span className="rounded-full bg-[#E9DED0]/70 px-3 py-1 text-[10px] font-medium uppercase tracking-[0.14em] text-[#30231F]/75">
                    {slot.serviceTag}
                  </span>
                </div>
                <p className="mt-5 font-serif text-xl italic leading-relaxed text-[#30231F]/80">
                  &ldquo;{slot.placeholderNote}&rdquo;
                </p>
              </div>

              <div className="mt-6 border-t border-[#E9DED0] pt-4 text-[11px] uppercase tracking-[0.18em] text-[#30231F]/55">
                {slot.label}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
