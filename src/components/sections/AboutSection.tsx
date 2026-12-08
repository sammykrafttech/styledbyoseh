import { motion, useReducedMotion } from 'framer-motion';
import { Sparkles } from 'lucide-react';
import { siteConfig } from '../../config/siteConfig';

export function AboutSection() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section
      id="about"
      className="relative border-t border-[#D9C2AE]/40 bg-white py-20 sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Portrait Image */}
          <motion.div
            initial={shouldReduceMotion ? false : { opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-5"
          >
            <div className="relative mx-auto max-w-md">
              <div
                aria-hidden="true"
                className="absolute -right-3 -bottom-3 h-full w-full rounded-[1.5rem] bg-[#E9DED0]/75 sm:-right-5 sm:-bottom-5"
              />
              <div className="relative overflow-hidden rounded-[1.5rem] bg-[#FAF8F5] shadow-[0_20px_50px_rgba(48,35,31,0.1)]">
                <img
                  src="/images/portfolio/hollywood-waves-robe.jpg"
                  alt="Styled by Oseh client wearing sleek side-swept Hollywood waves frontal installation"
                  className="aspect-[3/4] w-full object-cover object-top transition-transform duration-700 hover:scale-[1.03]"
                />
              </div>
            </div>
          </motion.div>

          {/* Editorial Copy */}
          <motion.div
            initial={shouldReduceMotion ? false : { opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.7, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-7"
          >
            <div className="inline-flex items-center gap-2 text-[11px] font-medium uppercase tracking-[0.24em] text-[#B69A70]">
              <Sparkles className="h-3.5 w-3.5" />
              <span>The Brand Philosophy</span>
            </div>

            <h2 className="mt-4 font-serif text-4xl leading-[1.1] font-normal text-[#30231F] sm:text-5xl">
              Beauty in Every Detail.
            </h2>

            <p className="mt-6 max-w-xl text-base leading-relaxed text-[#30231F]/80 sm:text-lg">
              Every hairstyle is an expression of individuality. From flawless frontal
              installations to beautifully detailed braids, every appointment is approached with
              care, precision and attention to detail.
            </p>

            {/* Concise Brand Pillars */}
            <div className="mt-10 grid gap-5 border-t border-[#D9C2AE]/50 pt-8 sm:grid-cols-3">
              <div>
                <p className="font-serif text-xl text-[#30231F]">Lace &amp; Braids</p>
                <p className="mt-1.5 text-xs leading-relaxed text-[#30231F]/70">
                  Undetectable melts, sculpted edges, and clean tension-free braiding artistry.
                </p>
              </div>
              <div>
                <p className="font-serif text-xl text-[#30231F]">Lekki &amp; Dubai</p>
                <p className="mt-1.5 text-xs leading-relaxed text-[#30231F]/70">
                  Rooted in {siteConfig.brand.citiesServed[0]} and serving Dubai. Available for
                  destination travel.
                </p>
              </div>
              <div>
                <p className="font-serif text-xl text-[#30231F]">Private &amp; Bridal</p>
                <p className="mt-1.5 text-xs leading-relaxed text-[#30231F]/70">
                  Dedicated bridal glam, editorial photoshoots, and one-on-one styling training.
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
