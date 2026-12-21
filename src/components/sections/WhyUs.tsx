import { Check, Clock, MapPin, Star } from 'lucide-react';
import { clinic, reasons } from '@/data/clinic';
import { FadeIn } from '@/components/animations/FadeIn';

export function WhyUs() {
  return (
    <section id="why-us" className="scroll-mt-24 bg-cream pb-20 lg:pb-28">
      <div className="container-x">
        <div className="relative overflow-hidden rounded-[2.5rem] bg-ink px-6 py-14 text-cream sm:px-12 lg:px-16 lg:py-20">
          {/* Decorative glow */}
          <div
            className="pointer-events-none absolute -right-24 -top-24 h-96 w-96 rounded-full bg-primary/40 blur-[110px]"
            aria-hidden="true"
          />
          <div
            className="pointer-events-none absolute -bottom-32 -left-16 h-80 w-80 rounded-full bg-gold/20 blur-[100px]"
            aria-hidden="true"
          />

          <div className="relative grid gap-14 lg:grid-cols-[1.1fr_0.9fr] lg:gap-20">
            {/* Left */}
            <div>
              <FadeIn>
                <span className="eyebrow text-mint/80">Why patients choose us</span>
                <h2 className="mt-4 font-display text-4xl font-semibold leading-[1.05] tracking-tight sm:text-5xl">
                  Calm care, clear answers —{' '}
                  <span className="italic text-mint">open when you need us.</span>
                </h2>
              </FadeIn>

              <ul className="mt-10 space-y-6">
                {reasons.map((reason, index) => (
                  <FadeIn key={reason.title} delay={0.05 * index}>
                    <li className="flex items-start gap-5">
                      <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-cream/15 bg-cream/5 text-mint">
                        <reason.icon className="h-5 w-5" aria-hidden="true" />
                      </span>
                      <div>
                        <h3 className="font-display text-xl font-semibold tracking-tight">
                          {reason.title}
                        </h3>
                        <p className="mt-1 max-w-md text-sm leading-relaxed text-cream/65">
                          {reason.description}
                        </p>
                      </div>
                    </li>
                  </FadeIn>
                ))}
              </ul>
            </div>

            {/* Right — stat board */}
            <FadeIn delay={0.15} className="flex items-center">
              <div className="w-full rounded-3xl border border-cream/10 bg-cream/[0.04] p-8 backdrop-blur-sm">
                <div className="flex items-end gap-4">
                  <span className="font-display text-7xl font-semibold leading-none text-cream">
                    {clinic.rating}
                  </span>
                  <div className="pb-1">
                    <div className="flex items-center gap-1" aria-label={`${clinic.rating} out of 5 stars`}>
                      {Array.from({ length: 5 }).map((_, i) => (
                        <Star key={i} className="h-4 w-4 fill-gold text-gold" aria-hidden="true" />
                      ))}
                    </div>
                    <p className="mt-1 text-sm font-semibold text-cream/80">
                      {clinic.reviews} Google reviews
                    </p>
                  </div>
                </div>

                <dl className="mt-8 space-y-5 border-t border-cream/10 pt-8">
                  <div className="flex items-start justify-between gap-4">
                    <dt className="flex items-center gap-2 text-sm text-cream/60">
                      <Clock className="h-4 w-4 text-mint" aria-hidden="true" />
                      Opening hours
                    </dt>
                    <dd className="text-right text-sm font-bold">Open 24 hours</dd>
                  </div>
                  <div className="flex items-start justify-between gap-4">
                    <dt className="flex items-center gap-2 text-sm text-cream/60">
                      <MapPin className="h-4 w-4 text-mint" aria-hidden="true" />
                      Address
                    </dt>
                    <dd className="text-right text-sm font-bold">
                      {clinic.street}
                      <span className="block text-xs font-medium text-cream/55">Badda, Dhaka 1212</span>
                    </dd>
                  </div>
                  <div className="flex items-start justify-between gap-4">
                    <dt className="flex items-center gap-2 text-sm text-cream/60">
                      <Check className="h-4 w-4 text-mint" aria-hidden="true" />
                      Listed as
                    </dt>
                    <dd className="text-right text-sm font-bold">Dentist · Badda</dd>
                  </div>
                </dl>

                <p className="mt-8 rounded-2xl bg-cream/5 px-4 py-3 text-xs leading-relaxed text-cream/55">
                  Rating, review count and hours come from the clinic&rsquo;s public Google Maps
                  profile.
                </p>
              </div>
            </FadeIn>
          </div>
        </div>
      </div>
    </section>
  );
}
