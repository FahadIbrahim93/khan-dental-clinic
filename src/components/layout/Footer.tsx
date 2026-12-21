import { Clock, MapPin, MessageCircle, Phone } from 'lucide-react';
import { clinic, whatsappLink } from '@/data/clinic';

const quickLinks = [
  { label: 'Services', href: '#services' },
  { label: 'Why us', href: '#why-us' },
  { label: 'Reviews', href: '#reviews' },
  { label: 'Book a visit', href: '#book' },
  { label: 'Visit', href: '#visit' },
];

export function Footer() {
  return (
    <footer className="relative overflow-hidden bg-ink pt-16 text-cream">
      <div className="container-x">
        <div className="grid gap-12 pb-12 lg:grid-cols-[1.2fr_0.8fr_1fr]">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-3">
              <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-primary text-cream">
                <svg viewBox="0 0 24 24" className="h-6 w-6" fill="currentColor" aria-hidden="true">
                  <path d="M12 4c-2.4 0-3.2 2-5.2 2C5 6 3.8 7.6 3.8 10c0 4 1.6 6.4 2.8 8.4.8 1.6 2 1.6 2.4 0 .8-2.4.8-4 3-4s2.2 1.6 3 4c.4 1.6 1.6 1.6 2.4 0 1.2-2 2.8-5.2 2.8-9.2 0-2-1.2-3.2-2.8-3.2-2 0-2.8-2-5.2-2z" />
                </svg>
              </span>
              <span className="font-display text-2xl font-bold tracking-tight">
                Khan Dental Clinic
              </span>
            </div>
            <p className="mt-5 max-w-sm text-sm leading-relaxed text-cream/65">
              Open 24 hours in Badda, Dhaka. Check-ups, braces, implants and emergency dental
              care for the whole family.
            </p>
            <p className="mt-5 inline-flex items-center gap-2 rounded-full border border-cream/15 px-4 py-1.5 text-[11px] font-bold uppercase tracking-[0.18em] text-mint">
              <Clock className="h-3.5 w-3.5" aria-hidden="true" />
              Open 24 hours
            </p>
          </div>

          {/* Links */}
          <nav aria-label="Footer">
            <h3 className="eyebrow text-cream/45">Explore</h3>
            <ul className="mt-5 space-y-3 text-sm">
              {quickLinks.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-cream/70 transition-colors hover:text-mint"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          {/* Contact */}
          <div>
            <h3 className="eyebrow text-cream/45">Contact</h3>
            <ul className="mt-5 space-y-4 text-sm">
              <li>
                <a href={clinic.phoneHref} className="flex items-start gap-3 text-cream/80 transition-colors hover:text-mint">
                  <Phone className="mt-0.5 h-4 w-4 shrink-0 text-mint" aria-hidden="true" />
                  {clinic.phoneDisplay}
                </a>
              </li>
              <li>
                <a
                  href={whatsappLink(`Assalamu alaikum. I would like to book an appointment at ${clinic.name} (${clinic.branch}).`)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-start gap-3 text-cream/80 transition-colors hover:text-mint"
                >
                  <MessageCircle className="mt-0.5 h-4 w-4 shrink-0 text-mint" aria-hidden="true" />
                  WhatsApp the clinic
                </a>
              </li>
              <li className="flex items-start gap-3 text-cream/70">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-mint" aria-hidden="true" />
                <span>
                  {clinic.street}
                  <span className="block text-cream/50">Badda, Dhaka 1212, Bangladesh</span>
                </span>
              </li>
            </ul>
          </div>
        </div>

        {/* Concept disclaimer */}
        <div className="border-t border-cream/10 py-7">
          <p className="rounded-2xl border border-cream/10 bg-cream/[0.04] px-5 py-4 text-xs leading-relaxed text-cream/65">
            <span className="font-bold text-cream/85">Concept preview.</span> This page is an
            unsolicited concept prepared by Hope Theory Labs for Khan Dental Clinic — it is not the
            clinic&rsquo;s current website. Photos are illustrative. Layout, wording and treatment
            list are a proposal for discussion and can be changed before launch.
          </p>
          <div className="mt-6 flex flex-col items-start justify-between gap-3 text-[11px] text-cream/45 sm:flex-row sm:items-center">
            <p>© {new Date().getFullYear()} Khan Dental Clinic (Badda Branch), Dhaka.</p>
            <p>Concept preview by Hope Theory Labs.</p>
          </div>
        </div>
      </div>

      <div className="h-1.5 w-full bg-gradient-to-r from-primary via-gold to-primary/20" aria-hidden="true" />
    </footer>
  );
}
