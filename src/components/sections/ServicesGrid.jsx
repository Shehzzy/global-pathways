import Section from '../ui/Section';
import SectionTitle from '../ui/SectionTitle';
import Reveal from '../ui/Reveal';
import ServiceCard from '../cards/ServiceCard';
import { services } from '../../data/services';

export default function ServicesGrid() {
  return (
    <Section aria-labelledby="services-title">
      <SectionTitle
        id="services-title"
        align="center"
        eyebrow="Our services"
        title="Every step of your study abroad journey, simplified."
        accent="simplified."
        intro="From your first shortlist to your first day on campus, choose the support you need or let us guide you end to end."
      />
      <ul className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {services.map((s, i) => (
          <Reveal as="li" key={s.id} delay={(i % 4) * 80}>
            <ServiceCard service={s} index={i} />
          </Reveal>
        ))}
      </ul>
    </Section>
  );
}
