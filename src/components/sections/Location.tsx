import { ArrowUpRight, Clock, MapPin, MessageCircle, Phone } from 'lucide-react';
import { clinic, whatsappLink } from '@/data/clinic';
import { FadeIn } from '@/components/animations/FadeIn';
import { Button } from '@/components/ui/button';

const contactRows = [
  {
    icon: MapPin,
    label: 'Address',
    value: `${clinic.street}, Badda, Dhaka 1212`,
  },
  {
    icon: Clock,
    label: 'Opening hours',
    value: 'Open 24 hours, seven days a week',
  },
  {
    icon: Phone,
    label: 'Phone',
    value: clinic.phoneDisplay,
    href: clinic.phoneHref,
  },
];

export function Location() {
  return (
    <section id="visit" className="scroll-mt-24 bg-cream pb-20 lg:pb-28">
      <div className="container-x">
        <div className="grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
          <FadeIn>
            <span className="eyebrow text-primary">Visit the clinic</span>
            <h2 className="mt-4 font-display text-4xl font-semibold leading-[1.05] tracking-tight text-ink sm:text-5xl">
              Find us in <span className="italic text-primary">Badda.</span>
            </h2>
            <p className="mt-5 max-w-lg text-lg leading-relaxed text-ink/70">
              Walk in any time, or message first so the team keeps a chair ready for you.
            </p>

            <dl className="mt-9 space-y-6">
              {contactRows.map((row) => (
                <div key={row.label} className="flex items-start gap-4 border-b border-sand pb-6">
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-mint text-primary">
                    <row.icon className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <div>
                    <dt className="text-xs font-bold uppercase tracking-[0.16em] text-ink/50">
                      {row.label}
                    </dt>
                    <dd className="mt-1 text-base font-semibold text-ink">
                      {row.href ? (
                        <a href={row.href} className="hover:text-primary hover:underline underline-offset-4">
                          {row.value}
                        </a>
                      ) : (
                        row.value
                      )}
                    </dd>
                  </div>
                </div>
              ))}
            </dl>

            <div className="mt-9 flex flex-wrap gap-3">
              <Button href={clinic.mapsUrl} external variant="outline">
                <MapPin className="h-4 w-4" aria-hidden="true" />
                Open in Google Maps
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </Button>
              <Button
                href={whatsappLink(`Assalamu alaikum. I want to visit ${clinic.name} (${clinic.branch}). Are you open now?`)}
                external
              >
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
                Ask on WhatsApp
              </Button>
            </div>
          </FadeIn>

          <FadeIn delay={0.12}>
            <div className="relative h-full min-h-[360px] overflow-hidden rounded-[2.25rem] border border-sand bg-mint shadow-[0_30px_70px_-45px_rgba(6,48,43,0.55)]">
              {/* Fallback map artwork — stays visible if the Google embed cannot load */}
              <div className="absolute inset-0" aria-hidden="true">
                <svg viewBox="0 0 600 480" preserveAspectRatio="xMidYMid slice" className="h-full w-full">
                  <rect width="600" height="480" fill="#DCEFE9" />
                  <g stroke="#F7F5EF" strokeWidth="18" fill="none" strokeLinecap="round">
                    <path d="M-20 120 L620 180" />
                    <path d="M-20 330 L620 290" />
                    <path d="M170 -20 L210 500" />
                    <path d="M430 -20 L390 500" />
                  </g>
                  <g stroke="#0B6B5B" strokeOpacity="0.22" strokeWidth="4" fill="none">
                    <path d="M-20 120 L620 180" />
                    <path d="M-20 330 L620 290" />
                    <path d="M170 -20 L210 500" />
                    <path d="M430 -20 L390 500" />
                  </g>
                  <g fill="#0B6B5B" fillOpacity="0.08">
                    <rect x="235" y="40" width="130" height="90" rx="16" />
                    <rect x="40" y="170" width="90" height="90" rx="16" />
                    <rect x="470" y="205" width="90" height="90" rx="16" />
                    <rect x="240" y="360" width="110" height="80" rx="16" />
                  </g>
                  <circle cx="300" cy="225" r="44" fill="#0B6B5B" fillOpacity="0.12" />
                  <path
                    d="M300 190c-13 0-23 10-23 23 0 17 23 40 23 40s23-23 23-40c0-13-10-23-23-23zm0 31a8 8 0 1 1 0-16 8 8 0 0 1 0 16z"
                    fill="#0B6B5B"
                  />
                  <text x="300" y="286" textAnchor="middle" fontFamily="Georgia, serif" fontSize="20" fontWeight="700" fill="#06302B">
                    Khan Dental Clinic · Badda
                  </text>
                  <text x="300" y="308" textAnchor="middle" fontFamily="Arial, sans-serif" fontSize="12" fill="#06302B" fillOpacity="0.65">
                    Kha-154/2, Dhaka 1212
                  </text>
                </svg>
              </div>
              <iframe
                title={`Map showing ${clinic.name} (${clinic.branch}), ${clinic.street}`}
                src={clinic.mapEmbedUrl}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="absolute inset-0 z-10 h-full w-full border-0"
              />
              <div className="pointer-events-none absolute inset-x-4 bottom-4 z-20 rounded-2xl bg-cream/95 px-5 py-4 shadow-lg backdrop-blur">
                <p className="font-display text-lg font-semibold leading-tight text-ink">
                  {clinic.name} — {clinic.branch}
                </p>
                <p className="mt-0.5 text-xs text-ink/60">
                  {clinic.street} · Badda, Dhaka 1212
                </p>
              </div>
            </div>
          </FadeIn>
        </div>
      </div>
    </section>
  );
}
