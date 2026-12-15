import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import Img from '../ui/Img';
import Flag from '../ui/Flag';

export default function DestinationCard({ destination: d, size = 'md' }) {
  return (
    <article className="group relative isolate flex h-full min-h-[440px] flex-col justify-end overflow-hidden rounded-3xl bg-navy text-white shadow-card">
      <Img
        src={d.image}
        alt=""
        width={size === 'lg' ? 1100 : 800}
        sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
        className="absolute inset-0 -z-20 size-full object-cover transition-transform duration-[1.2s] ease-out group-hover:scale-110"
      />
      <div aria-hidden="true" className="absolute inset-0 -z-10 bg-gradient-to-t from-navy-deep via-navy/55 to-navy/5 transition-opacity duration-500" />

      <div className="absolute top-5 left-5 flex items-center gap-2.5 rounded-full bg-white/95 py-1.5 pr-4 pl-1.5 text-navy shadow-card">
        <Flag code={d.code} name={d.name} className="size-7 rounded-full" />
        <span className="text-xs font-bold tracking-wide uppercase">{d.region}</span>
      </div>

      <div className="p-7">
        <h3 className="font-display text-3xl font-bold">{d.name}</h3>
        <p className="mt-2 leading-relaxed text-white/80">{d.intro}</p>
        <ul className="mt-4 flex flex-wrap gap-1.5" aria-label="Popular study fields">
          {d.fields.map((f) => (
            <li key={f} className="rounded-full border border-white/25 bg-white/10 px-3 py-1 text-xs font-medium backdrop-blur">
              {f}
            </li>
          ))}
        </ul>
        <Link
          to={`/destinations/${d.slug}`}
          aria-label={`Explore studying in ${d.name}`}
          className="mt-6 inline-flex items-center gap-2 font-display text-xs font-bold tracking-wider text-gold uppercase after:absolute after:inset-0 focus-visible:outline-3 focus-visible:outline-offset-4 focus-visible:outline-gold"
        >
          Explore destination
          <span className="grid size-8 place-items-center rounded-full bg-gold text-navy transition-transform duration-300 group-hover:rotate-45">
            <ArrowUpRight className="size-4" aria-hidden="true" />
          </span>
        </Link>
      </div>
    </article>
  );
}
