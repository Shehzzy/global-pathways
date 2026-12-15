import { AlertCircle } from 'lucide-react';

export const inputClass = (error) =>
  `w-full rounded-xl border bg-white px-4 py-3.5 text-base text-ink placeholder:text-slate-400 transition-all outline-none focus:border-royal focus:ring-4 focus:ring-royal/15 ${
    error ? 'border-red-400' : 'border-slate-200 hover:border-slate-300'
  }`;

export const SELECT_ARROW = {
  backgroundImage: `url("data:image/svg+xml,${encodeURIComponent(
    '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="#2453d4" stroke-width="2.5"><path d="M6 9l6 6 6-6"/></svg>',
  )}")`,
  backgroundRepeat: 'no-repeat',
  backgroundPosition: 'right 1rem center',
  backgroundSize: '18px',
};

/** Label + control + accessible error message. */
export default function FormField({ id, label, error, required = false, className = '', children }) {
  return (
    <div className={className}>
      <label htmlFor={id} className="mb-2 block text-sm font-semibold text-navy">
        {label}
        {required ? (
          <span className="text-orange" aria-hidden="true">
            {' '}
            *
          </span>
        ) : (
          <span className="ml-1 font-normal text-muted">(optional)</span>
        )}
      </label>
      {children}
      {error && (
        <p id={`${id}-error`} className="mt-2 flex items-center gap-1.5 text-sm font-medium text-red-600">
          <AlertCircle className="size-4 shrink-0" aria-hidden="true" />
          {error}
        </p>
      )}
    </div>
  );
}
