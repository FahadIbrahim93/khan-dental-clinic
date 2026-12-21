import { ArrowUpRight, Clock, MapPin, MessageCircle, ShieldCheck, Star } from 'lucide-react';
import { clinic, whatsappLink } from '@/data/clinic';
import { FadeIn } from '@/components/animations/FadeIn';
import { Button } from '@/components/ui/button';

const proofPoints = [
  {
    icon: Star,
    title: `${clinic.rating} out of 5 stars`,
    text: `From ${clinic.reviews} verified reviews on the clinic's Google Maps listing.`,
  },
  {
    icon: Clock,
    title: 'Open 24 hours, every day',
    text: 'Early morning, late night, weekends and public holidays included.',
  },
  {
    icon: MapPin,
    title: 'Easy to reach in Badda',
    text: `${clinic.street} — a short ride from Gulshan, Banani and Rampura.`,
  },
  {
    icon: ShieldCheck,
    title: 'Emergency appointments',
    text: 'Severe pain or swelling? Call the clinic line any time and come in the same day.',
  },
];

export function Reviews() {
  return (
    <section id="reviews" className="scroll-mt-24 bg-cream py-20 lg:py-28">
      <div className="container-x">
        <div className="grid gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-20">
          {/* Left: big rating card */}
          <FadeIn>
            <span className="eyebrow text-primary">Patient trust</span>
            <h2 className="mt-4 font-display text-4xl font-semibold leading-[1.05] tracking-tight text-ink sm:text-5xl">
              Rated <span className="italic text-primary">4.9</span> by 437 patients on Google.
            </h2>
            <p className="mt-5 text-lg leading-relaxed text-ink/70">
              Badda has trusted this clinic with its smiles. Here is what that looks like in
              numbers — no made-up testimonials.
            </p>

            <div className="mt-9 rounded-3xl border border-sand bg-white/70 p-7">
              <div className="flex items-center gap-5">
                <span className="font-display text-6xl font-semibold leading-none text-ink">
                  {clinic.rating}
                </span>
                <div>
                  <div className="flex items-center gap-1" aria-label={`${clinic.rating} out of 5 stars`}>
                    {Array.from({ length: 5 }).map((_, i) => (
                      <Star key={i} className="h-4 w-4 fill-gold text-gold" aria-hidden="true" />
                    ))}
                  </div>
                  <p className="mt-1 text-sm text-ink/60">
                    Based on {clinic.reviews} Google reviews
                  </p>
                </div>
              </div>

              <div className="mt-6 flex flex-wrap items-center gap-3">
                <Button href={clinic.mapsUrl} external variant="outline">
                  Read reviews on Google
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </Button>
                <Button
                  href={whatsappLink(`Assalamu alaikum. I would like to book an appointment at ${clinic.name} (${clinic.branch}).`)}
                  external
                >
                  <MessageCircle className="h-4 w-4" aria-hidden="true" />
                  Book a visit
                </Button>
              </div>
            </div>
          </FadeIn>

          {/* Right: proof points */}
          <div className="grid gap-4 sm:grid-cols-2">
            {proofPoints.map((point, index) => (
              <FadeIn key={point.title} delay={0.06 * index}>
                <div className="flex h-full flex-col rounded-3xl border border-sand bg-white/70 p-6">
                  <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-mint text-primary">
                    <point.icon className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <h3 className="mt-5 font-display text-xl font-semibold tracking-tight text-ink">
                    {point.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-ink/65">{point.text}</p>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
