import { Quote, GraduationCap } from 'lucide-react';
import Img from '../ui/Img';
import Flag from '../ui/Flag';

export default function TestimonialCard({ item }) {
  return (
    <figure className="flex h-full flex-col rounded-3xl border border-line bg-white p-8 shadow-card">
      <div className="flex items-center justify-between">
        <Quote className="size-9 fill-gold/20 text-gold" aria-hidden="true" />
        <span className="flex items-center gap-2 rounded-full bg-mist px-3 py-1 text-xs font-bold text-navy">
          <Flag code={item.code} name={item.country} className="h-3.5 w-5" />
          {item.country}
        </span>
      </div>
      <blockquote className="mt-5 flex-1 text-[17px] leading-relaxed text-ink">“{item.quote}”</blockquote>
      <figcaption className="mt-7 flex items-center gap-4 border-t border-line pt-6">
        <Img src={item.image} alt="" width={160} sizes="56px" className="size-14 rounded-full object-cover ring-2 ring-gold/50 ring-offset-2" />
        <span className="min-w-0">
          <span className="block font-display font-bold text-navy">{item.name}</span>
          <span className="flex items-start gap-1.5 text-sm text-muted">
            <GraduationCap className="mt-0.5 size-4 shrink-0" aria-hidden="true" />
            {item.program}, {item.university}
          </span>
        </span>
      </figcaption>
    </figure>
  );
}
