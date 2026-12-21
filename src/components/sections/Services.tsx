import { MessageCircle } from 'lucide-react';
import { services, whatsappLink } from '@/data/clinic';
import { FadeIn } from '@/components/animations/FadeIn';
import { Button } from '@/components/ui/button';

export function Services() {
  return (
    <section id="services" className="scroll-mt-24 bg-cream py-20 lg:py-28">
      <div className="container-x">
        <FadeIn className="max-w-3xl">
          <span className="eyebrow text-primary">What we do</span>
          <h2 className="mt-4 font-display text-4xl font-semibold leading-[1.05] tracking-tight text-ink sm:text-5xl">
            Everything your smile needs, <span className="italic text-primary">under one roof.</span>
          </h2>
          <p className="mt-5 max-w-2xl text-lg leading-relaxed text-ink/70">
            Six core treatments cover most visits. If you are not sure what you need, send a
            message on WhatsApp and the team will guide you.
          </p>
        </FadeIn>

        <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((service, index) => (
            <FadeIn key={service.title} delay={0.05 * index}>
              <article className="group flex h-full flex-col rounded-3xl border border-sand bg-white/70 p-7 transition-all duration-500 hover:-translate-y-1 hover:border-primary/25 hover:shadow-[0_30px_60px_-35px_rgba(11,107,91,0.5)]">
                <div className="flex items-center justify-between">
                  <span className="flex h-13 w-13 items-center justify-center rounded-2xl bg-mint p-3.5 text-primary transition-colors duration-500 group-hover:bg-primary group-hover:text-cream">
                    <service.icon className="h-6 w-6" aria-hidden="true" />
                  </span>
                  <span className="text-[10px] font-bold tracking-[0.25em] text-ink/25">
                    0{index + 1}
                  </span>
                </div>
                <h3 className="mt-6 font-display text-2xl font-semibold tracking-tight text-ink">
                  {service.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-ink/65">{service.description}</p>
              </article>
            </FadeIn>
          ))}
        </div>

        <FadeIn delay={0.1} className="mt-10 flex flex-col items-start justify-between gap-4 rounded-3xl bg-mint/70 px-7 py-6 sm:flex-row sm:items-center">
          <p className="text-sm font-medium text-ink/80">
            Not sure what you need? Describe your symptoms — we will tell you the next step.
          </p>
          <Button
            href={whatsappLink('Assalamu alaikum. I have a dental problem and would like to ask about treatment at Khan Dental Clinic (Badda).')}
            external
            className="shrink-0"
          >
            <MessageCircle className="h-4 w-4" aria-hidden="true" />
            Ask on WhatsApp
          </Button>
        </FadeIn>
      </div>
    </section>
  );
}
