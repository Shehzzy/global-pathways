import PageHeader from '../components/ui/PageHeader';
import Section from '../components/ui/Section';
import SectionTitle from '../components/ui/SectionTitle';
import Reveal from '../components/ui/Reveal';
import AboutIntro from '../components/sections/AboutIntro';
import TeamSection from '../components/sections/TeamSection';
import WhyChooseUs from '../components/sections/WhyChooseUs';
import HowItWorks from '../components/sections/HowItWorks';
import CTABanner from '../components/sections/CTABanner';
import { values } from '../data/site';
import { usePageTitle } from '../hooks/usePageTitle';

export default function About() {
  usePageTitle('About Us');
  return (
    <>
      <PageHeader
        title="About Global Pathways"
        intro="Independent education consultants helping students make confident, well-informed decisions about studying abroad."
        image="photo-1541339907198-e08756dedf3f"
        crumbs={[{ label: 'About Us' }]}
      />
      <AboutIntro showButton={false} />

      <Section aria-labelledby="values-title" className="!pt-0">
        <SectionTitle id="values-title" align="center" eyebrow="Our values" title="What we stand for." accent="stand for." />
        <ul className="mt-12 grid gap-6 md:grid-cols-3">
          {values.map(({ icon: Icon, title, text }, i) => (
            <Reveal as="li" key={title} delay={i * 100} className="rounded-3xl border border-line p-8 text-center transition hover:-translate-y-1 hover:shadow-card">
              <span className="mx-auto grid size-16 place-items-center rounded-2xl bg-navy text-gold">
                <Icon className="size-8" aria-hidden="true" />
              </span>
              <h3 className="mt-6 font-display text-xl font-bold text-navy">{title}</h3>
              <p className="mt-2 leading-relaxed text-muted">{text}</p>
            </Reveal>
          ))}
        </ul>
      </Section>

      <TeamSection />
      <WhyChooseUs />
      <HowItWorks />
      <CTABanner />
    </>
  );
}
