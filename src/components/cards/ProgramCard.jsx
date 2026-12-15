import { Link } from 'react-router-dom';
import { GraduationCap, CalendarDays, Clock, Wallet, Monitor } from 'lucide-react';
import Flag from '../ui/Flag';
import { destinationByName } from '../../data/destinations';

export default function ProgramCard({ program: p }) {
  const dest = destinationByName(p.country);
  const fee = p.tuitionUSD === 0 ? 'Often funded' : `~$${p.tuitionUSD.toLocaleString()} / yr`;
  const query = new URLSearchParams({ destination: p.country, degree: p.degree, program: `${p.title}, ${p.university}` });

  return (
    <article className="flex h-full flex-col rounded-3xl border border-line bg-white p-6 transition-all duration-500 hover:-translate-y-1 hover:shadow-card">
      <div className="flex items-center justify-between gap-3">
        <span className="rounded-full bg-gold-soft px-3 py-1 text-xs font-bold text-[#9a5b00]">{p.subject}</span>
        <Flag code={dest?.code} name={p.country} className="h-4 w-6" />
      </div>
      <h3 className="mt-4 font-display text-lg leading-snug font-bold text-navy">{p.title}</h3>
      <p className="mt-1 text-sm text-muted">
        {p.university}, {p.country}
      </p>
      <ul className="mt-5 grid flex-1 grid-cols-2 gap-3 text-sm text-ink">
        <li className="flex items-center gap-2">
          <GraduationCap className="size-4 text-royal" aria-hidden="true" />
          {p.degree}
        </li>
        <li className="flex items-center gap-2">
          <Clock className="size-4 text-royal" aria-hidden="true" />
          {p.duration}
        </li>
        <li className="flex items-center gap-2">
          <Wallet className="size-4 text-royal" aria-hidden="true" />
          {fee}
        </li>
        <li className="flex items-center gap-2">
          <Monitor className="size-4 text-royal" aria-hidden="true" />
          {p.mode}
        </li>
        <li className="col-span-2 flex items-start gap-2">
          <CalendarDays className="mt-0.5 size-4 shrink-0 text-royal" aria-hidden="true" />
          {p.intakes.join(', ')}
        </li>
      </ul>
      <Link
        to={`/consultation?${query}`}
        className="mt-6 inline-flex h-11 items-center justify-center rounded-full bg-navy font-display text-xs font-bold tracking-wider text-white uppercase transition hover:bg-royal focus-visible:outline-3 focus-visible:outline-gold"
      >
        Get guidance on this program
      </Link>
    </article>
  );
}
