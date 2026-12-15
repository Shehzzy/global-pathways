import { useId } from 'react';
import { MapPin, Phone, Mail, Clock, Send, Loader2, AlertCircle, Navigation } from 'lucide-react';
import Section from '../ui/Section';
import Reveal from '../ui/Reveal';
import Button from '../ui/Button';
import SocialIcon from '../ui/SocialIcon';
import FormResult from '../ui/FormResult';
import FormField, { inputClass } from '../ui/FormField';
import { useForm } from '../../hooks/useForm';
import { validateContact } from '../../lib/validators';
import { sendContactMessage, isDemoMode } from '../../lib/api';
import { whatsappLink } from '../../lib/whatsapp';
import { contact, socials } from '../../data/site';

const initial = { name: '', email: '', phone: '', subject: '', message: '' };

function ContactForm() {
  const uid = useId();
  const form = useForm({ initial, validate: validateContact, onSubmit: sendContactMessage });
  const err = form.errorFor;
  const f = (name) => ({ ...form.field(name, uid), className: inputClass(err(name)) });

  if (form.status === 'success') {
    return (
      <FormResult
        result={form.result}
        liveTitle="Message sent"
        liveText="Thank you for getting in touch. Our team will reply within one working day."
        whatsappHref={whatsappLink(`Hello Global Pathways. ${form.values.subject}: ${form.values.message}`)}
        onReset={form.reset}
        resetLabel="Send another message"
      />
    );
  }

  return (
    <form noValidate onSubmit={(e) => form.handleSubmit(e, uid)} className="grid gap-5 sm:grid-cols-2">
      <h2 className="font-display text-2xl font-bold text-navy sm:col-span-2">Send us a message</h2>
      {isDemoMode && (
        <p className="rounded-xl bg-gold-soft px-4 py-3 text-sm sm:col-span-2">
          <strong>Demo mode:</strong> messages are validated but not sent until the contact API is connected.
        </p>
      )}
      <FormField id={`${uid}name`} label="Name" error={err('name')} required>
        <input type="text" autoComplete="name" placeholder="Your name" {...f('name')} />
      </FormField>
      <FormField id={`${uid}email`} label="Email" error={err('email')} required>
        <input type="email" autoComplete="email" placeholder="you@example.com" {...f('email')} />
      </FormField>
      <FormField id={`${uid}phone`} label="Phone" error={err('phone')}>
        <input type="tel" autoComplete="tel" inputMode="tel" placeholder="+92 300 1234567" {...f('phone')} />
      </FormField>
      <FormField id={`${uid}subject`} label="Subject" error={err('subject')} required>
        <input type="text" placeholder="How can we help?" {...f('subject')} />
      </FormField>
      <FormField id={`${uid}message`} label="Message" error={err('message')} required className="sm:col-span-2">
        <textarea rows={5} placeholder="Write your message…" {...f('message')} />
      </FormField>
      {form.status === 'error' && (
        <p role="alert" className="flex items-center gap-2 rounded-xl bg-red-50 p-4 text-sm font-medium text-red-700 sm:col-span-2">
          <AlertCircle className="size-5 shrink-0" aria-hidden="true" />
          Your message could not be sent. Please try again or use WhatsApp.
        </p>
      )}
      <div className="sm:col-span-2">
        <Button type="submit" size="lg" disabled={form.status === 'submitting'} className="w-full sm:w-auto">
          {form.status === 'submitting' ? (
            <>
              <Loader2 className="size-5 animate-spin" aria-hidden="true" /> Sending…
            </>
          ) : (
            <>
              Send message <Send className="size-4" aria-hidden="true" />
            </>
          )}
        </Button>
      </div>
    </form>
  );
}

export default function ContactSection() {
  const mapSrc = `https://www.google.com/maps?q=${encodeURIComponent(contact.mapQuery)}&output=embed`;
  const directions = `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(contact.mapQuery)}`;
  const rows = [
    { icon: MapPin, title: 'Office address', body: <address className="not-italic">{contact.address}</address> },
    {
      icon: Phone,
      title: 'Phone',
      body: (
        <a href={contact.phoneHref} className="hover:text-royal">
          {contact.phone}
        </a>
      ),
    },
    {
      icon: Mail,
      title: 'Email',
      body: (
        <a href={`mailto:${contact.email}`} className="break-all hover:text-royal">
          {contact.email}
        </a>
      ),
    },
    {
      icon: Clock,
      title: 'Office hours',
      body: (
        <dl>
          {contact.hours.map((h) => (
            <div key={h.days} className="flex flex-wrap gap-x-2">
              <dt className="text-muted">{h.days}:</dt>
              <dd>{h.time}</dd>
            </div>
          ))}
        </dl>
      ),
    },
  ];

  return (
    <Section aria-label="Contact details and form" containerClassName="grid gap-8 lg:grid-cols-[0.85fr_1.15fr]">
      <div className="space-y-6">
        <Reveal as="ul" className="space-y-5 rounded-3xl border border-line p-7">
          {rows.map(({ icon: Icon, title, body }) => (
            <li key={title} className="flex gap-4">
              <span className="grid size-11 shrink-0 place-items-center rounded-xl bg-sky text-royal">
                <Icon className="size-5" aria-hidden="true" />
              </span>
              <div>
                <h3 className="text-xs font-semibold tracking-wide text-muted uppercase">{title}</h3>
                <div className="mt-1 font-medium text-ink">{body}</div>
              </div>
            </li>
          ))}
        </Reveal>

        <Reveal delay={100} className="flex flex-wrap items-center gap-3">
          <Button href={whatsappLink()} target="_blank" rel="noopener noreferrer" className="!bg-[#25D366] hover:!bg-[#1eb457]">
            <SocialIcon name="WhatsApp" /> Chat on WhatsApp
          </Button>
          <ul className="flex gap-2" aria-label="Social media">
            {socials.map((s) => (
              <li key={s.name}>
                <a
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`Global Pathways on ${s.name} (opens in a new tab)`}
                  className="grid size-12 place-items-center rounded-full border border-line text-navy transition hover:border-royal hover:bg-royal hover:text-white focus-visible:outline-3 focus-visible:outline-gold"
                >
                  <SocialIcon name={s.name} />
                </a>
              </li>
            ))}
          </ul>
        </Reveal>

        <Reveal delay={150} className="relative min-h-[320px] overflow-hidden rounded-3xl border border-line">
          <iframe title={`Map showing ${contact.address}`} src={mapSrc} loading="lazy" referrerPolicy="no-referrer-when-downgrade" className="absolute inset-0 size-full" />
          <a
            href={directions}
            target="_blank"
            rel="noopener noreferrer"
            className="absolute bottom-4 left-4 inline-flex items-center gap-2 rounded-full bg-white px-4 py-2.5 text-sm font-bold text-royal shadow-card hover:bg-royal hover:text-white"
          >
            <Navigation className="size-4" aria-hidden="true" /> Get directions
          </a>
        </Reveal>
      </div>

      <Reveal delay={100} className="rounded-[2rem] bg-mist p-6 sm:p-10">
        <ContactForm />
      </Reveal>
    </Section>
  );
}
