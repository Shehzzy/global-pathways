import { useId, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { School, ExternalLink, Info } from 'lucide-react';
import Section from '../ui/Section';
import SectionTitle from '../ui/SectionTitle';
import Reveal from '../ui/Reveal';
import Button from '../ui/Button';
import Modal from '../ui/Modal';
import SelectField from '../ui/SelectField';
import UniversityCard, { UniversityMonogram } from '../cards/UniversityCard';
import { CardSkeleton, ErrorState, EmptyState, LoadingStatus } from '../ui/AsyncStates';
import { useAsync } from '../../hooks/useAsync';
import { getUniversities } from '../../lib/api';
import { countries, degreeLevels, subjects, studyModes } from '../../data/options';

const empty = { country: '', level: '', subject: '', mode: '', partnersOnly: false };

export default function UniversityExplorer({ limit, filters = true }) {
  const uid = useId();
  const { data, error, loading, reload } = useAsync(getUniversities);
  const [f, setF] = useState(empty);
  const [selected, setSelected] = useState(null);
  const set = (k) => (v) => setF((s) => ({ ...s, [k]: v }));

  const list = useMemo(
    () =>
      (data || []).filter(
        (u) =>
          (!f.country || u.country === f.country) &&
          (!f.level || u.levels.includes(f.level)) &&
          (!f.subject || u.subjects.includes(f.subject)) &&
          (!f.mode || u.modes.includes(f.mode)) &&
          (!f.partnersOnly || u.verifiedPartner),
      ),
    [data, f],
  );
  const shown = limit ? list.slice(0, limit) : list;
  const active = Object.entries(f).some(([, v]) => v);

  return (
    <Section aria-labelledby={`${uid}title`}>
      <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
        <SectionTitle
          id={`${uid}title`}
          eyebrow="Universities & programs"
          title="Find a university that fits you."
          accent="fits you."
          intro="Explore universities we often recommend. Verified partner institutions are clearly labelled. All others are independent recommendations."
        />
        {limit && (
          <Reveal delay={200}>
            <Button to="/universities" variant="outline" withArrow>
              Browse all universities
            </Button>
          </Reveal>
        )}
      </div>

      {filters && (
        <Reveal className="mt-10 grid gap-4 rounded-3xl border border-line bg-mist p-5 sm:grid-cols-2 lg:grid-cols-[repeat(4,minmax(0,1fr))_auto]">
          <SelectField id={`${uid}country`} label="Country" value={f.country} onChange={set('country')} options={countries} allLabel="All countries" />
          <SelectField id={`${uid}level`} label="Degree level" value={f.level} onChange={set('level')} options={degreeLevels} allLabel="All levels" />
          <SelectField id={`${uid}subject`} label="Subject area" value={f.subject} onChange={set('subject')} options={subjects} allLabel="All subjects" />
          <SelectField id={`${uid}mode`} label="Study mode" value={f.mode} onChange={set('mode')} options={studyModes} allLabel="Any mode" />
          <div className="flex items-end">
            <label className="flex h-12 cursor-pointer items-center gap-2.5 rounded-xl border border-line bg-white px-4 text-sm font-semibold text-ink">
              <input type="checkbox" checked={f.partnersOnly} onChange={(e) => set('partnersOnly')(e.target.checked)} className="size-4 accent-royal" />
              Verified partners only
            </label>
          </div>
        </Reveal>
      )}

      <div className="mt-10">
        {loading && (
          <>
            <LoadingStatus label="Loading universities" />
            <CardSkeleton count={limit || 6} />
          </>
        )}
        {error && <ErrorState message="We couldn’t load universities." onRetry={reload} />}
        {data && (
          <>
            {filters && (
              <p className="mb-5 text-sm font-semibold text-muted" aria-live="polite">
                Showing {shown.length} of {data.length} universities
              </p>
            )}
            {shown.length === 0 ? (
              <EmptyState
                icon={School}
                title={f.partnersOnly ? 'No verified partners listed yet' : 'No universities match these filters'}
                text={
                  f.partnersOnly
                    ? 'Verified partner institutions will appear here once representation agreements are confirmed.'
                    : 'Try a different country, level or subject.'
                }
                onReset={active ? () => setF(empty) : undefined}
              />
            ) : (
              <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
                {shown.map((u, i) => (
                  <Reveal as="li" key={u.id} delay={(i % 4) * 70}>
                    <UniversityCard university={u} onExplore={setSelected} />
                  </Reveal>
                ))}
              </ul>
            )}
          </>
        )}
      </div>

      <Modal open={!!selected} onClose={() => setSelected(null)} title={selected?.name} className="max-w-2xl">
        {selected && (
          <div className="p-7 sm:p-10">
            <div className="flex items-center gap-4 pr-12">
              <UniversityMonogram name={selected.name} className="size-16 text-xl" />
              <div>
                <p className="font-display text-2xl font-bold text-navy" aria-hidden="true">
                  {selected.name}
                </p>
                <p className="text-muted">
                  {selected.city}, {selected.country}
                </p>
              </div>
            </div>
            <p className="mt-6 flex items-start gap-2 rounded-xl bg-mist p-4 text-sm text-ink">
              <Info className="mt-0.5 size-4 shrink-0 text-royal" aria-hidden="true" />
              {selected.verifiedPartner
                ? 'Verified partner institution.'
                : 'General recommendation. Global Pathways is not an official representative of this university.'}
            </p>
            <dl className="mt-6 grid gap-5 sm:grid-cols-2">
              {[
                ['Popular programs', selected.programs.join(', ')],
                ['Degree levels', selected.levels.join(', ')],
                ['Subject areas', selected.subjects.join(', ')],
                ['Study modes', selected.modes.join(', ')],
              ].map(([k, v]) => (
                <div key={k}>
                  <dt className="text-xs font-semibold tracking-wide text-muted uppercase">{k}</dt>
                  <dd className="mt-1 font-medium text-ink">{v}</dd>
                </div>
              ))}
            </dl>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Button to={`/consultation?${new URLSearchParams({ destination: selected.country, program: selected.name })}`} variant="gold">
                Get guidance on this university
              </Button>
              <Button href={selected.website} target="_blank" rel="noopener noreferrer" variant="outline">
                Official website <ExternalLink className="size-4" aria-hidden="true" />
              </Button>
            </div>
            <p className="mt-5 text-xs text-muted">
              Entry requirements and fees change each year. Check the university’s official website, or{' '}
              <Link to="/destinations" className="text-royal underline">
                compare destinations
              </Link>
              .
            </p>
          </div>
        )}
      </Modal>
    </Section>
  );
}
