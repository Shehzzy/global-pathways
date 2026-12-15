import { CalendarClock, Building2, GraduationCap } from 'lucide-react';
import Flag from '../ui/Flag';
import { destinationByName } from '../../data/destinations';

export const fundingStyles = {
  'Fully funded': 'bg-[#e7f7ee] text-[#11743f]',
  'Partial funding': 'bg-gold-soft text-[#9a5b00]',
  'Tuition waiver': 'bg-sky text-royal',
};

export default function ScholarshipCard({ scholarship: s, onView }) {
  const dest = destinationByName(s.country);
  return (
    <article className="group flex h-full flex-col rounded-3xl border border-line bg-white p-7 transition-all duration-500 hover:-translate-y-1 hover:border-gold/60 hover:shadow-card">
      <div className="flex items-center justify-between gap-3">
        <span className={`rounded-full px-3 py-1 text-xs font-bold ${fundingStyles[s.funding]}`}>{s.funding}</span>
        <span className="flex items-center gap-2 text-sm font-semibold text-muted">
          {dest && <Flag code={dest.code} name={s.country} className="h-4 w-6" />}
          {s.country}
        </span>
      </div>
      <h3 className="mt-5 font-display text-xl leading-snug font-bold text-navy">{s.name}</h3>
      <p className="mt-2 flex items-center gap-2 text-sm text-muted">
        <Building2 className="size-4" aria-hidden="true" />
        {s.provider}
      </p>
      <p className="mt-4 flex-1 leading-relaxed text-ink">{s.eligibility}</p>
      <ul className="mt-5 space-y-2 border-t border-line pt-5 text-sm">
        <li className="flex items-center gap-2 text-ink">
          <GraduationCap className="size-4 text-royal" aria-hidden="true" />
          {s.levels.join(', ')}
        </li>
        <li className="flex items-start gap-2 text-ink">
          <CalendarClock className="mt-0.5 size-4 shrink-0 text-orange" aria-hidden="true" />
          {s.deadline}
        </li>
      </ul>
      <button
        type="button"
        onClick={() => onView(s)}
        className="mt-6 h-11 rounded-full bg-navy font-display text-xs font-bold tracking-wider text-white uppercase transition hover:bg-royal focus-visible:outline-3 focus-visible:outline-gold"
      >
        View details
      </button>
    </article>
  );
}
