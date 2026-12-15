import { MapPin, BadgeCheck, Lightbulb } from 'lucide-react';
import Flag from '../ui/Flag';
import { destinationByName } from '../../data/destinations';

const palette = ['bg-royal', 'bg-navy', 'bg-orange', 'bg-[#0f766e]', 'bg-[#7c3aed]'];

/** Monogram placeholder — no official university logos are used. */
export function UniversityMonogram({ name, className = 'size-14 text-lg' }) {
  const initials = name
    .replace(/[^A-Za-z\s]/g, '')
    .split(/\s+/)
    .filter((w) => w.length > 2 && !['University', 'The'].includes(w))
    .slice(0, 2)
    .map((w) => w[0])
    .join('');
  const color = palette[name.length % palette.length];
  return (
    <span aria-hidden="true" className={`grid shrink-0 place-items-center rounded-2xl font-display font-bold text-white ${color} ${className}`}>
      {initials || name[0]}
    </span>
  );
}

export default function UniversityCard({ university: u, onExplore }) {
  const dest = destinationByName(u.country);
  return (
    <article className="group flex h-full flex-col rounded-3xl border border-line bg-white p-6 transition-all duration-500 hover:-translate-y-1 hover:border-royal/30 hover:shadow-card">
      <div className="flex items-start justify-between gap-3">
        <UniversityMonogram name={u.name} />
        {u.verifiedPartner ? (
          <span className="inline-flex items-center gap-1 rounded-full bg-[#e7f7ee] px-3 py-1 text-xs font-bold text-[#11743f]">
            <BadgeCheck className="size-3.5" aria-hidden="true" /> Verified partner
          </span>
        ) : (
          <span className="inline-flex items-center gap-1 rounded-full bg-mist px-3 py-1 text-xs font-semibold text-muted">
            <Lightbulb className="size-3.5" aria-hidden="true" /> Recommendation
          </span>
        )}
      </div>
      <h3 className="mt-5 font-display text-lg leading-snug font-bold text-navy">{u.name}</h3>
      <p className="mt-1.5 flex items-center gap-2 text-sm text-muted">
        <Flag code={dest?.code} name={u.country} className="h-3.5 w-5" />
        {u.country}
        <span aria-hidden="true">·</span>
        <MapPin className="size-3.5" aria-hidden="true" />
        {u.city}
      </p>
      <dl className="mt-5 flex-1 space-y-3 text-sm">
        <div>
          <dt className="text-xs font-semibold tracking-wide text-muted uppercase">Popular programs</dt>
          <dd className="mt-1 text-ink">{u.programs.join(' · ')}</dd>
        </div>
        <div>
          <dt className="text-xs font-semibold tracking-wide text-muted uppercase">Degree levels</dt>
          <dd className="mt-1.5 flex flex-wrap gap-1.5">
            {u.levels.map((l) => (
              <span key={l} className="rounded-full bg-sky px-2.5 py-0.5 text-xs font-semibold text-royal">
                {l}
              </span>
            ))}
          </dd>
        </div>
      </dl>
      <button
        type="button"
        onClick={() => onExplore(u)}
        className="mt-6 h-11 rounded-full border border-navy/15 font-display text-xs font-bold tracking-wider text-navy uppercase transition hover:border-royal hover:bg-royal hover:text-white focus-visible:outline-3 focus-visible:outline-gold"
      >
        Explore university
      </button>
    </article>
  );
}
