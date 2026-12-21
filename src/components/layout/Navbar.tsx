import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Clock, MapPin, Menu, MessageCircle, Phone, X } from 'lucide-react';
import { clinic, whatsappLink } from '@/data/clinic';
import { cn } from '@/lib/utils';
import { Button } from '@/components/ui/button';

const navLinks = [
  { label: 'Services', href: '#services' },
  { label: 'Why us', href: '#why-us' },
  { label: 'Reviews', href: '#reviews' },
  { label: 'Visit', href: '#visit' },
];

const defaultWaText = `Assalamu alaikum. I found ${clinic.name} (${clinic.branch}) on Google. I would like to book an appointment.`;

export function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setIsScrolled(window.scrollY > 16);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <>
      {/* Top info strip */}
      <div className="relative z-50 bg-ink text-cream">
        <div className="container-x flex flex-wrap items-center justify-between gap-x-6 gap-y-1 py-2 text-[11px] font-semibold tracking-wide">
          <span className="inline-flex items-center gap-1.5 text-mint">
            <Clock className="h-3.5 w-3.5" aria-hidden="true" />
            OPEN 24 HOURS
            <span className="text-cream/40">·</span>
            <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
            BADDA, DHAKA
          </span>
          <a
            href={clinic.phoneHref}
            className="inline-flex items-center gap-1.5 text-cream/90 transition-colors hover:text-mint"
          >
            <Phone className="h-3.5 w-3.5" aria-hidden="true" />
            {clinic.phoneDisplay}
          </a>
        </div>
      </div>

      <motion.header
        initial={{ y: -24, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
        className={cn(
          'sticky top-0 z-40 transition-all duration-500',
          isScrolled
            ? 'border-b border-sand/80 bg-cream/90 py-3 backdrop-blur-xl'
            : 'bg-cream py-4'
        )}
      >
        <div className="container-x flex items-center justify-between gap-4">
          {/* Brand */}
          <a href="#top" className="group flex items-center gap-3" aria-label={`${clinic.name} home`}>
            <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-primary text-cream shadow-[0_10px_24px_-10px_rgba(11,107,91,0.8)] transition-transform duration-500 group-hover:-rotate-6">
              <svg viewBox="0 0 24 24" className="h-6 w-6" fill="currentColor" aria-hidden="true">
                <path d="M12 4c-2.4 0-3.2 2-5.2 2C5 6 3.8 7.6 3.8 10c0 4 1.6 6.4 2.8 8.4.8 1.6 2 1.6 2.4 0 .8-2.4.8-4 3-4s2.2 1.6 3 4c.4 1.6 1.6 1.6 2.4 0 1.2-2 2.8-5.2 2.8-9.2 0-2-1.2-3.2-2.8-3.2-2 0-2.8-2-5.2-2z" />
              </svg>
            </span>
            <span className="flex flex-col leading-none">
              <span className="font-display text-xl font-bold tracking-tight text-ink sm:text-2xl">
                Khan Dental Clinic
              </span>
              <span className="mt-1 text-[9px] font-bold uppercase tracking-[0.32em] text-primary">
                Badda Branch · Dhaka
              </span>
            </span>
          </a>

          {/* Desktop nav */}
          <nav className="hidden items-center gap-9 lg:flex" aria-label="Primary">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="focus-ring relative text-xs font-bold uppercase tracking-[0.2em] text-ink/65 transition-colors hover:text-primary"
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* Actions */}
          <div className="flex items-center gap-2">
            <a
              href={clinic.phoneHref}
              className="focus-ring hidden h-11 w-11 items-center justify-center rounded-full border border-primary/20 text-primary transition-colors hover:bg-primary hover:text-cream sm:inline-flex"
              aria-label={`Call ${clinic.name} at ${clinic.phoneDisplay}`}
            >
              <Phone className="h-4 w-4" />
            </a>
            <Button href={whatsappLink(defaultWaText)} external className="hidden sm:inline-flex">
              <MessageCircle className="h-4 w-4" aria-hidden="true" />
              Book on WhatsApp
            </Button>
            <button
              type="button"
              onClick={() => setIsMenuOpen((open) => !open)}
              aria-label={isMenuOpen ? 'Close menu' : 'Open menu'}
              aria-expanded={isMenuOpen}
              className="focus-ring inline-flex h-11 w-11 items-center justify-center rounded-full border border-primary/20 text-ink lg:hidden"
            >
              {isMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>
      </motion.header>

      {/* Mobile menu */}
      <AnimatePresence>
        {isMenuOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[60] flex flex-col bg-cream lg:hidden"
          >
            <div className="container-x flex items-center justify-between py-5">
              <span className="font-display text-xl font-bold">Khan Dental Clinic</span>
              <button
                type="button"
                onClick={() => setIsMenuOpen(false)}
                aria-label="Close menu"
                className="focus-ring inline-flex h-11 w-11 items-center justify-center rounded-full border border-primary/20 text-ink"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <nav className="container-x flex flex-1 flex-col justify-center gap-2 pb-16" aria-label="Mobile">
              {navLinks.map((link, index) => (
                <motion.a
                  key={link.href}
                  href={link.href}
                  onClick={() => setIsMenuOpen(false)}
                  initial={{ opacity: 0, x: -24 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.06 * index + 0.1 }}
                  className="flex items-baseline gap-4 border-b border-sand py-5"
                >
                  <span className="text-[10px] font-bold tracking-widest text-primary">
                    0{index + 1}
                  </span>
                  <span className="font-display text-4xl font-semibold tracking-tight text-ink">
                    {link.label}
                  </span>
                </motion.a>
              ))}

              <div className="mt-8 flex flex-col gap-3">
                <Button href={whatsappLink(defaultWaText)} external size="lg">
                  <MessageCircle className="h-5 w-5" aria-hidden="true" />
                  Book on WhatsApp
                </Button>
                <Button href={clinic.phoneHref} variant="outline" size="lg">
                  <Phone className="h-4 w-4" aria-hidden="true" />
                  Call {clinic.phoneDisplay}
                </Button>
              </div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
