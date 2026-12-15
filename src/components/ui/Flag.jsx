import { useState } from 'react';

/**
 * Country flag image from flagcdn.com (emoji flags don't render on Windows).
 * Falls back to a country-code badge if the image can't load.
 */
export default function Flag({ code, name, className = 'h-5 w-7' }) {
  const [failed, setFailed] = useState(false);
  if (!code || failed) {
    return (
      <span className={`inline-grid place-items-center rounded-[3px] bg-navy text-[9px] font-bold text-white uppercase ${className}`} aria-label={name ? `${name} flag` : undefined}>
        {code}
      </span>
    );
  }
  return (
    <img
      src={`https://flagcdn.com/w80/${code}.png`}
      srcSet={`https://flagcdn.com/w160/${code}.png 2x`}
      alt={name ? `Flag of ${name}` : ''}
      loading="lazy"
      decoding="async"
      onError={() => setFailed(true)}
      className={`inline-block rounded-[3px] object-cover shadow-[0_0_0_1px_rgba(10,31,68,0.12)] ${className}`}
    />
  );
}
