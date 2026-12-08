import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Menu, X } from 'lucide-react';
import { siteConfig } from '../../config/siteConfig';

export interface NavItem {
  id: string;
  label: string;
}

const NAV_ITEMS: NavItem[] = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'services', label: 'Services' },
  { id: 'gallery', label: 'Gallery' },
  { id: 'booking', label: 'Book Appointment' },
];

interface NavbarProps {
  onBookNow: () => void;
}

export function Navbar({ onBookNow }: NavbarProps) {
  const [activeSection, setActiveSection] = useState<string>('home');
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 28);
    };
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const sectionIds = ['home', 'about', 'services', 'gallery', 'booking', 'location'];
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);

        if (visible.length > 0) {
          const id = visible[0].target.id;
          setActiveSection(id === 'location' ? 'booking' : id);
        }
      },
      { rootMargin: '-35% 0px -45% 0px', threshold: [0.1, 0.35, 0.6] }
    );

    sectionIds.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  const handleNavClick = (id: string) => {
    setMobileOpen(false);
    const target = document.getElementById(id);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled
          ? 'bg-[#FAF8F5]/92 backdrop-blur-md border-b border-[#D9C2AE]/40 shadow-[0_6px_28px_rgba(48,35,31,0.05)]'
          : 'bg-[#FAF8F5]/75 backdrop-blur-sm border-b border-transparent'
      }`}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-3.5 sm:px-8 lg:px-10">
        {/* Wordmark */}
        <a
          href="#home"
          onClick={(e) => {
            e.preventDefault();
            handleNavClick('home');
          }}
          className="group flex flex-col leading-none focus:outline-none"
          aria-label="Styled by Oseh Home"
        >
          <span className="font-serif text-xl tracking-[0.06em] text-[#30231F] sm:text-2xl">
            Styled by Oseh
          </span>
          <span className="mt-0.5 text-[9px] font-medium uppercase tracking-[0.28em] text-[#B69A70] transition-colors group-hover:text-[#30231F]">
            Lekki · Dubai
          </span>
        </a>

        {/* Desktop Nav */}
        <nav className="hidden items-center gap-7 lg:flex" aria-label="Primary navigation">
          {NAV_ITEMS.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <a
                key={item.id}
                href={`#${item.id}`}
                onClick={(e) => {
                  e.preventDefault();
                  handleNavClick(item.id);
                }}
                className={`relative py-1 text-xs font-medium uppercase tracking-[0.16em] transition-colors ${
                  isActive
                    ? 'text-[#30231F]'
                    : 'text-[#30231F]/65 hover:text-[#30231F]'
                }`}
              >
                {item.label}
                {isActive && (
                  <motion.span
                    layoutId="nav-active-underline"
                    className="absolute bottom-0 left-0 right-0 h-[1.5px] bg-[#B69A70]"
                    transition={{ type: 'spring', stiffness: 360, damping: 30 }}
                  />
                )}
              </a>
            );
          })}

          <button
            type="button"
            onClick={() => {
              setMobileOpen(false);
              onBookNow();
            }}
            className="ml-2 cursor-pointer rounded-full bg-[#30231F] px-5 py-2.5 text-[11px] font-medium uppercase tracking-[0.18em] text-[#FAF8F5] transition-all duration-200 hover:bg-[#B69A70] hover:text-[#30231F] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#B69A70]"
          >
            Book Now
          </button>
        </nav>

        {/* Mobile Controls */}
        <div className="flex items-center gap-2.5 lg:hidden">
          <button
            type="button"
            onClick={() => {
              setMobileOpen(false);
              onBookNow();
            }}
            className="cursor-pointer rounded-full bg-[#30231F] px-3.5 py-2 text-[10px] font-medium uppercase tracking-[0.16em] text-[#FAF8F5] transition-colors hover:bg-[#B69A70] hover:text-[#30231F]"
          >
            Book Now
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-[#D9C2AE]/60 bg-white/70 text-[#30231F] transition-colors hover:bg-[#E9DED0]"
            aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
            className="overflow-hidden border-t border-[#D9C2AE]/40 bg-[#FAF8F5] lg:hidden"
          >
            <div className="mx-auto flex max-w-7xl flex-col gap-1 px-6 py-5">
              {NAV_ITEMS.map((item) => {
                const isActive = activeSection === item.id;
                return (
                  <a
                    key={item.id}
                    href={`#${item.id}`}
                    onClick={(e) => {
                      e.preventDefault();
                      handleNavClick(item.id);
                    }}
                    className={`flex items-center justify-between border-b border-[#E9DED0]/70 py-3.5 text-xs font-medium uppercase tracking-[0.18em] ${
                      isActive ? 'text-[#30231F]' : 'text-[#30231F]/70'
                    }`}
                  >
                    <span>{item.label}</span>
                    {isActive && <span className="h-1.5 w-1.5 rounded-full bg-[#B69A70]" />}
                  </a>
                );
              })}

              <div className="mt-4 flex items-center justify-between text-xs text-[#30231F]/70">
                <span>{siteConfig.brand.handle}</span>
                <a
                  href={siteConfig.contact.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-medium text-[#30231F] underline decoration-[#B69A70] underline-offset-4"
                >
                  WhatsApp Concierge
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
