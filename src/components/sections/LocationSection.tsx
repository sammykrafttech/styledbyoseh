import { motion, useReducedMotion } from 'framer-motion';
import { Calendar, ExternalLink, MapPin, MessageCircle, Plane } from 'lucide-react';
import { siteConfig } from '../../config/siteConfig';
import { buildGeneralInquiryWhatsAppUrl } from '../../utils/whatsapp';
import { InstagramIcon } from '../ui/SocialIcons';

interface LocationSectionProps {
  onBookClick: () => void;
}

export function LocationSection({ onBookClick }: LocationSectionProps) {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section
      id="location"
      className="border-t border-[#D9C2AE]/40 bg-[#FAF8F5] py-20 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <motion.div
          initial={shouldReduceMotion ? false : { opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
          className="overflow-hidden rounded-[2rem] border border-[#D9C2AE]/60 bg-white shadow-[0_20px_50px_rgba(48,35,31,0.06)]"
        >
          <div className="grid lg:grid-cols-12">
            {/* Studio Details */}
            <div className="p-8 sm:p-10 lg:col-span-7 lg:p-12">
              <p className="text-[11px] font-medium uppercase tracking-[0.24em] text-[#B69A70]">
                Visit &amp; Travel Bookings
              </p>
              <h2 className="mt-3 font-serif text-4xl leading-[1.08] font-normal text-[#30231F] sm:text-5xl">
                Lekki Studio &amp; Dubai Availability
              </h2>
              <p className="mt-4 max-w-xl text-sm leading-relaxed text-[#30231F]/75 sm:text-base">
                Appointments are held in Ikate, Lekki, Lagos, with seasonal client service in
                Dubai and travel availability for bridal and private bookings.
              </p>

              <div className="mt-8 grid gap-6 sm:grid-cols-2">
                <div className="rounded-2xl border border-[#E9DED0] bg-[#FAF8F5] p-5">
                  <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.16em] text-[#30231F]">
                    <MapPin className="h-4 w-4 text-[#B69A70]" />
                    <span>Lagos Studio Address</span>
                  </div>
                  <p className="mt-3 text-sm leading-relaxed text-[#30231F]/80">
                    {siteConfig.contact.address}
                  </p>
                  <a
                    href={siteConfig.contact.googleMapsDirectionsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-4 inline-flex items-center gap-1.5 text-xs font-medium uppercase tracking-[0.14em] text-[#30231F] underline decoration-[#B69A70] underline-offset-4 transition-colors hover:text-[#B69A70]"
                  >
                    <span>Get Directions on Google Maps</span>
                    <ExternalLink className="h-3.5 w-3.5" />
                  </a>
                </div>

                <div className="rounded-2xl border border-[#E9DED0] bg-[#FAF8F5] p-5">
                  <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.16em] text-[#30231F]">
                    <Plane className="h-4 w-4 text-[#B69A70]" />
                    <span>Travel &amp; Concierge</span>
                  </div>
                  <p className="mt-3 text-sm leading-relaxed text-[#30231F]/80">
                    Serving clients in Lekki &amp; Dubai. Available for travel for bridal parties,
                    photoshoots, and private appointments.
                  </p>
                  <p className="mt-3 text-xs text-[#30231F]/60">
                    {siteConfig.policies.noRefundsTitle} · Advance booking required
                  </p>
                </div>
              </div>

              {/* Actions */}
              <div className="mt-8 flex flex-wrap items-center gap-3.5">
                <button
                  type="button"
                  onClick={onBookClick}
                  className="inline-flex cursor-pointer items-center gap-2 rounded-full bg-[#30231F] px-6 py-3.5 text-xs font-medium uppercase tracking-[0.16em] text-[#FAF8F5] transition-colors hover:bg-[#B69A70] hover:text-[#30231F]"
                >
                  <Calendar className="h-4 w-4" />
                  Book Appointment
                </button>

                <a
                  href={buildGeneralInquiryWhatsAppUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full border border-[#30231F]/25 px-6 py-3.5 text-xs font-medium uppercase tracking-[0.16em] text-[#30231F] transition-colors hover:border-[#30231F] hover:bg-[#E9DED0]/60"
                >
                  <MessageCircle className="h-4 w-4 text-[#B69A70]" />
                  {siteConfig.contact.whatsappDisplay}
                </a>

                <a
                  href={siteConfig.contact.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full border border-[#D9C2AE] px-5 py-3.5 text-xs font-medium text-[#30231F] transition-colors hover:bg-[#E9DED0]/50"
                >
                  <InstagramIcon className="h-4 w-4 text-[#B69A70]" />
                  {siteConfig.brand.handle}
                </a>
              </div>
            </div>

            {/* Editorial Studio Visual */}
            <div className="relative min-h-[280px] bg-[#E9DED0] lg:col-span-5">
              <img
                src="/images/editorial/service-training.jpg"
                alt="Styled by Oseh luxury studio workspace"
                loading="lazy"
                className="h-full w-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#30231F]/55 via-transparent to-transparent" />
              <div className="absolute bottom-6 left-6 right-6 text-[#FAF8F5]">
                <p className="text-[10px] uppercase tracking-[0.22em] text-[#E9DED0]">
                  Ikate · Lekki · Lagos
                </p>
                <p className="mt-1 font-serif text-2xl">
                  By Appointment Only
                </p>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
