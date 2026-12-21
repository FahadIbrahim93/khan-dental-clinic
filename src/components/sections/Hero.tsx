import { motion } from 'framer-motion';
import { ArrowRight, Clock, MapPin, MessageCircle, Phone, ShieldCheck, Star } from 'lucide-react';
import { clinic, whatsappLink } from '@/data/clinic';
import { Button } from '@/components/ui/button';

const defaultWaText = `Assalamu alaikum. I found ${clinic.name} (${clinic.branch}) on Google. I would like to book an appointment.`;

const stats = [
  { value: clinic.rating, label: 'Google rating', sub: `${clinic.reviews} reviews` },
  { value: '24/7', label: 'Open every day', sub: 'Including holidays' },
  { value: 'Badda', label: 'Dhaka 1212', sub: 'Near Gulshan border' },
];

export function Hero() {
  return (
    <section id="top" className="relative overflow-hidden bg-cream pb-20 pt-12 lg:pb-28 lg:pt-16">
      {/* Soft background tint */}
      <div
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top_left,rgba(11,107,91,0.10),transparent_55%),radial-gradient(ellipse_at_bottom_right,rgba(201,150,63,0.10),transparent_50%)]"
        aria-hidden="true"
      />

      <div className="container-x relative grid items-center gap-14 lg:grid-cols-[1.05fr_0.95fr] lg:gap-16">
        {/* Left copy */}
        <div>
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
            className="inline-flex items-center gap-2 rounded-full border border-primary/20 bg-mint/60 px-4 py-1.5"
          >
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-primary opacity-60" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-primary" />
            </span>
            <span className="eyebrow text-primary">
              Open 24 hours · {clinic.area}
            </span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
            className="mt-6 font-display text-[2.65rem] font-semibold leading-[1.02] tracking-tight text-ink sm:text-6xl xl:text-7xl"
          >
            Dental care that fits your schedule —{' '}
            <span className="italic text-primary">open 24 hours.</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.25 }}
            className="mt-6 max-w-xl text-lg leading-relaxed text-ink/70"
          >
            From a routine check-up to a midnight toothache, {clinic.name} in Badda is ready
            when you need us. Walk in, call, or send a WhatsApp message — we will find you a slot.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.35 }}
            className="mt-9 flex flex-wrap items-center gap-4"
          >
            <Button href={whatsappLink(defaultWaText)} external size="lg" className="group">
              <MessageCircle className="h-5 w-5" aria-hidden="true" />
              Book on WhatsApp
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
            </Button>
            <Button href={clinic.phoneHref} variant="outline" size="lg">
              <Phone className="h-4 w-4" aria-hidden="true" />
              {clinic.phoneDisplay}
            </Button>
          </motion.div>

          {/* Stats */}
          <motion.dl
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 0.55 }}
            className="mt-12 grid grid-cols-3 gap-6 border-t border-sand pt-8"
          >
            {stats.map((stat) => (
              <div key={stat.label}>
                <dt className="sr-only">{stat.label}</dt>
                <dd className="font-display text-3xl font-semibold leading-none text-ink sm:text-4xl">
                  {stat.value}
                </dd>
                <dd className="mt-2 text-xs font-bold uppercase tracking-[0.14em] text-primary">
                  {stat.label}
                </dd>
                <dd className="mt-1 text-xs text-ink/55">{stat.sub}</dd>
              </div>
            ))}
          </motion.dl>
        </div>

        {/* Right visual */}
        <motion.div
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
          className="relative"
        >
          <div className="relative overflow-hidden rounded-[2.25rem] border border-sand bg-mint shadow-[0_40px_80px_-40px_rgba(6,48,43,0.45)]">
            <picture>
              <source
                type="image/webp"
                srcSet="/images/hero-clinic-640.webp 640w, /images/hero-clinic-960.webp 960w, /images/hero-clinic-1184.webp 1184w"
                sizes="(min-width: 1024px) 42vw, 100vw"
              />
              <img
                src="/images/hero-clinic-1184.jpg"
                srcSet="/images/hero-clinic-640.jpg 640w, /images/hero-clinic-960.jpg 960w, /images/hero-clinic-1184.jpg 1184w"
                sizes="(min-width: 1024px) 42vw, 100vw"
                alt="Calm, modern dental treatment room at Khan Dental Clinic, Badda"
                width={1184}
                height={880}
                loading="eager"
                fetchPriority="high"
                decoding="async"
                className="h-[420px] w-full object-cover sm:h-[520px]"
              />
            </picture>
            <div className="absolute inset-0 bg-gradient-to-t from-ink/45 via-transparent to-transparent" aria-hidden="true" />

            {/* Rating chip */}
            <div className="absolute left-5 top-5 flex items-center gap-2 rounded-full bg-cream/95 px-4 py-2 shadow-lg backdrop-blur">
              <Star className="h-4 w-4 fill-gold text-gold" aria-hidden="true" />
              <span className="text-sm font-bold text-ink">{clinic.rating}</span>
              <span className="text-xs text-ink/60">· {clinic.reviews} Google reviews</span>
            </div>

            {/* Bottom card */}
            <div className="absolute inset-x-4 bottom-4 rounded-2xl bg-cream/95 p-5 shadow-xl backdrop-blur sm:inset-x-6 sm:bottom-6">
              <div className="flex items-start gap-4">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-primary text-cream">
                  <Clock className="h-5 w-5" aria-hidden="true" />
                </span>
                <div className="min-w-0">
                  <p className="font-display text-lg font-semibold leading-tight text-ink">
                    Open now — and all night.
                  </p>
                  <p className="mt-1 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-ink/65">
                    <span className="inline-flex items-center gap-1">
                      <MapPin className="h-3.5 w-3.5 text-primary" aria-hidden="true" />
                      {clinic.street}
                    </span>
                    <span className="inline-flex items-center gap-1">
                      <ShieldCheck className="h-3.5 w-3.5 text-primary" aria-hidden="true" />
                      Emergency walk-ins welcome
                    </span>
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Decorative ring */}
          <div
            className="pointer-events-none absolute -right-10 -top-10 -z-10 h-44 w-44 rounded-full border border-primary/15"
            aria-hidden="true"
          />
        </motion.div>
      </div>
    </section>
  );
}
