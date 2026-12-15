import Section from '../ui/Section';
import SectionTitle from '../ui/SectionTitle';
import Reveal from '../ui/Reveal';
import Img from '../ui/Img';
import { team } from '../../data/site';

export default function TeamSection() {
  return (
    <Section id="team" aria-labelledby="team-title" className="bg-mist">
      <SectionTitle
        id="team-title"
        align="center"
        eyebrow="Meet our team"
        title="The people behind your pathway."
        accent="your pathway."
        intro="Friendly, experienced advisers who know the admissions landscape in every destination we cover."
      />
      <ul className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {team.map((m, i) => (
          <Reveal as="li" key={m.name} delay={i * 90}>
            <article className="group overflow-hidden rounded-3xl border border-line bg-white transition-all duration-500 hover:-translate-y-1 hover:shadow-card">
              <div className="aspect-[4/4.3] overflow-hidden bg-sky">
                <Img src={m.image} alt={`Portrait of ${m.name}`} width={600} sizes="(min-width: 1024px) 25vw, 50vw" className="size-full object-cover transition-transform duration-700 group-hover:scale-105" />
              </div>
              <div className="p-6">
                <h3 className="font-display text-lg font-bold text-navy">{m.name}</h3>
                <p className="text-sm font-semibold text-royal">{m.role}</p>
                <p className="mt-2 text-sm text-muted">Focus: {m.focus}</p>
              </div>
            </article>
          </Reveal>
        ))}
      </ul>
      <p className="mt-8 text-center text-xs text-muted">Sample team profiles shown for demonstration.</p>
    </Section>
  );
}
