import { MapPin, MessageCircle } from 'lucide-react';
import { siteConfig } from '../../config/siteConfig';
import { buildGeneralInquiryWhatsAppUrl } from '../../utils/whatsapp';
import { InstagramIcon } from '../ui/SocialIcons';

const CURRENT_YEAR = new Date().getFullYear();

export function Footer() {

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <footer className="border-t border-[#D9C2AE]/50 bg-[#E9DED0]/45 text-[#30231F]">
      <div className="mx-auto max-w-7xl px-5 py-14 sm:px-8 lg:px-10">
        <div className="grid gap-10 md:grid-cols-12">
          {/* Brand Column */}
          <div className="md:col-span-5">
            <p className="font-serif text-3xl tracking-[0.04em] text-[#30231F]">
              {siteConfig.brand.name}
            </p>
            <p className="mt-2 text-xs uppercase tracking-[0.22em] text-[#B69A70]">
              {siteConfig.brand.category}
            </p>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-[#30231F]/75">
              Bespoke frontal installations, braids, bridal, and photoshoot hairstyling across
              Lekki, Lagos and Dubai. Available for travel.
            </p>
            <p className="mt-4 inline-block border-l-2 border-[#B69A70] pl-3 text-xs text-[#30231F]/75">
              Policy: {siteConfig.policies.noRefundsTitle} · Appointments booked in advance.
            </p>
          </div>

          {/* Quick Navigation */}
          <div className="md:col-span-3">
            <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#30231F]/60">
              Navigation
            </p>
            <ul className="mt-4 space-y-2.5 text-sm">
              {[
                { id: 'home', label: 'Home' },
                { id: 'about', label: 'Brand Story' },
                { id: 'services', label: 'Services' },
                { id: 'gallery', label: 'Hairstyle Gallery' },
                { id: 'booking', label: 'Book Appointment' },
                { id: 'location', label: 'Studio & Travel' },
              ].map((link) => (
                <li key={link.id}>
                  <a
                    href={`#${link.id}`}
                    onClick={(e) => {
                      e.preventDefault();
                      scrollToSection(link.id);
                    }}
                    className="text-[#30231F]/80 transition-colors hover:text-[#B69A70]"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Studio & Direct Contact */}
          <div className="md:col-span-4">
            <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#30231F]/60">
              Studio &amp; Inquiries
            </p>
            <div className="mt-4 space-y-3 text-sm text-[#30231F]/80">
              <div className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#B69A70]" />
                <span>{siteConfig.contact.address}</span>
              </div>

              <div className="flex items-center gap-2.5">
                <MessageCircle className="h-4 w-4 shrink-0 text-[#B69A70]" />
                <a
                  href={buildGeneralInquiryWhatsAppUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="transition-colors hover:text-[#B69A70]"
                >
                  WhatsApp: {siteConfig.contact.whatsappDisplay}
                </a>
              </div>

              <div className="flex items-center gap-2.5">
                <InstagramIcon className="h-4 w-4 shrink-0 text-[#B69A70]" />
                <a
                  href={siteConfig.contact.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="transition-colors hover:text-[#B69A70]"
                >
                  {siteConfig.brand.handle}
                </a>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-start justify-between gap-3 border-t border-[#D9C2AE]/50 pt-6 text-xs text-[#30231F]/60 sm:flex-row sm:items-center">
          <p>&copy; {CURRENT_YEAR} {siteConfig.brand.name}. All rights reserved.</p>
          <p>Lekki, Lagos · Dubai · Available for Travel</p>
        </div>
      </div>
    </footer>
  );
}
