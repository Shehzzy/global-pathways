import { useEffect, useId } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { Loader2, AlertCircle, CalendarCheck, Clock, Video, ShieldCheck } from 'lucide-react';
import Container from '../ui/Container';
import SectionTitle from '../ui/SectionTitle';
import Reveal from '../ui/Reveal';
import Button from '../ui/Button';
import FormResult from '../ui/FormResult';
import FormField, { inputClass, SELECT_ARROW } from '../ui/FormField';
import { useForm } from '../../hooks/useForm';
import { validateConsultation, todayLocal } from '../../lib/validators';
import { requestConsultation, isDemoMode } from '../../lib/api';
import { whatsappLink, consultationMessage } from '../../lib/whatsapp';
import { countries, educationLevels, degreeLevels, intakes } from '../../data/options';

const initial = { fullName: '', email: '', phone: '', destination: '', educationLevel: '', degree: '', intake: '', date: '', message: '' };

/**
 * Free consultation request form. Reads optional ?destination=, ?degree= and
 * ?program= query params so CTAs across the site can pre-fill it.
 */
export default function ConsultationSection({ id = 'consultation' }) {
  const uid = useId();
  const [params] = useSearchParams();
  const form = useForm({ initial, validate: validateConsultation, onSubmit: requestConsultation });
  const err = form.errorFor;
  const f = (name) => ({ ...form.field(name, uid), className: inputClass(err(name)) });
  const select = (name) => ({ ...f(name), style: SELECT_ARROW, className: `${inputClass(err(name))} cursor-pointer appearance-none pr-11` });

  // Pre-fill from query string (e.g. /consultation?destination=Canada&program=…)
  const qDest = params.get('destination') || '';
  const qDegree = params.get('degree') || '';
  const qProgram = params.get('program') || '';
  useEffect(() => {
    const preset = {};
    if (qDest) preset.destination = qDest;
    if (qDegree) preset.degree = qDegree;
    if (qProgram) preset.message = `I'm interested in: ${qProgram}`;
    if (Object.keys(preset).length) form.patch(preset);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [qDest, qDegree, qProgram]);

  const destOptions = countries.includes(form.values.destination) || !form.values.destination ? countries : [form.values.destination, ...countries];

  return (
    <section id={id} aria-labelledby={`${uid}title`} className="relative isolate overflow-hidden bg-navy py-20 text-white md:py-28">
      <div aria-hidden="true" className="map-dots absolute inset-0 -z-10 text-white/[0.08]" />
      <div aria-hidden="true" className="absolute -bottom-40 -left-40 -z-10 size-[28rem] rounded-full bg-royal/40 blur-3xl" />
      <Container className="grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
        <div>
          <SectionTitle
            id={`${uid}title`}
            light
            eyebrow="Free consultation"
            title="Let’s plan your future together."
            accent="together."
            intro="Tell us about your goals and a consultant will contact you to arrange a free 30-minute session in person, by phone or online."
          />
          <Reveal as="ul" delay={200} className="mt-10 space-y-5">
            {[
              { icon: Clock, t: '30-minute one-to-one session', d: 'Focused on your profile, budget and timeline.' },
              { icon: Video, t: 'In person, phone or video', d: 'Whatever is most convenient for you.' },
              { icon: ShieldCheck, t: 'No obligation, no pressure', d: 'Honest advice, even if you decide not to apply.' },
            ].map(({ icon: Icon, t, d }) => (
              <li key={t} className="flex gap-4">
                <span className="grid size-12 shrink-0 place-items-center rounded-2xl bg-gold/15 text-gold">
                  <Icon className="size-6" aria-hidden="true" />
                </span>
                <span>
                  <span className="block font-display font-bold">{t}</span>
                  <span className="text-white/65">{d}</span>
                </span>
              </li>
            ))}
          </Reveal>
        </div>

        <Reveal delay={150} className="rounded-[2rem] bg-white p-6 text-ink shadow-lift sm:p-10">
          {form.status === 'success' ? (
            <FormResult
              result={form.result}
              liveTitle="Consultation request received"
              liveText="Thank you. This is a request, not a confirmed appointment yet. A consultant will contact you within one working day to confirm a time."
              whatsappHref={whatsappLink(consultationMessage(form.values))}
              onReset={form.reset}
              resetLabel="Make another request"
            />
          ) : (
            <form noValidate onSubmit={(e) => form.handleSubmit(e, uid)} className="grid gap-5 sm:grid-cols-2">
              <div className="flex items-center gap-3 sm:col-span-2">
                <CalendarCheck className="size-6 text-royal" aria-hidden="true" />
                <h3 className="font-display text-xl font-bold text-navy">Book your free consultation</h3>
              </div>
              {isDemoMode && (
                <p className="rounded-xl bg-gold-soft px-4 py-3 text-sm text-ink sm:col-span-2">
                  <strong>Demo mode:</strong> this form validates your details but is not yet connected to a booking backend, so requests are not sent.
                </p>
              )}
              <FormField id={`${uid}fullName`} label="Full name" error={err('fullName')} required className="sm:col-span-2">
                <input type="text" autoComplete="name" placeholder="Your full name" {...f('fullName')} />
              </FormField>
              <FormField id={`${uid}email`} label="Email address" error={err('email')} required>
                <input type="email" autoComplete="email" placeholder="you@example.com" {...f('email')} />
              </FormField>
              <FormField id={`${uid}phone`} label="Phone number" error={err('phone')} required>
                <input type="tel" autoComplete="tel" inputMode="tel" placeholder="+92 300 1234567" {...f('phone')} />
              </FormField>
              <FormField id={`${uid}destination`} label="Preferred destination" error={err('destination')} required>
                <select {...select('destination')}>
                  <option value="">Select a country</option>
                  {destOptions.map((c) => (
                    <option key={c}>{c}</option>
                  ))}
                  <option>Not sure yet</option>
                </select>
              </FormField>
              <FormField id={`${uid}educationLevel`} label="Current education level" error={err('educationLevel')} required>
                <select {...select('educationLevel')}>
                  <option value="">Select level</option>
                  {educationLevels.map((c) => (
                    <option key={c}>{c}</option>
                  ))}
                </select>
              </FormField>
              <FormField id={`${uid}degree`} label="Intended degree" error={err('degree')} required>
                <select {...select('degree')}>
                  <option value="">Select degree</option>
                  {degreeLevels.map((c) => (
                    <option key={c}>{c}</option>
                  ))}
                </select>
              </FormField>
              <FormField id={`${uid}intake`} label="Preferred intake" error={err('intake')} required>
                <select {...select('intake')}>
                  <option value="">Select intake</option>
                  {intakes.map((c) => (
                    <option key={c}>{c}</option>
                  ))}
                  <option>Not sure yet</option>
                </select>
              </FormField>
              <FormField id={`${uid}date`} label="Preferred consultation date" error={err('date')} required className="sm:col-span-2">
                <input type="date" min={todayLocal()} {...f('date')} />
              </FormField>
              <FormField id={`${uid}message`} label="Additional message" error={err('message')} className="sm:col-span-2">
                <textarea rows={4} maxLength={1000} placeholder="Grades, test scores, budget or questions…" {...f('message')} />
              </FormField>

              {form.status === 'error' && (
                <p role="alert" className="flex items-center gap-2 rounded-xl bg-red-50 p-4 text-sm font-medium text-red-700 sm:col-span-2">
                  <AlertCircle className="size-5 shrink-0" aria-hidden="true" />
                  We couldn’t send your request. Please try again or message us on WhatsApp.
                </p>
              )}

              <div className="sm:col-span-2">
                <Button type="submit" variant="gold" size="lg" className="w-full" disabled={form.status === 'submitting'}>
                  {form.status === 'submitting' ? (
                    <>
                      <Loader2 className="size-5 animate-spin" aria-hidden="true" /> Sending request…
                    </>
                  ) : (
                    'Book my free consultation'
                  )}
                </Button>
                <p className="mt-3 text-center text-xs text-muted">
                  We’ll use your details only to respond to this request. See our{' '}
                  <Link to="/privacy-policy" className="text-royal underline">
                    Privacy Policy
                  </Link>
                  .
                </p>
              </div>
            </form>
          )}
        </Reveal>
      </Container>
    </section>
  );
}
