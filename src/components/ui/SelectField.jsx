import { SELECT_ARROW } from './FormField';

/** Compact labelled select used by every filter bar. */
export default function SelectField({ id, label, value, onChange, options, allLabel = 'All', className = '' }) {
  return (
    <div className={className}>
      <label htmlFor={id} className="mb-1.5 block text-xs font-semibold tracking-wide text-muted uppercase">
        {label}
      </label>
      <select
        id={id}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        style={SELECT_ARROW}
        className="h-12 w-full cursor-pointer appearance-none rounded-xl border border-line bg-white px-4 pr-10 text-base text-ink transition outline-none hover:border-navy/30 focus:border-royal focus:ring-4 focus:ring-royal/15"
      >
        {allLabel && <option value="">{allLabel}</option>}
        {options.map((o) => {
          const opt = typeof o === 'string' ? { value: o, label: o } : o;
          return (
            <option key={opt.value} value={opt.value}>
              {opt.label}
            </option>
          );
        })}
      </select>
    </div>
  );
}
