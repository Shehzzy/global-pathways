import { useId } from 'react';
import { Link } from 'react-router-dom';
import { MapPin, Phone, Mail, Clock, Send, Loader2, CheckCircle2, AlertTriangle } from 'lucide-react';
import Container from '../ui/Container';
import Logo from '../ui/Logo';
import SocialIcon from '../ui/SocialIcon';
import { company, navLinks, contact, socials } from '../../data/site';
import { destinations } from '../../data/destinations';
import { services } from '../../data/services';
import { useForm } from '../../hooks/useForm';
import { validateNewsletter } from '../../lib/validators';
import { subscribeNewsletter } from '../../lib/api';
import { whatsappLink } from '../../lib/whatsapp';

function Newsletter() {
  const uid = useId();
  const form = useForm({ initial: { email: '' }, validate: validateNewsletter, onSubmit: (v) => subscribeNewsletter(v.email) });
  const err = form.errorFor('email');

  if (form.status === 'success') {
    const demo = form.result?.demo;
    return (
      <p role="status" className="flex items-start gap-2 rounded-xl bg-white/10 p-4 text-sm">
        {demo ? <AlertTriangle className="size-5 shrink-0 text-gold" aria-hidden="true" /> : <CheckCircle2 className="size-5 shrink-0 text-gold" aria-hidden="true" />}
        {demo ? 'Demo mode: newsletter sign-up is not connected yet, so your email was not saved.' : 'Thanks for subscribing! Please check your inbox to confirm.'}
      </p>
    );
  }

  return (
    <form noValidate onSubmit={(e) => form.handleSubmit(e, uid)}>
      <label htmlFor={`${uid}email`} className="sr-only">
        Email address
      </label>
      <div className="flex rounded-full bg-white p-1.5 focus-within:ring-4 focus-within:ring-gold/40">
        <input
          type="email"
          autoComplete="email"
          placeholder="Your email address"
          {...form.field('email', uid)}
          className="min-w-0 flex-1 rounded-full bg-transparent px-4 text-base text-ink outline-none placeholder:text-muted/70"
        />
        <button
          type="submit"
          disabled={form.status === 'submitting'}
          aria-label="Subscribe to newsletter"
          className="grid size-11 shrink-0 place-items-center rounded-full bg-gold text-navy transition hover:bg-royal hover:text-white disabled:opacity-60"
        >
          {form.status === 'submitting' ? <Loader2 className="size-5 animate-spin" aria-hidden="true" /> : <Send className="size-5" aria-hidden="true" />}
        </button>
      </div>
      {err && (
        <p id={`${uid}email-error`} className="mt-2 text-sm text-gold">
          {err}
        </p>
      )}
      {form.status === 'error' && (
        <p role="alert" className="mt-2 text-sm text-gold">
          Subscription failed. Please try again.
        </p>
      )}
    </form>
  );
}

export default function Footer() {
  const year = new Date().getFullYear();
  const h = 'font-display text-sm font-bold tracking-[0.15em] text-white uppercase';
  const a = 'text-white/65 transition-colors hover:text-gold';

  return (
    <footer className="relative isolate overflow-hidden bg-navy-deep text-white">
      <div aria-hidden="true" className="map-dots absolute inset-0 -z-10 text-white/[0.06]" />
      <Container className="py-16 md:py-20">
        <div className="grid items-center gap-8 border-b border-white/10 pb-14 lg:grid-cols-[1.2fr_1fr]">
          <div>
            <h2 className="font-display text-2xl font-bold sm:text-3xl">
              Study abroad insights, <span className="text-gold">straight to your inbox.</span>
            </h2>
            <p className="mt-2 text-white/65">Deadlines, scholarships and guides, once a month. Unsubscribe any time.</p>
          </div>
          <Newsletter />
        </div>

        <div className="mt-14 grid gap-12 sm:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1fr_1.3fr]">
          <div>
            <Logo light />
            <p className="mt-6 max-w-xs leading-relaxed text-white/65">{company.description}</p>
            <ul className="mt-6 flex gap-2.5" aria-label="Social media">
              {[...socials, { name: 'WhatsApp', href: whatsappLink() }].map((s) => (
                <li key={s.name}>
                  <a
                    href={s.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`Global Pathways on ${s.name} (opens in a new tab)`}
                    className="grid size-10 place-items-center rounded-full border border-white/15 text-white/80 transition-all hover:-translate-y-0.5 hover:border-gold hover:bg-gold hover:text-navy focus-visible:outline-3 focus-visible:outline-gold"
                  >
                    <SocialIcon name={s.name} className="size-[18px]" />
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <nav aria-label="Footer">
            <h2 className={h}>Explore</h2>
            <ul className="mt-5 space-y-2.5">
              {[...navLinks, { to: '/blog', label: 'Blog & Resources' }, { to: '/consultation', label: 'Free Consultation' }].map((l) => (
                <li key={l.to}>
                  <Link to={l.to} className={a}>
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div>
            <h2 className={h}>Destinations</h2>
            <ul className="mt-5 space-y-2.5">
              {destinations.map((d) => (
                <li key={d.slug}>
                  <Link to={`/destinations/${d.slug}`} className={a}>
                    {d.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h2 className={h}>Services</h2>
            <ul className="mt-5 space-y-2.5">
              {services.map((s) => (
                <li key={s.id}>
                  <Link to={`/services#${s.id}`} className={a}>
                    {s.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h2 className={h}>Contact</h2>
            <ul className="mt-5 space-y-4 text-white/65">
              <li className="flex gap-3">
                <MapPin className="mt-0.5 size-5 shrink-0 text-gold" aria-hidden="true" />
                <address className="not-italic">{contact.address}</address>
              </li>
              <li className="flex gap-3">
                <Phone className="mt-0.5 size-5 shrink-0 text-gold" aria-hidden="true" />
                <a href={contact.phoneHref} className="hover:text-gold">
                  {contact.phone}
                </a>
              </li>
              <li className="flex gap-3">
                <Mail className="mt-0.5 size-5 shrink-0 text-gold" aria-hidden="true" />
                <a href={`mailto:${contact.email}`} className="break-all hover:text-gold">
                  {contact.email}
                </a>
              </li>
              <li className="flex gap-3">
                <Clock className="mt-0.5 size-5 shrink-0 text-gold" aria-hidden="true" />
                <span>
                  Mon–Fri 10 AM – 7 PM
                  <br />
                  Sat 11 AM – 4 PM
                </span>
              </li>
            </ul>
          </div>
        </div>
      </Container>

      <div className="border-t border-white/10">
        <Container className="flex flex-col items-center justify-between gap-4 py-6 text-sm text-white/55 md:flex-row">
          <p>
            © {year} {company.name}. All rights reserved. Independent consultancy; not affiliated with any government.
          </p>
          <ul className="flex gap-6">
            <li>
              <Link to="/privacy-policy" className="hover:text-gold">
                Privacy Policy
              </Link>
            </li>
            <li>
              <Link to="/terms" className="hover:text-gold">
                Terms &amp; Conditions
              </Link>
            </li>
          </ul>
        </Container>
      </div>
    </footer>
  );
}
