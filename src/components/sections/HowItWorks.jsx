import Section from '../ui/Section';
import SectionTitle from '../ui/SectionTitle';
import Reveal from '../ui/Reveal';
import Button from '../ui/Button';
import { steps } from '../../data/site';

/** Vertical timeline on mobile, horizontal on desktop. */
export default function HowItWorks() {
  return (
    <Section aria-labelledby="how-title" className="overflow-hidden">
      <SectionTitle id="how-title" align="center" eyebrow="How it works" title="Your journey abroad in 5 simple steps." accent="5 simple steps." />

      <ol className="relative mt-16 grid gap-10 lg:grid-cols-5 lg:gap-6">
        {/* Connector: vertical on mobile, horizontal on desktop */}
        <span aria-hidden="true" className="absolute top-2 bottom-2 left-7 w-0.5 bg-gradient-to-b from-royal via-gold to-orange lg:top-7 lg:right-[10%] lg:bottom-auto lg:left-[10%] lg:h-0.5 lg:w-auto lg:bg-gradient-to-r" />
        {steps.map(({ icon: Icon, title, text }, i) => (
          <Reveal as="li" key={title} delay={i * 110} className="relative grid grid-cols-[auto_1fr] gap-5 lg:grid-cols-1 lg:justify-items-center lg:text-center">
            <span className="relative z-10 grid size-14 place-items-center rounded-2xl bg-navy text-gold shadow-card ring-8 ring-white transition-transform duration-500 hover:-translate-y-1">
              <Icon className="size-6" aria-hidden="true" />
              <span className="absolute -top-2 -right-2 grid size-6 place-items-center rounded-full bg-gold font-display text-xs font-bold text-navy">{i + 1}</span>
            </span>
            <div>
              <h3 className="font-display text-lg font-bold text-navy lg:mt-2">{title}</h3>
              <p className="mt-1.5 leading-relaxed text-muted">{text}</p>
            </div>
          </Reveal>
        ))}
      </ol>

      <Reveal delay={300} className="mt-14 text-center">
        <Button to="/consultation" variant="gold" size="lg" withArrow>
          Start with step 1
        </Button>
      </Reveal>
    </Section>
  );
}
