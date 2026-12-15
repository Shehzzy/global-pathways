import Container from '../components/ui/Container';
import Button from '../components/ui/Button';
import WorldGraphic from '../components/ui/WorldGraphic';
import { usePageTitle } from '../hooks/usePageTitle';

export default function NotFound() {
  usePageTitle('Page not found');
  return (
    <section className="relative isolate overflow-hidden bg-navy pt-40 pb-28 text-white">
      <Container className="grid items-center gap-10 lg:grid-cols-2">
        <div>
          <p className="font-display text-[clamp(5rem,16vw,9rem)] leading-none font-extrabold text-gold">404</p>
          <h1 className="mt-4 font-display text-3xl font-bold uppercase sm:text-4xl">Looks like you took a wrong turn.</h1>
          <p className="mt-4 max-w-md text-lg text-white/75">The page you are looking for doesn’t exist or may have moved. Let’s get you back on your pathway.</p>
          <div className="mt-10 flex flex-col gap-3 sm:flex-row">
            <Button to="/" variant="gold" withArrow>
              Back to home
            </Button>
            <Button to="/destinations" variant="outline-light">
              Explore destinations
            </Button>
          </div>
        </div>
        <WorldGraphic className="mx-auto hidden w-full max-w-sm lg:block" />
      </Container>
    </section>
  );
}
