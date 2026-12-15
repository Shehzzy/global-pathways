import { useId, useMemo, useState } from 'react';
import { BadgeDollarSign, ExternalLink, CalendarClock, CheckCircle2 } from 'lucide-react';
import Section from '../ui/Section';
import SectionTitle from '../ui/SectionTitle';
import Reveal from '../ui/Reveal';
import Button from '../ui/Button';
import Modal from '../ui/Modal';
import SelectField from '../ui/SelectField';
import VerifyNotice from '../ui/VerifyNotice';
import ScholarshipCard, { fundingStyles } from '../cards/ScholarshipCard';
import { CardSkeleton, ErrorState, EmptyState, LoadingStatus } from '../ui/AsyncStates';
import { useAsync } from '../../hooks/useAsync';
import { getScholarships } from '../../lib/api';
import { degreeLevels, fundingTypes } from '../../data/options';
import { formatDate } from '../../lib/format';

const empty = { country: '', level: '', funding: '' };

export default function ScholarshipExplorer({ limit, filters = true }) {
  const uid = useId();
  const { data, error, loading, reload } = useAsync(getScholarships);
  const [f, setF] = useState(empty);
  const [selected, setSelected] = useState(null);
  const set = (k) => (v) => setF((s) => ({ ...s, [k]: v }));

  const countryOptions = useMemo(() => [...new Set((data || []).map((s) => s.country))].sort(), [data]);
  const list = useMemo(
    () => (data || []).filter((s) => (!f.country || s.country === f.country) && (!f.level || s.levels.includes(f.level)) && (!f.funding || s.funding === f.funding)),
    [data, f],
  );
  const shown = limit ? list.slice(0, limit) : list;

  return (
    <Section aria-labelledby={`${uid}title`} className="bg-mist">
      <div aria-hidden="true" className="map-dots absolute inset-x-0 top-0 h-80 text-royal/15" />
      <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
        <SectionTitle
          id={`${uid}title`}
          eyebrow="Scholarships & funding"
          title="Your education deserves every opportunity."
          accent="every opportunity."
          intro="Explore major scholarships for international students. We help you check eligibility and prepare a competitive application."
        />
        {limit && (
          <Reveal delay={200}>
            <Button to="/scholarships" variant="outline" withArrow>
              All scholarships
            </Button>
          </Reveal>
        )}
      </div>

      {filters && (
        <Reveal className="relative mt-10 grid gap-4 rounded-3xl border border-line bg-white p-5 shadow-card sm:grid-cols-3">
          <SelectField id={`${uid}country`} label="Country" value={f.country} onChange={set('country')} options={countryOptions} allLabel="All countries" />
          <SelectField id={`${uid}level`} label="Degree level" value={f.level} onChange={set('level')} options={degreeLevels} allLabel="All levels" />
          <SelectField id={`${uid}funding`} label="Funding type" value={f.funding} onChange={set('funding')} options={fundingTypes} allLabel="Any funding" />
        </Reveal>
      )}

      <div className="relative mt-10">
        {loading && (
          <>
            <LoadingStatus label="Loading scholarships" />
            <CardSkeleton count={limit || 6} />
          </>
        )}
        {error && <ErrorState message="We couldn’t load scholarships." onRetry={reload} />}
        {data && (
          <>
            {filters && (
              <p className="mb-5 text-sm font-semibold text-muted" aria-live="polite">
                {shown.length} scholarship{shown.length === 1 ? '' : 's'} found
              </p>
            )}
            {shown.length === 0 ? (
              <EmptyState icon={BadgeDollarSign} title="No scholarships match" text="Try another country, level or funding type." onReset={() => setF(empty)} />
            ) : (
              <ul className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                {shown.map((s, i) => (
                  <Reveal as="li" key={s.id} delay={(i % 3) * 80}>
                    <ScholarshipCard scholarship={s} onView={setSelected} />
                  </Reveal>
                ))}
              </ul>
            )}
          </>
        )}
        <VerifyNotice className="mt-10">
          Scholarship details are sample summaries. Eligibility, funding and deadlines change every year: always confirm on the official scholarship
          website before applying.
        </VerifyNotice>
      </div>

      <Modal open={!!selected} onClose={() => setSelected(null)} title={selected?.name} className="max-w-2xl">
        {selected && (
          <div className="p-7 sm:p-10">
            <span className={`rounded-full px-3 py-1 text-xs font-bold ${fundingStyles[selected.funding]}`}>{selected.funding}</span>
            <p className="mt-4 pr-10 font-display text-2xl font-bold text-navy" aria-hidden="true">
              {selected.name}
            </p>
            <p className="mt-1 text-muted">
              {selected.provider} · {selected.country}
            </p>
            <dl className="mt-7 space-y-5">
              <div>
                <dt className="text-xs font-semibold tracking-wide text-muted uppercase">Eligibility summary</dt>
                <dd className="mt-1 text-ink">{selected.eligibility}</dd>
              </div>
              <div>
                <dt className="text-xs font-semibold tracking-wide text-muted uppercase">Degree levels</dt>
                <dd className="mt-1 text-ink">{selected.levels.join(', ')}</dd>
              </div>
              <div>
                <dt className="text-xs font-semibold tracking-wide text-muted uppercase">Typically covers</dt>
                <dd className="mt-2 flex flex-wrap gap-2">
                  {selected.covers.map((c) => (
                    <span key={c} className="inline-flex items-center gap-1.5 rounded-full bg-mist px-3 py-1 text-sm text-ink">
                      <CheckCircle2 className="size-4 text-royal" aria-hidden="true" />
                      {c}
                    </span>
                  ))}
                </dd>
              </div>
              <div>
                <dt className="text-xs font-semibold tracking-wide text-muted uppercase">Application deadline</dt>
                <dd className="mt-1 flex items-center gap-2 text-ink">
                  <CalendarClock className="size-4 text-orange" aria-hidden="true" />
                  {selected.deadline}
                </dd>
              </div>
            </dl>
            <p className="mt-6 text-xs text-muted">Record last reviewed {formatDate(selected.lastReviewed)}. Confirm all details on the official website.</p>
            <div className="mt-6 flex flex-col gap-3 sm:flex-row">
              <Button href={selected.url} target="_blank" rel="noopener noreferrer" variant="primary">
                Official website <ExternalLink className="size-4" aria-hidden="true" />
              </Button>
              <Button to={`/consultation?${new URLSearchParams({ destination: selected.country, program: `Scholarship: ${selected.name}` })}`} variant="outline">
                Get application help
              </Button>
            </div>
          </div>
        )}
      </Modal>
    </Section>
  );
}
