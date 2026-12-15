import Flag from './Flag';

/**
 * Decorative animated globe with flight paths and floating destination pins.
 * Pure SVG + CSS, aria-hidden.
 */
const pins = [
  { code: 'gb', name: 'UK', className: 'top-[14%] left-[8%]', delay: '0s' },
  { code: 'ca', name: 'Canada', className: 'top-[6%] right-[14%]', delay: '1.2s' },
  { code: 'au', name: 'Australia', className: 'bottom-[18%] right-[2%]', delay: '0.6s' },
  { code: 'de', name: 'Germany', className: 'bottom-[8%] left-[16%]', delay: '1.8s' },
  { code: 'us', name: 'USA', className: 'top-[46%] -left-[4%]', delay: '2.4s' },
];

export default function WorldGraphic({ className = '' }) {
  return (
    <div aria-hidden="true" className={`relative aspect-square ${className}`}>
      <div className="map-dots absolute inset-0 rounded-full text-white/25" />
      <svg viewBox="0 0 400 400" className="absolute inset-0 size-full">
        <g className="origin-center animate-spin-slow" fill="none" stroke="rgba(255,255,255,0.28)" strokeWidth="1.2">
          <circle cx="200" cy="200" r="150" />
          <ellipse cx="200" cy="200" rx="60" ry="150" />
          <ellipse cx="200" cy="200" rx="110" ry="150" />
          <ellipse cx="200" cy="200" rx="150" ry="55" />
          <ellipse cx="200" cy="200" rx="150" ry="105" />
          <path d="M50 200h300M200 50v300" />
        </g>
        {/* Flight paths */}
        <g fill="none" stroke="#f5a623" strokeWidth="2" strokeLinecap="round" strokeDasharray="6 8" className="animate-dash">
          <path d="M70 110 Q200 10 320 90" />
          <path d="M90 320 Q210 230 350 290" />
          <path d="M40 210 Q150 160 300 150" />
        </g>
        <g fill="#f5a623">
          <circle cx="70" cy="110" r="5" />
          <circle cx="320" cy="90" r="5" />
          <circle cx="350" cy="290" r="5" />
          <circle cx="90" cy="320" r="5" />
        </g>
      </svg>

      {pins.map((p) => (
        <span
          key={p.code}
          className={`absolute flex animate-float items-center gap-2 rounded-full bg-white/95 py-1.5 pr-3.5 pl-1.5 text-xs font-bold text-navy shadow-lift ${p.className}`}
          style={{ animationDelay: p.delay }}
        >
          <Flag code={p.code} className="size-6 rounded-full" />
          {p.name}
        </span>
      ))}
    </div>
  );
}
