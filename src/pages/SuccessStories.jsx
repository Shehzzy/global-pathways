import { useMemo, useState } from 'react';
import PageHeader from '../components/ui/PageHeader';
import Section from '../components/ui/Section';
import Reveal from '../components/ui/Reveal';
import Flag from '../components/ui/Flag';
import VerifyNotice from '../components/ui/VerifyNotice';
import TestimonialCard from '../components/cards/TestimonialCard';
import SuccessCarousel from '../components/sections/SuccessCarousel';
import CTABanner from '../components/sections/CTABanner';
import { testimonials } from '../data/testimonials';
import { usePageTitle } from '../hooks/usePageTitle';

export default function SuccessStories() {
  usePageTitle('Success Stories');
  const countries = useMemo(() => ['All', ...new Set(testimonials.map((t) => t.country))], []);
  const [country, setCountry] = useState('All');
  const list = country === 'All' ? testimonials : testimonials.filter((t) => t.country === country);

  return (
    <>
      <PageHeader
        title="Success stories"
        intro="From dreams to international destinations: stories from students who started their journey with us."
        image="photo-1523050854058-8df90110c9f1"
        crumbs={[{ label: 'Success Stories' }]}
      />
      <SuccessCarousel showLink={false} />

      <Section aria-labelledby="all-stories" className="bg-mist">
        <h2 id="all-stories" className="font-display text-3xl font-bold text-navy uppercase">
          Stories by destination
        </h2>
        <div role="group" aria-label="Filter stories by country" className="no-scrollbar -mx-5 mt-8 flex gap-2 overflow-x-auto px-5">
          {countries.map((c) => {
            const t = testimonials.find((x) => x.country === c);
            return (
              <button
                key={c}
                type="button"
                aria-pressed={country === c}
                onClick={() => setCountry(c)}
                className={`flex shrink-0 items-center gap-2 rounded-full px-4 py-2.5 text-sm font-semibold transition focus-visible:outline-3 focus-visible:outline-gold ${
                  country === c ? 'bg-navy text-white' : 'bg-white text-ink hover:text-royal'
                }`}
              >
                {t && <Flag code={t.code} className="h-3.5 w-5" />}
                {c}
              </button>
            );
          })}
        </div>
        <ul key={country} className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {list.map((t, i) => (
            <Reveal as="li" key={t.name} delay={(i % 3) * 80}>
              <TestimonialCard item={t} />
            </Reveal>
          ))}
        </ul>
        <VerifyNotice className="mt-10">
          These are illustrative sample stories for demonstration. On the live website, publish only genuine testimonials and verified placements with each student’s written consent.
        </VerifyNotice>
      </Section>
      <CTABanner title="Your success story starts here." />
    </>
  );
}
