import { useRef } from 'react';
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion';
import { ArrowDownRight, Calendar, MapPin, MessageCircle } from 'lucide-react';
import { siteConfig } from '../../config/siteConfig';
import { buildGeneralInquiryWhatsAppUrl } from '../../utils/whatsapp';

interface HeroSectionProps {
  onBookClick: () => void;
}

export function HeroSection({ onBookClick }: HeroSectionProps) {
  const containerRef = useRef<HTMLElement>(null);
  const shouldReduceMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end start'],
  });

  // Scroll-linked subtle motion for desktop pinned hero
  const imageScale = useTransform(scrollYProgress, [0, 0.7], [1, 1.07]);
  const copyY = useTransform(scrollYProgress, [0, 0.7], [0, -32]);
  const copyOpacity = useTransform(scrollYProgress, [0, 0.55, 0.85], [1, 1, 0.25]);
  const insetY = useTransform(scrollYProgress, [0, 0.7], [0, 26]);
  const frameRotate = useTransform(scrollYProgress, [0, 0.7], [0, -1.5]);

  return (
    <section
      id="home"
      ref={containerRef}
      className="relative bg-[#FAF8F5] pt-20 lg:min-h-[142vh] lg:pt-0"
    >
      {/* Subtle ambient background accent */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-0 right-0 h-[520px] w-[520px] rounded-full bg-[#E9DED0]/45 blur-3xl"
      />

      {/* Sticky stage on desktop, natural flow on mobile */}
      <div className="lg:sticky lg:top-0 lg:flex lg:h-screen lg:items-center lg:overflow-hidden">
        <div className="mx-auto w-full max-w-7xl px-5 pt-6 pb-14 sm:px-8 lg:px-10 lg:py-20">
          <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
            {/* Editorial Copy Column */}
            <motion.div
              style={shouldReduceMotion ? undefined : { y: copyY, opacity: copyOpacity }}
              className="order-2 lg:order-1 lg:col-span-6"
            >
              <motion.div
                initial={shouldReduceMotion ? false : { opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
                className="inline-flex items-center gap-2 rounded-full border border-[#D9C2AE]/70 bg-white/75 px-3.5 py-1.5 text-[10px] font-medium uppercase tracking-[0.22em] text-[#30231F]/80 backdrop-blur-sm"
              >
                <MapPin className="h-3 w-3 text-[#B69A70]" />
                <span>{siteConfig.brand.heroLocationLabel}</span>
              </motion.div>

              <motion.h1
                initial={shouldReduceMotion ? false : { opacity: 0, y: 22 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.72, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
                className="mt-6 font-serif text-4xl leading-[1.04] font-normal tracking-[-0.01em] text-[#30231F] sm:text-5xl lg:text-6xl xl:text-[4.25rem]"
              >
                Your Hair.
                <br />
                Your Crown.
                <br />
                <span className="italic text-[#B69A70]">Your Signature.</span>
              </motion.h1>

              <motion.p
                initial={shouldReduceMotion ? false : { opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, delay: 0.16, ease: [0.22, 1, 0.36, 1] }}
                className="mt-5 max-w-md text-base leading-relaxed text-[#30231F]/78 sm:text-lg"
              >
                Exceptional hairstyling, flawless installations and beautiful braids, crafted
                with precision and artistry.
              </motion.p>

              <motion.div
                initial={shouldReduceMotion ? false : { opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.65, delay: 0.24, ease: [0.22, 1, 0.36, 1] }}
                className="mt-8 flex flex-col gap-3.5 sm:flex-row sm:items-center"
              >
                <button
                  type="button"
                  onClick={onBookClick}
                  className="inline-flex cursor-pointer items-center justify-center gap-2.5 rounded-full bg-[#30231F] px-7 py-4 text-xs font-medium uppercase tracking-[0.18em] text-[#FAF8F5] shadow-[0_14px_30px_rgba(48,35,31,0.16)] transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#B69A70] hover:text-[#30231F]"
                >
                  <Calendar className="h-4 w-4" />
                  Book an Appointment
                </button>

                <a
                  href={buildGeneralInquiryWhatsAppUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2.5 rounded-full border border-[#30231F]/25 bg-white/80 px-7 py-4 text-xs font-medium uppercase tracking-[0.18em] text-[#30231F] transition-all duration-300 hover:border-[#30231F] hover:bg-[#E9DED0]/70"
                >
                  <MessageCircle className="h-4 w-4 text-[#B69A70]" />
                  Chat on WhatsApp
                </a>
              </motion.div>

              <motion.div
                initial={shouldReduceMotion ? false : { opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.7, delay: 0.34 }}
                className="mt-9 flex flex-wrap items-center gap-x-6 gap-y-2 border-t border-[#D9C2AE]/50 pt-5 text-xs text-[#30231F]/65"
              >
                <span>Lace &amp; Braids Specialist</span>
                <span aria-hidden="true" className="text-[#B69A70]">·</span>
                <span>Lekki &amp; Dubai</span>
                <span aria-hidden="true" className="text-[#B69A70]">·</span>
                <span>Bridal · Photoshoot · 1-on-1 Training</span>
              </motion.div>
            </motion.div>

            {/* Portrait Photography Column */}
            <div className="order-1 lg:order-2 lg:col-span-6">
              <div className="relative mx-auto max-w-md lg:max-w-lg">
                {/* Architectural Champagne Backing Frame */}
                <motion.div
                  style={shouldReduceMotion ? undefined : { rotate: frameRotate }}
                  aria-hidden="true"
                  className="absolute -inset-3 rounded-[2rem] border border-[#D9C2AE]/70 bg-[#E9DED0]/35 sm:-inset-4"
                />

                {/* Main Editorial Portrait */}
                <motion.div
                  initial={shouldReduceMotion ? false : { opacity: 0, scale: 0.97 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
                  className="relative overflow-hidden rounded-[1.75rem] bg-[#E9DED0] shadow-[0_24px_60px_rgba(48,35,31,0.12)]"
                >
                  <motion.img
                    style={shouldReduceMotion ? undefined : { scale: imageScale }}
                    src="/images/editorial/hero-frontal.jpg"
                    alt="Seamless melted HD lace frontal installation styled in glossy waves for Styled by Oseh"
                    className="aspect-[4/5] w-full object-cover object-top lg:aspect-[3/4] lg:max-h-[74vh]"
                  />

                  {/* Subtle Bottom Caption Strip */}
                  <div className="absolute right-0 bottom-0 left-0 flex items-center justify-between bg-gradient-to-t from-[#30231F]/70 via-[#30231F]/25 to-transparent px-5 pt-10 pb-4 text-[#FAF8F5]">
                    <div>
                      <p className="text-[10px] uppercase tracking-[0.22em] text-[#E9DED0]">
                        Signature Finish
                      </p>
                      <p className="font-serif text-lg tracking-wide">HD Lace &amp; Sculpted Waves</p>
                    </div>
                    <a
                      href="#gallery"
                      onClick={(e) => {
                        e.preventDefault();
                        document.getElementById('gallery')?.scrollIntoView({ behavior: 'smooth' });
                      }}
                      className="flex h-9 w-9 items-center justify-center rounded-full border border-white/35 bg-white/15 text-white backdrop-blur-sm transition-colors hover:bg-white hover:text-[#30231F]"
                      aria-label="Explore hairstyle gallery"
                    >
                      <ArrowDownRight className="h-4 w-4" />
                    </a>
                  </div>
                </motion.div>

                {/* Desktop Mini Inset Card showcasing real @styled_byoseh brand work */}
                <motion.div
                  style={shouldReduceMotion ? undefined : { y: insetY }}
                  initial={shouldReduceMotion ? false : { opacity: 0, x: -18 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.75, delay: 0.25, ease: [0.22, 1, 0.36, 1] }}
                  className="hidden sm:block sm:absolute sm:-bottom-6 sm:-left-8 sm:w-40 sm:rounded-2xl sm:border sm:border-[#FAF8F5] sm:bg-white sm:p-2 sm:shadow-[0_18px_40px_rgba(48,35,31,0.14)]"
                >
                  <img
                    src="/images/portfolio/sleek-ponytail-gold.jpg"
                    alt="Sleek ponytail installation by Styled by Oseh"
                    className="aspect-[3/4] w-full rounded-xl object-cover object-top"
                  />
                  <p className="mt-1.5 text-center text-[10px] font-medium uppercase tracking-[0.16em] text-[#30231F]/75">
                    @styled_byoseh
                  </p>
                </motion.div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
