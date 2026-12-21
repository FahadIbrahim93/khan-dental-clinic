import { useState, type FormEvent } from 'react';
import { CalendarCheck, CheckCircle2, MessageCircle, Phone } from 'lucide-react';
import { clinic, services, whatsappLink } from '@/data/clinic';
import { FadeIn } from '@/components/animations/FadeIn';
import { Button } from '@/components/ui/button';

const timeOptions = ['As soon as possible', 'Today', 'Tonight', 'Tomorrow', 'This week'];
const inputClass =
  'focus-ring w-full rounded-2xl border border-sand bg-cream/60 px-4 py-3 text-sm text-ink placeholder:text-ink/35 transition-colors focus:border-primary/50';
const labelClass = 'mb-1.5 block text-xs font-bold uppercase tracking-[0.14em] text-ink/60';

export function Booking() {
  const [sent, setSent] = useState(false);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const name = String(form.get('name') ?? '').trim();
    const phone = String(form.get('phone') ?? '').trim();
    const service = String(form.get('service') ?? '');
    const time = String(form.get('time') ?? '');
    const note = String(form.get('note') ?? '').trim();

    const lines = [
      `Assalamu alaikum. I would like to book an appointment at ${clinic.name} (${clinic.branch}).`,
      '',
      `Name: ${name}`,
      `Phone: ${phone}`,
      `Service: ${service}`,
      `Preferred time: ${time}`,
    ];
    if (note) lines.push(`Note: ${note}`);

    window.open(whatsappLink(lines.join('\n')), '_blank', 'noopener,noreferrer');
    setSent(true);
  };

  return (
    <section id="book" className="scroll-mt-24 bg-cream pb-20 lg:pb-28">
      <div className="container-x">
        <div className="grid overflow-hidden rounded-[2.5rem] border border-sand bg-white/60 lg:grid-cols-[0.9fr_1.1fr]">
          {/* Left panel */}
          <div className="relative flex flex-col justify-between overflow-hidden bg-primary p-8 text-cream sm:p-12">
            <div
              className="pointer-events-none absolute -bottom-24 -right-20 h-80 w-80 rounded-full bg-mint/20 blur-[90px]"
              aria-hidden="true"
            />
            <div className="relative">
              <span className="eyebrow text-mint/85">Book a visit</span>
              <h2 className="mt-4 font-display text-4xl font-semibold leading-[1.05] tracking-tight sm:text-5xl">
                Tell us when you want to come in.
              </h2>
              <p className="mt-5 max-w-md text-base leading-relaxed text-cream/75">
                Fill the short form and press send. WhatsApp opens with your message ready —
                the clinic replies with a confirmed time. No app or account needed.
              </p>
            </div>

            <div className="relative mt-12 space-y-4 text-sm">
              <p className="flex items-center gap-3">
                <Phone className="h-4 w-4 text-mint" aria-hidden="true" />
                Prefer to talk?{' '}
                <a href={clinic.phoneHref} className="font-bold underline decoration-mint/60 underline-offset-4 hover:text-mint">
                  {clinic.phoneDisplay}
                </a>
              </p>
              <p className="text-cream/65">
                Open 24 hours · {clinic.street}, Dhaka 1212
              </p>
            </div>
          </div>

          {/* Form */}
          <FadeIn className="p-8 sm:p-12">
            <form onSubmit={handleSubmit} className="space-y-5">
              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label htmlFor="name" className={labelClass}>
                    Your name
                  </label>
                  <input id="name" name="name" required autoComplete="name" placeholder="e.g. Rahim Ahmed" className={inputClass} />
                </div>
                <div>
                  <label htmlFor="phone" className={labelClass}>
                    WhatsApp number
                  </label>
                  <input
                    id="phone"
                    name="phone"
                    type="tel"
                    required
                    autoComplete="tel"
                    inputMode="tel"
                    placeholder="e.g. 01712-345678"
                    className={inputClass}
                  />
                </div>
              </div>

              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label htmlFor="service" className={labelClass}>
                    What do you need?
                  </label>
                  <select id="service" name="service" className={inputClass} defaultValue={services[0].title}>
                    {services.map((service) => (
                      <option key={service.title} value={service.title}>
                        {service.title}
                      </option>
                    ))}
                    <option value="Not sure — please advise">Not sure — please advise</option>
                  </select>
                </div>
                <div>
                  <label htmlFor="time" className={labelClass}>
                    Preferred time
                  </label>
                  <select id="time" name="time" className={inputClass} defaultValue={timeOptions[0]}>
                    {timeOptions.map((time) => (
                      <option key={time} value={time}>
                        {time}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div>
                <label htmlFor="note" className={labelClass}>
                  Anything we should know? <span className="normal-case tracking-normal text-ink/40">(optional)</span>
                </label>
                <textarea
                  id="note"
                  name="note"
                  rows={3}
                  placeholder="e.g. Lower right tooth hurts since yesterday."
                  className={`${inputClass} resize-none`}
                />
              </div>

              <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
                <Button type="submit" size="lg" className="w-full sm:w-auto">
                  <MessageCircle className="h-5 w-5" aria-hidden="true" />
                  Send on WhatsApp
                </Button>
                <Button href={clinic.phoneHref} variant="outline" size="lg" className="w-full sm:w-auto">
                  <Phone className="h-4 w-4" aria-hidden="true" />
                  Call instead
                </Button>
              </div>

              <p className="flex items-center gap-2 text-xs text-ink/50">
                <CalendarCheck className="h-4 w-4 text-primary" aria-hidden="true" />
                Nothing is sent until you press send inside WhatsApp.
              </p>

              {sent && (
                <p
                  role="status"
                  className="flex items-start gap-2 rounded-2xl bg-mint px-4 py-3 text-sm font-medium text-ink"
                >
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-primary" aria-hidden="true" />
                  WhatsApp opened in a new tab. Press send there to finish your booking.
                </p>
              )}
            </form>
          </FadeIn>
        </div>
      </div>
    </section>
  );
}
