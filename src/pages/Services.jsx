import { CheckCircle2 } from 'lucide-react';
import PageHeader from '../components/ui/PageHeader';
import Section from '../components/ui/Section';
import Reveal from '../components/ui/Reveal';
import Button from '../components/ui/Button';
import HowItWorks from '../components/sections/HowItWorks';
import CTABanner from '../components/sections/CTABanner';
import { services } from '../data/services';
import { usePageTitle } from '../hooks/usePageTitle';

export default function Services() {
  usePageTitle('Services');
  return (
    <>
      <PageHeader
        title="Our services"
        intro="Every step of your study abroad journey, simplified. Choose individual services or end-to-end support."
        image="photo-1522202176988-66273c2fd55f"
        crumbs={[{ label: 'Services' }]}
      />

      {/* Jump links */}
      <nav aria-label="Services" className="sticky top-[68px] z-30 border-b border-line bg-white/95 backdrop-blur">
        <ul className="no-scrollbar mx-auto flex max-w-7xl gap-1 overflow-x-auto px-5 py-3 sm:px-8">
          {services.map((s) => (
            <li key={s.id} className="shrink-0">
              <a href={`#${s.id}`} className="block rounded-full px-4 py-2 text-sm font-semibold text-ink transition hover:bg-sky hover:text-royal">
                {s.title}
              </a>
            </li>
          ))}
        </ul>
      </nav>

      <Section aria-label="Service details" containerClassName="space-y-6">
        {services.map((s, i) => {
          const Icon = s.icon;
          return (
            <Reveal
              as="article"
              key={s.id}
              id={s.id}
              aria-labelledby={`${s.id}-title`}
              className="grid scroll-mt-36 gap-8 rounded-[2rem] border border-line p-7 transition hover:shadow-card sm:p-10 lg:grid-cols-[auto_1fr_auto] lg:items-center"
            >
              <span className={`grid size-20 place-items-center rounded-3xl ${i % 2 ? 'bg-gold text-navy' : 'bg-navy text-gold'}`}>
                <Icon className="size-10" aria-hidden="true" />
              </span>
              <div>
                <h2 id={`${s.id}-title`} className="font-display text-2xl font-bold text-navy">
                  {s.title}
                </h2>
                <p className="mt-2 text-lg text-muted">{s.short}</p>
                <ul className="mt-5 grid gap-2.5 md:grid-cols-3">
                  {s.details.map((d) => (
                    <li key={d} className="flex gap-2 text-ink">
                      <CheckCircle2 className="mt-0.5 size-5 shrink-0 text-royal" aria-hidden="true" />
                      {d}
                    </li>
                  ))}
                </ul>
              </div>
              <Button to={`/consultation?${new URLSearchParams({ program: `Service: ${s.title}` })}`} variant="outline" className="justify-self-start">
                Ask about this
              </Button>
            </Reveal>
          );
        })}
      </Section>
      <HowItWorks />
      <CTABanner />
    </>
  );
}
