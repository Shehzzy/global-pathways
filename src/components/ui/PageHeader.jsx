import { Link } from 'react-router-dom';
import { ChevronRight } from 'lucide-react';
import Container from './Container';
import Img from './Img';

/** Banner at the top of every inner page, with breadcrumb. */
export default function PageHeader({ title, intro, image, crumbs = [], children }) {
  return (
    <section className="relative isolate overflow-hidden bg-navy pt-36 pb-20 text-white md:pt-44 md:pb-24">
      {image && (
        <>
          <Img src={image} alt="" width={1600} priority className="absolute inset-0 -z-20 size-full object-cover opacity-35" />
          <div aria-hidden="true" className="absolute inset-0 -z-10 bg-gradient-to-r from-navy via-navy/90 to-navy/50" />
        </>
      )}
      <div aria-hidden="true" className="map-dots absolute inset-y-0 right-0 -z-10 w-2/3 text-white/15" />
      <Container>
        <nav aria-label="Breadcrumb">
          <ol className="flex flex-wrap items-center gap-1.5 text-sm text-white/70">
            <li>
              <Link to="/" className="hover:text-gold">
                Home
              </Link>
            </li>
            {crumbs.map((c) => (
              <li key={c.label} className="flex items-center gap-1.5">
                <ChevronRight className="size-4" aria-hidden="true" />
                {c.to ? (
                  <Link to={c.to} className="hover:text-gold">
                    {c.label}
                  </Link>
                ) : (
                  <span aria-current="page" className="text-gold">
                    {c.label}
                  </span>
                )}
              </li>
            ))}
          </ol>
        </nav>
        {children}
        <h1 className="mt-5 max-w-4xl animate-rise font-display text-[clamp(2.2rem,5.5vw,4rem)] leading-[1.06] font-bold tracking-tight uppercase">{title}</h1>
        {intro && <p className="mt-5 max-w-2xl animate-rise text-lg leading-relaxed text-white/80 [animation-delay:150ms]">{intro}</p>}
      </Container>
    </section>
  );
}
