import Section from '../ui/Section';
import SectionTitle from '../ui/SectionTitle';
import Reveal from '../ui/Reveal';
import Img from '../ui/Img';
import { whyChoose } from '../../data/site';

export default function WhyChooseUs() {
  return (
    <Section aria-labelledby="why-title" className="bg-navy text-white" containerClassName="grid gap-14 lg:grid-cols-[0.9fr_1.1fr] lg:items-center">
      <div>
        <SectionTitle
          id="why-title"
          light
          eyebrow="Why choose us"
          title="Guidance you can trust."
          accent="trust."
          intro="We are an independent consultancy. Our job is to find the right fit for you, explain every step clearly and stay with you until you arrive."
        />
        <Reveal delay={200} className="relative mt-10 hidden overflow-hidden rounded-3xl lg:block">
          <Img src="photo-1541339907198-e08756dedf3f" alt="Students walking through a historic university campus" sizes="40vw" className="aspect-[4/3] w-full object-cover" />
          <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-navy/60 to-transparent" />
        </Reveal>
      </div>
      <ul className="grid gap-4 sm:grid-cols-2">
        {whyChoose.map(({ icon: Icon, title, text }, i) => (
          <Reveal as="li" key={title} delay={(i % 2) * 100} className="group rounded-3xl border border-white/10 bg-white/[0.04] p-7 transition-all duration-500 hover:-translate-y-1 hover:border-gold/40 hover:bg-white/[0.08]">
            <span className="grid size-12 place-items-center rounded-2xl bg-gold/15 text-gold transition-colors duration-500 group-hover:bg-gold group-hover:text-navy">
              <Icon className="size-6" aria-hidden="true" />
            </span>
            <h3 className="mt-5 font-display text-lg font-bold">{title}</h3>
            <p className="mt-2 leading-relaxed text-white/65">{text}</p>
          </Reveal>
        ))}
      </ul>
    </Section>
  );
}
