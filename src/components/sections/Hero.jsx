import Container from '../ui/Container';
import Img from '../ui/Img';
import Button from '../ui/Button';
import WorldGraphic from '../ui/WorldGraphic';
import { hero } from '../../data/site';
import { destinations } from '../../data/destinations';

export default function Hero() {
  return (
    <section aria-labelledby="hero-title" className="relative isolate flex min-h-[100svh] items-center overflow-hidden bg-navy-deep text-white">
      <div className="absolute inset-0 -z-20 animate-hero-zoom">
        <Img src={hero.image} alt={hero.imageAlt} width={1920} priority className="size-full object-cover" />
      </div>
      <div aria-hidden="true" className="absolute inset-0 -z-10 bg-navy-deep/70" />
      <div aria-hidden="true" className="absolute inset-0 -z-10 bg-gradient-to-r from-navy-deep via-navy-deep/80 to-navy/30" />

      <Container className="grid items-center gap-14 pt-32 pb-20 lg:grid-cols-[1.15fr_0.85fr]">
        <div>
          <p className="inline-flex animate-rise items-center gap-3 rounded-full border border-white/20 bg-white/10 py-1.5 pr-4 pl-1.5 text-sm font-medium backdrop-blur-md">
            <span className="rounded-full bg-gold px-3 py-1 text-xs font-bold text-navy">{destinations.length}</span>
            Study destinations, one trusted team
          </p>
          <h1 id="hero-title" className="mt-7 animate-rise font-display text-[clamp(2.7rem,6.6vw,5.4rem)] leading-[1.02] font-extrabold tracking-tight uppercase [animation-delay:120ms]">
            {hero.title[0]} <span className="text-gold">{hero.title[1]}</span>
          </h1>
          <p className="mt-7 max-w-xl animate-rise text-lg leading-relaxed text-white/80 [animation-delay:240ms] sm:text-xl">{hero.sub}</p>
          <div className="mt-10 flex animate-rise flex-col gap-3 [animation-delay:360ms] sm:flex-row">
            <Button to="/destinations" size="lg" variant="gold" withArrow>
              Explore destinations
            </Button>
            <Button to="/consultation" size="lg" variant="outline-light">
              Book free consultation
            </Button>
          </div>

          <ul className="mt-12 grid animate-rise gap-3 [animation-delay:480ms] sm:grid-cols-3">
            {hero.trust.map(({ icon: Icon, text }) => (
              <li key={text} className="flex items-center gap-3 rounded-2xl border border-white/15 bg-white/[0.07] p-3.5 text-sm font-semibold backdrop-blur-md">
                <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-gold/15 text-gold">
                  <Icon className="size-5" aria-hidden="true" />
                </span>
                {text}
              </li>
            ))}
          </ul>
        </div>

        <div className="hidden animate-rise [animation-delay:300ms] lg:block">
          <WorldGraphic className="mx-auto w-full max-w-[480px]" />
        </div>
      </Container>
    </section>
  );
}
