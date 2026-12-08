import { motion, useReducedMotion } from 'framer-motion';
import { ArrowUpRight, Clock } from 'lucide-react';
import { servicesData, type ServiceItem } from '../../data/services';

interface ServicesSectionProps {
  onSelectService: (serviceId: string) => void;
}

function formatPriceDisplay(service: ServiceItem): string {
  if (service.confirmedPrice !== null) {
    return new Intl.NumberFormat('en-NG', {
      style: 'currency',
      currency: 'NGN',
      maximumFractionDigits: 0,
    }).format(service.confirmedPrice);
  }
  return service.pricePlaceholder;
}

export function ServicesSection({ onSelectService }: ServicesSectionProps) {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section
      id="services"
      className="border-t border-[#D9C2AE]/40 bg-[#FAF8F5] py-20 sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        {/* Section Header */}
        <div className="flex flex-col justify-between gap-6 border-b border-[#D9C2AE]/50 pb-10 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <p className="text-[11px] font-medium uppercase tracking-[0.24em] text-[#B69A70]">
              Curated Service Menu
            </p>
            <h2 className="mt-3 font-serif text-4xl leading-[1.08] font-normal text-[#30231F] sm:text-5xl">
              Signature Hair Artistry
            </h2>
          </div>

          <p className="max-w-md text-sm leading-relaxed text-[#30231F]/75">
            Select a service below to carry it directly into your booking request. Exact pricing
            and timing are confirmed personally via WhatsApp prior to your appointment.
          </p>
        </div>

        {/* Service Cards Grid */}
        <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {servicesData.map((service, index) => (
            <motion.article
              key={service.id}
              initial={shouldReduceMotion ? false : { opacity: 0, y: 22 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{
                duration: 0.55,
                delay: shouldReduceMotion ? 0 : Math.min(index * 0.05, 0.25),
                ease: [0.22, 1, 0.36, 1],
              }}
              className="group flex flex-col overflow-hidden rounded-2xl border border-[#D9C2AE]/55 bg-white shadow-[0_8px_28px_rgba(48,35,31,0.04)] transition-all duration-300 hover:-translate-y-1 hover:border-[#B69A70]/70 hover:shadow-[0_18px_40px_rgba(48,35,31,0.09)]"
            >
              {/* Image */}
              <div className="relative overflow-hidden bg-[#E9DED0]/50">
                <img
                  src={service.image}
                  alt={service.imageAlt}
                  loading="lazy"
                  className="aspect-[3/4] w-full object-cover object-top transition-transform duration-700 ease-out group-hover:scale-105"
                />
                {service.featuredNote && (
                  <span className="absolute top-3 left-3 rounded-full bg-[#FAF8F5]/92 px-3 py-1 text-[10px] font-medium uppercase tracking-[0.16em] text-[#30231F] backdrop-blur-sm">
                    {service.featuredNote}
                  </span>
                )}
              </div>

              {/* Card Body */}
              <div className="flex flex-1 flex-col justify-between p-5">
                <div>
                  <p className="text-[10px] font-medium uppercase tracking-[0.2em] text-[#B69A70]">
                    {service.category}
                  </p>
                  <h3 className="mt-1.5 font-serif text-2xl leading-snug text-[#30231F]">
                    {service.name}
                  </h3>
                  <p className="mt-2.5 text-xs leading-relaxed text-[#30231F]/75">
                    {service.shortDescription}
                  </p>
                </div>

                {/* Editable Metadata & CTA */}
                <div className="mt-5 space-y-3 border-t border-[#E9DED0] pt-4">
                  <div className="space-y-1.5 text-[11px] text-[#30231F]/70">
                    <div className="flex items-center gap-1.5">
                      <Clock className="h-3.5 w-3.5 shrink-0 text-[#B69A70]" />
                      <span>{service.durationPlaceholder}</span>
                    </div>
                    <p className="font-medium text-[#30231F]/85">
                      {formatPriceDisplay(service)}
                    </p>
                  </div>

                  <button
                    type="button"
                    onClick={() => onSelectService(service.id)}
                    className="flex w-full cursor-pointer items-center justify-center gap-1.5 rounded-full border border-[#30231F] bg-transparent px-4 py-2.5 text-[11px] font-medium uppercase tracking-[0.16em] text-[#30231F] transition-colors duration-200 hover:bg-[#30231F] hover:text-[#FAF8F5]"
                  >
                    <span>Book This Service</span>
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
