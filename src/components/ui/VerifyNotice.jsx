import { Info } from 'lucide-react';

/** Reminder that admission, visa, cost or scholarship details must be checked against official sources. */
export default function VerifyNotice({ children, sources = [], className = '' }) {
  return (
    <aside role="note" className={`flex gap-3 rounded-2xl border border-gold/40 bg-gold-soft p-5 text-sm leading-relaxed text-ink ${className}`}>
      <Info className="mt-0.5 size-5 shrink-0 text-orange" aria-hidden="true" />
      <div>
        <p>
          {children ||
            'Indicative information for guidance only. Admission, language, visa, cost and scholarship requirements change regularly and differ by institution. Always verify against current official sources before applying.'}
        </p>
        {sources.length > 0 && (
          <ul className="mt-2 flex flex-wrap gap-x-4 gap-y-1">
            {sources.map((s) => (
              <li key={s.url}>
                <a href={s.url} target="_blank" rel="noopener noreferrer" className="font-semibold text-royal underline-offset-4 hover:underline">
                  {s.label} ↗
                </a>
              </li>
            ))}
          </ul>
        )}
      </div>
    </aside>
  );
}
