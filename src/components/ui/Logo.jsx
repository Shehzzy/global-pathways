import { Link } from 'react-router-dom';

export function LogoMark({ className = 'size-10' }) {
  return (
    <svg viewBox="0 0 48 48" className={className} aria-hidden="true">
      <rect width="48" height="48" rx="13" fill="#2453d4" />
      <circle cx="24" cy="25" r="12.5" fill="none" stroke="#fff" strokeWidth="2.4" />
      <ellipse cx="24" cy="25" rx="5.2" ry="12.5" fill="none" stroke="#fff" strokeWidth="2.4" />
      <path d="M11.5 25h25" stroke="#fff" strokeWidth="2.4" />
      <path d="M29 10.5l9.5-3-3 9.5" fill="none" stroke="#f5a623" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export default function Logo({ light = false, onClick }) {
  return (
    <Link
      to="/"
      onClick={onClick}
      aria-label="Global Pathways home"
      className="group inline-flex items-center gap-2.5 rounded-xl focus-visible:outline-3 focus-visible:outline-offset-4 focus-visible:outline-gold"
    >
      <span className="transition-transform duration-500 group-hover:rotate-[-10deg]">
        <LogoMark />
      </span>
      <span className="leading-none">
        <span className={`block font-display text-lg font-extrabold tracking-tight ${light ? 'text-white' : 'text-navy'}`}>
          Global<span className="text-gold">Pathways</span>
        </span>
        <span className={`mt-1 block text-[9.5px] font-semibold tracking-[0.25em] uppercase ${light ? 'text-white/60' : 'text-muted'}`}>
          Study abroad consultants
        </span>
      </span>
    </Link>
  );
}
