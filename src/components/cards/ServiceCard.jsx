import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';

export default function ServiceCard({ service, index = 0 }) {
  const Icon = service.icon;
  return (
    <article className="group relative flex h-full flex-col overflow-hidden rounded-3xl border border-line bg-white p-7 transition-all duration-500 hover:-translate-y-1.5 hover:border-transparent hover:bg-navy hover:shadow-lift">
      <span aria-hidden="true" className="absolute -top-2 right-5 font-display text-6xl font-extrabold text-mist transition-colors duration-500 group-hover:text-white/5">
        {String(index + 1).padStart(2, '0')}
      </span>
      <span className="relative grid size-14 place-items-center rounded-2xl bg-sky text-royal transition-colors duration-500 group-hover:bg-gold group-hover:text-navy">
        <Icon className="size-7" aria-hidden="true" />
      </span>
      <h3 className="relative mt-6 font-display text-lg font-bold text-navy transition-colors duration-500 group-hover:text-white">{service.title}</h3>
      <p className="relative mt-3 flex-1 leading-relaxed text-muted transition-colors duration-500 group-hover:text-white/70">{service.short}</p>
      <Link
        to={`/services#${service.id}`}
        aria-label={`Learn more about ${service.title}`}
        className="relative mt-6 inline-flex items-center gap-2 self-start font-display text-xs font-bold tracking-wider text-royal uppercase transition-colors after:absolute after:inset-0 group-hover:text-gold focus-visible:outline-3 focus-visible:outline-offset-4 focus-visible:outline-gold"
      >
        Learn more
        <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
      </Link>
    </article>
  );
}
