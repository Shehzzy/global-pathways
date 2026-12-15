import { useParams, Link } from 'react-router-dom';
import {
  BookOpen,
  Landmark,
  School,
  ListChecks,
  ClipboardList,
  Languages,
  BadgeDollarSign,
  Stamp,
  Wallet,
  Route,
  CheckCircle2,
  ExternalLink,
} from 'lucide-react';
import PageHeader from '../components/ui/PageHeader';
import Container from '../components/ui/Container';
import Reveal from '../components/ui/Reveal';
import Button from '../components/ui/Button';
import Flag from '../components/ui/Flag';
import VerifyNotice from '../components/ui/VerifyNotice';
import DestinationCard from '../components/cards/DestinationCard';
import CTABanner from '../components/sections/CTABanner';
import { destinationBySlug, destinations } from '../data/destinations';
import { universities } from '../data/universities';
import { scholarships } from '../data/scholarships';
import { usePageTitle } from '../hooks/usePageTitle';
import NotFound from './NotFound';

function Block({ id, icon: Icon, title, children }) {
  return (
    <Reveal as="section" id={id} aria-labelledby={`${id}-h`} className="scroll-mt-28 rounded-3xl border border-line bg-white p-7 sm:p-9">
      <h2 id={`${id}-h`} className="flex items-center gap-3 font-display text-2xl font-bold text-navy">
        <span className="grid size-11 place-items-center rounded-xl bg-sky text-royal">
          <Icon className="size-5" aria-hidden="true" />
        </span>
        {title}
      </h2>
      <div className="mt-5 leading-relaxed text-ink">{children}</div>
    </Reveal>
  );
}

const Checklist = ({ items }) => (
  <ul className="space-y-2.5">
    {items.map((i) => (
      <li key={i} className="flex gap-2.5">
        <CheckCircle2 className="mt-0.5 size-5 shrink-0 text-royal" aria-hidden="true" />
        {i}
      </li>
    ))}
  </ul>
);

export default function DestinationDetails() {
  const { slug } = useParams();
  const d = destinationBySlug(slug);
  usePageTitle(d ? `Study in ${d.name}` : 'Destination not found');
  if (!d) return <NotFound />;

  const partnerUnis = universities.filter((u) => u.country === d.name);
  const relatedScholarships = scholarships.filter((s) => s.country === d.name);
  const others = destinations.filter((x) => x.slug !== d.slug).slice(0, 3);
  const consult = `/consultation?${new URLSearchParams({ destination: d.name })}`;

  const sections = [
    ['overview', 'Overview'],
    ['education-system', 'Education system'],
    ['universities', 'Popular universities'],
    ['programs', 'Programs'],
    ['admission', 'Admission'],
    ['language', 'Language'],
    ['scholarships', 'Scholarships'],
    ['visa', 'Visa'],
    ['costs', 'Costs'],
    ['process', 'Application process'],
  ];

  return (
    <>
      <PageHeader title={`Study in ${d.name}`} intro={d.intro} image={d.image} crumbs={[{ label: 'Study Destinations', to: '/destinations' }, { label: d.name }]}>
        <Flag code={d.code} name={d.name} className="mt-8 h-10 w-14 rounded-md" />
      </PageHeader>

      {/* In-page navigation */}
      <nav aria-label={`${d.name} guide sections`} className="sticky top-[68px] z-30 border-b border-line bg-white/95 backdrop-blur">
        <ul className="no-scrollbar mx-auto flex max-w-7xl gap-1 overflow-x-auto px-5 py-3 sm:px-8">
          {sections.map(([id, label]) => (
            <li key={id} className="shrink-0">
              <a href={`#${id}`} className="block rounded-full px-4 py-2 text-sm font-semibold text-ink transition hover:bg-sky hover:text-royal">
                {label}
              </a>
            </li>
          ))}
        </ul>
      </nav>

      <div className="bg-mist py-14 md:py-20">
        <Container className="grid gap-8 lg:grid-cols-[1fr_340px]">
          <div className="min-w-0 space-y-6">
            <VerifyNotice sources={d.officialSources} />
            <Block id="overview" icon={BookOpen} title={`Studying in ${d.name}`}>
              <p>{d.overview}</p>
              <p className="mt-4 font-semibold text-navy">Popular fields:</p>
              <ul className="mt-2 flex flex-wrap gap-2">
                {d.fields.map((f) => (
                  <li key={f} className="rounded-full bg-gold-soft px-3 py-1 text-sm font-semibold text-[#9a5b00]">
                    {f}
                  </li>
                ))}
              </ul>
            </Block>
            <Block id="education-system" icon={Landmark} title="Education system">
              <p>{d.educationSystem}</p>
            </Block>
            <Block id="universities" icon={School} title="Popular universities">
              <ul className="grid gap-2 sm:grid-cols-2">
                {d.universities.map((u) => (
                  <li key={u} className="rounded-xl bg-mist px-4 py-3 font-medium">
                    {u}
                  </li>
                ))}
              </ul>
              <p className="mt-4 text-sm text-muted">A general list of well-known institutions, not a list of official partners.</p>
              {partnerUnis.length > 0 && (
                <Link to="/universities" className="mt-3 inline-block text-sm font-semibold text-royal hover:underline">
                  Explore {partnerUnis.length} university profile{partnerUnis.length > 1 ? 's' : ''} in {d.name} →
                </Link>
              )}
            </Block>
            <Block id="programs" icon={ListChecks} title="Available programs">
              <ul className="flex flex-wrap gap-2">
                {d.programs.map((p) => (
                  <li key={p} className="rounded-full border border-line px-4 py-2 text-sm font-medium">
                    {p}
                  </li>
                ))}
              </ul>
              <Link to="/#program-finder" className="mt-5 inline-block text-sm font-semibold text-royal hover:underline">
                Search sample programs →
              </Link>
            </Block>
            <Block id="admission" icon={ClipboardList} title="General admission requirements">
              <Checklist items={d.requirements} />
            </Block>
            <Block id="language" icon={Languages} title="Language requirements">
              <Checklist items={d.language} />
            </Block>
            <Block id="scholarships" icon={BadgeDollarSign} title="Scholarship opportunities">
              <Checklist items={d.scholarships} />
              {relatedScholarships.length > 0 && (
                <Link to="/scholarships" className="mt-5 inline-block text-sm font-semibold text-royal hover:underline">
                  View scholarship details →
                </Link>
              )}
            </Block>
            <Block id="visa" icon={Stamp} title={`Visa information: ${d.visa.name}`}>
              <Checklist items={d.visa.points} />
              <p className="mt-4 text-sm text-muted">Visa decisions are made solely by the relevant government authority. Follow the official checklist for your nationality.</p>
            </Block>
            <Block id="costs" icon={Wallet} title="Cost of study (indicative)">
              <dl className="grid gap-4 sm:grid-cols-2">
                <div className="rounded-2xl bg-mist p-5">
                  <dt className="text-xs font-semibold tracking-wide text-muted uppercase">Tuition (international)</dt>
                  <dd className="mt-1 font-display text-lg font-bold text-navy">{d.costs.tuition}</dd>
                </div>
                <div className="rounded-2xl bg-mist p-5">
                  <dt className="text-xs font-semibold tracking-wide text-muted uppercase">Living costs</dt>
                  <dd className="mt-1 font-display text-lg font-bold text-navy">{d.costs.living}</dd>
                </div>
              </dl>
              <p className="mt-4 text-sm text-muted">Rough guide figures only; actual costs depend on the institution, program and city.</p>
            </Block>
            <Block id="process" icon={Route} title="Application process">
              <ol className="space-y-3">
                {d.process.map((s, i) => (
                  <li key={s} className="flex gap-4">
                    <span className="grid size-8 shrink-0 place-items-center rounded-full bg-navy font-display text-sm font-bold text-gold">{i + 1}</span>
                    <span className="pt-1">{s}</span>
                  </li>
                ))}
              </ol>
            </Block>
          </div>

          {/* Sidebar */}
          <aside className="space-y-6 lg:sticky lg:top-36 lg:self-start">
            <div className="rounded-3xl bg-navy p-7 text-white shadow-lift">
              <Flag code={d.code} name={d.name} className="h-8 w-12 rounded" />
              <h2 className="mt-4 font-display text-xl font-bold">Quick facts</h2>
              <dl className="mt-4 space-y-3 text-sm">
                {[
                  ['Region', d.region],
                  ['Student visa', d.visa.name],
                  ['Tuition', d.costs.tuition],
                ].map(([k, v]) => (
                  <div key={k}>
                    <dt className="text-white/55">{k}</dt>
                    <dd className="font-semibold">{v}</dd>
                  </div>
                ))}
              </dl>
              <Button to={consult} variant="gold" className="mt-6 w-full">
                Get advice for {d.name}
              </Button>
            </div>
            <div className="rounded-3xl border border-line bg-white p-7">
              <h2 className="font-display text-lg font-bold text-navy">Official sources</h2>
              <ul className="mt-3 space-y-2 text-sm">
                {d.officialSources.map((s) => (
                  <li key={s.url}>
                    <a href={s.url} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 font-semibold text-royal hover:underline">
                      {s.label} <ExternalLink className="size-3.5" aria-hidden="true" />
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </aside>
        </Container>
      </div>

      <section aria-labelledby="other-title" className="py-20">
        <Container>
          <h2 id="other-title" className="font-display text-3xl font-bold text-navy uppercase">
            Explore other destinations
          </h2>
          <ul className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {others.map((o) => (
              <li key={o.slug}>
                <DestinationCard destination={o} />
              </li>
            ))}
          </ul>
        </Container>
      </section>
      <CTABanner title={`Planning to study in ${d.name}?`} text="Get a personalised shortlist, application plan and visa checklist from our consultants." />
    </>
  );
}
