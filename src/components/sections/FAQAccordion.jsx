import { useId, useState } from 'react';
import { Plus, Globe2, MapPin } from 'lucide-react';
import Section from '../ui/Section';
import SectionTitle from '../ui/SectionTitle';
import Reveal from '../ui/Reveal';
import Button from '../ui/Button';
import { faqs } from '../../data/faqs';

function Item({ item, open, onToggle, id }) {
  return (
    <li className={`rounded-2xl border transition-colors duration-300 ${open ? 'border-royal/30 bg-white shadow-card' : 'border-line bg-white'}`}>
      <h3>
        <button
          type="button"
          id={`${id}-btn`}
          aria-expanded={open}
          aria-controls={`${id}-panel`}
          onClick={onToggle}
          className="flex w-full items-center justify-between gap-4 p-5 text-left font-display text-base font-semibold text-navy focus-visible:outline-3 focus-visible:outline-gold sm:p-6 sm:text-lg"
        >
          {item.q}
          <span className={`grid size-9 shrink-0 place-items-center rounded-full transition-all duration-300 ${open ? 'rotate-45 bg-gold text-navy' : 'bg-mist text-royal'}`}>
            <Plus className="size-5" aria-hidden="true" />
          </span>
        </button>
      </h3>
      <div id={`${id}-panel`} role="region" aria-labelledby={`${id}-btn`} hidden={!open} className="px-5 pb-6 sm:px-6">
        <p className="leading-relaxed text-muted">{item.a}</p>
        <p className={`mt-3 inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-semibold ${item.scope === 'general' ? 'bg-sky text-royal' : 'bg-gold-soft text-[#9a5b00]'}`}>
          {item.scope === 'general' ? <Globe2 className="size-3.5" aria-hidden="true" /> : <MapPin className="size-3.5" aria-hidden="true" />}
          {item.scope === 'general' ? 'General guidance' : 'Varies by country and institution'}
        </p>
      </div>
    </li>
  );
}

export default function FAQAccordion() {
  const uid = useId();
  const [open, setOpen] = useState(0);
  return (
    <Section aria-labelledby={`${uid}title`} className="bg-mist" containerClassName="grid gap-12 lg:grid-cols-[0.8fr_1.2fr]">
      <div>
        <SectionTitle id={`${uid}title`} eyebrow="FAQs" title="Questions students ask us most." accent="ask us most." />
        <Reveal as="p" delay={150} className="mt-5 text-lg leading-relaxed text-muted">
          Answers here are general guidance. Requirements differ by country, university and program, so we confirm the details for your situation during your consultation.
        </Reveal>
        <Reveal delay={200} className="mt-8">
          <Button to="/consultation" withArrow>
            Ask us anything
          </Button>
        </Reveal>
      </div>
      <ul className="space-y-3">
        {faqs.map((item, i) => (
          <Item key={item.q} id={`${uid}faq${i}`} item={item} open={open === i} onToggle={() => setOpen(open === i ? -1 : i)} />
        ))}
      </ul>
    </Section>
  );
}
