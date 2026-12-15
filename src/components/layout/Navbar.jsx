import { useEffect, useRef, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { Menu, X, ChevronDown, ArrowRight } from 'lucide-react';
import Logo from '../ui/Logo';
import Button from '../ui/Button';
import Flag from '../ui/Flag';
import { navLinks } from '../../data/site';
import { destinations } from '../../data/destinations';
import { useScrolled } from '../../hooks/useScrolled';
import { useLockBody } from '../../hooks/useLockBody';

/** Accessible dropdown: opens on hover or click, closes on Escape / outside click. */
function DestinationsDropdown({ link, transparent }) {
  const [open, setOpen] = useState(false);
  const ref = useRef(null);
  const { pathname } = useLocation();
  const active = pathname.startsWith('/destinations');

  useEffect(() => setOpen(false), [pathname]);
  useEffect(() => {
    if (!open) return;
    const onDoc = (e) => !ref.current?.contains(e.target) && setOpen(false);
    const onKey = (e) => {
      if (e.key === 'Escape') {
        setOpen(false);
        ref.current?.querySelector('button')?.focus();
      }
    };
    document.addEventListener('mousedown', onDoc);
    document.addEventListener('keydown', onKey);
    return () => {
      document.removeEventListener('mousedown', onDoc);
      document.removeEventListener('keydown', onKey);
    };
  }, [open]);

  return (
    <div ref={ref} className="relative" onMouseEnter={() => setOpen(true)} onMouseLeave={() => setOpen(false)}>
      <button
        type="button"
        aria-expanded={open}
        aria-haspopup="true"
        aria-controls="destinations-menu"
        onClick={() => setOpen((v) => !v)}
        className={`flex items-center gap-1 rounded-full px-3 py-2 text-[13.5px] font-semibold transition-colors focus-visible:outline-3 focus-visible:outline-gold ${
          active ? (transparent ? 'text-gold' : 'text-royal') : transparent ? 'text-white/85 hover:text-white' : 'text-ink/80 hover:text-royal'
        }`}
      >
        {link.label}
        <ChevronDown className={`size-4 transition-transform duration-300 ${open ? 'rotate-180' : ''}`} aria-hidden="true" />
      </button>

      <div id="destinations-menu" hidden={!open} className="absolute top-full left-1/2 w-[560px] -translate-x-1/2 pt-3">
        <div className="animate-rise rounded-2xl border border-line bg-white p-4 shadow-lift [animation-duration:.3s]">
          <ul className="grid grid-cols-2 gap-1">
            {destinations.map((d) => (
              <li key={d.slug}>
                <Link
                  to={`/destinations/${d.slug}`}
                  className="flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-semibold text-ink transition hover:bg-mist hover:text-royal focus-visible:outline-3 focus-visible:outline-gold"
                >
                  <Flag code={d.code} className="h-4 w-6" />
                  Study in {d.name}
                </Link>
              </li>
            ))}
          </ul>
          <Link
            to="/destinations"
            className="mt-3 flex items-center justify-between rounded-xl bg-navy px-4 py-3 text-sm font-bold text-white transition hover:bg-royal"
          >
            Compare all destinations
            <ArrowRight className="size-4" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </div>
  );
}

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [destOpen, setDestOpen] = useState(false);
  const scrolled = useScrolled(30);
  const { pathname } = useLocation();
  useLockBody(open);
  const transparent = !scrolled && !open;

  useEffect(() => setOpen(false), [pathname]);
  useEffect(() => {
    if (!open) return;
    const onKey = (e) => e.key === 'Escape' && setOpen(false);
    const mq = window.matchMedia('(min-width: 1280px)');
    const onChange = (e) => e.matches && setOpen(false);
    document.addEventListener('keydown', onKey);
    mq.addEventListener('change', onChange);
    return () => {
      document.removeEventListener('keydown', onKey);
      mq.removeEventListener('change', onChange);
    };
  }, [open]);

  const linkClass = ({ isActive }) =>
    `rounded-full px-3 py-2 text-[13.5px] font-semibold transition-colors focus-visible:outline-3 focus-visible:outline-gold ${
      isActive ? (transparent ? 'text-gold' : 'text-royal') : transparent ? 'text-white/85 hover:text-white' : 'text-ink/80 hover:text-royal'
    }`;

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
        transparent ? 'bg-gradient-to-b from-navy-deep/70 to-transparent py-5' : 'border-b border-line bg-white/95 py-3 shadow-[0_10px_30px_-20px_rgba(10,31,68,0.35)] backdrop-blur-xl'
      }`}
    >
      <a href="#main" className="sr-only rounded-lg bg-gold px-4 py-2 font-bold text-navy focus:not-sr-only focus:absolute focus:top-3 focus:left-3 focus:z-50">
        Skip to content
      </a>

      <nav aria-label="Main" className="mx-auto flex max-w-[1320px] items-center justify-between gap-4 px-5 sm:px-8">
        <Logo light={transparent} />

        <ul className="hidden items-center xl:flex">
          {navLinks.map((l) => (
            <li key={l.to}>
              {l.dropdown ? (
                <DestinationsDropdown link={l} transparent={transparent} />
              ) : (
                <NavLink to={l.to} end={l.to === '/'} className={linkClass}>
                  {l.label}
                </NavLink>
              )}
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-3">
          <Button to="/consultation" size="sm" variant="gold" className="hidden sm:inline-flex">
            Book a free consultation
          </Button>
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? 'Close menu' : 'Open menu'}
            className={`grid size-11 place-items-center rounded-full border transition focus-visible:outline-3 focus-visible:outline-gold xl:hidden ${
              transparent ? 'border-white/30 text-white' : 'border-line text-navy hover:border-royal hover:text-royal'
            }`}
          >
            {open ? <X className="size-5" aria-hidden="true" /> : <Menu className="size-5" aria-hidden="true" />}
          </button>
        </div>
      </nav>

      {/* Mobile menu */}
      <div id="mobile-menu" hidden={!open} className="absolute inset-x-0 top-full h-[100svh] overflow-y-auto border-t border-line bg-white px-5 pt-4 pb-40 sm:px-8 xl:hidden">
        <ul className="space-y-1">
          {navLinks.map((l, i) => (
            <li key={l.to} className="animate-rise" style={{ animationDelay: `${i * 35}ms` }}>
              {l.dropdown ? (
                <>
                  <button
                    type="button"
                    aria-expanded={destOpen}
                    aria-controls="mobile-destinations"
                    onClick={() => setDestOpen((v) => !v)}
                    className="flex w-full items-center justify-between rounded-xl px-4 py-3.5 font-display text-xl font-bold text-navy hover:bg-mist"
                  >
                    {l.label}
                    <ChevronDown className={`size-5 transition-transform ${destOpen ? 'rotate-180' : ''}`} aria-hidden="true" />
                  </button>
                  <ul id="mobile-destinations" hidden={!destOpen} className="grid grid-cols-1 gap-1 px-2 pb-2 sm:grid-cols-2">
                    <li>
                      <Link to="/destinations" className="flex rounded-lg px-3 py-2.5 text-sm font-bold text-royal hover:bg-sky">
                        All destinations
                      </Link>
                    </li>
                    {destinations.map((d) => (
                      <li key={d.slug}>
                        <Link to={`/destinations/${d.slug}`} className="flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-semibold text-ink hover:bg-mist">
                          <Flag code={d.code} className="h-4 w-6" />
                          {d.name}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </>
              ) : (
                <NavLink
                  to={l.to}
                  end={l.to === '/'}
                  className={({ isActive }) =>
                    `block rounded-xl px-4 py-3.5 font-display text-xl font-bold transition-colors ${isActive ? 'bg-sky text-royal' : 'text-navy hover:bg-mist'}`
                  }
                >
                  {l.label}
                </NavLink>
              )}
            </li>
          ))}
        </ul>
        <Button to="/consultation" variant="gold" size="lg" className="mt-6 w-full">
          Book a free consultation
        </Button>
      </div>
    </header>
  );
}
