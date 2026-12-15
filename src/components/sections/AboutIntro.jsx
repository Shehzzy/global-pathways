import Section from '../ui/Section';
import SectionTitle from '../ui/SectionTitle';
import Reveal from '../ui/Reveal';
import Img from '../ui/Img';
import Button from '../ui/Button';
import { about, company } from '../../data/site';
import { destinations } from '../../data/destinations';

export default function AboutIntro({ showButton = true }) {
  const years = new Date().getFullYear() - company.founded;
  return (
    <Section aria-labelledby="about-title" containerClassName="grid items-center gap-16 lg:grid-cols-2 lg:gap-20">
      <Reveal className="relative pb-10 sm:pr-10">
        <div aria-hidden="true" className="map-dots absolute -top-8 -left-8 size-48 text-royal/40" />
        <div className="relative overflow-hidden rounded-[2rem] shadow-lift">
          <Img src={about.image} alt="International students studying together" sizes="(min-width: 1024px) 45vw, 100vw" className="aspect-[4/4.4] w-full object-cover transition-transform duration-[1.5s] hover:scale-105" />
        </div>
        <div className="absolute right-0 bottom-0 hidden w-[45%] overflow-hidden rounded-3xl border-8 border-white shadow-lift sm:block">
          <Img src={about.secondaryImage} alt="Historic university library" width={600} sizes="22vw" className="aspect-square w-full object-cover" />
        </div>
        <div className="absolute top-8 -left-3 rounded-2xl bg-navy p-5 text-white shadow-lift sm:-left-8">
          <p className="font-display text-4xl font-extrabold text-gold">{years}+</p>
          <p className="mt-1 text-sm text-white/75">years guiding students</p>
          <p className="mt-3 border-t border-white/10 pt-3 font-display text-4xl font-extrabold text-gold">{destinations.length}</p>
          <p className="mt-1 text-sm text-white/75">study destinations</p>
        </div>
      </Reveal>

      <div>
        <SectionTitle id="about-title" eyebrow="About Global Pathways" title={about.title} accent="global opportunities." />
        {about.body.map((p, i) => (
          <Reveal as="p" key={i} delay={150 + i * 80} className="mt-5 text-lg leading-relaxed text-muted">
            {p}
          </Reveal>
        ))}
        <ul className="mt-8 grid gap-3 sm:grid-cols-2">
          {about.highlights.map(({ icon: Icon, text }, i) => (
            <Reveal as="li" key={text} delay={i * 60} className="flex items-center gap-3 rounded-2xl border border-line p-3 font-semibold text-navy transition-colors hover:border-royal/40 hover:bg-mist">
              <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-sky text-royal">
                <Icon className="size-5" aria-hidden="true" />
              </span>
              {text}
            </Reveal>
          ))}
        </ul>
        {showButton && (
          <Reveal delay={200} className="mt-10 flex flex-wrap gap-3">
            <Button to="/about#team" withArrow>
              Meet our team
            </Button>
            <Button to="/about" variant="outline">
              About us
            </Button>
          </Reveal>
        )}
      </div>
    </Section>
  );
}
