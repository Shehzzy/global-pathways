import { useId, useState } from 'react';
import { Search, Loader2, SearchX, RotateCcw } from 'lucide-react';
import Container from '../ui/Container';
import SectionTitle from '../ui/SectionTitle';
import Reveal from '../ui/Reveal';
import Button from '../ui/Button';
import SelectField from '../ui/SelectField';
import ProgramCard from '../cards/ProgramCard';
import { ErrorState, EmptyState } from '../ui/AsyncStates';
import { searchPrograms, isDemoMode } from '../../lib/api';
import { countries, degreeLevels, subjects, intakes, budgets } from '../../data/options';

const initial = { country: '', degree: '', subject: '', intake: '', budget: '' };

/** Interactive program search. Results come from lib/api.searchPrograms(). */
export default function ProgramFinder() {
  const uid = useId();
  const [f, setF] = useState(initial);
  const [state, setState] = useState({ status: 'idle', results: [], error: null });
  const set = (k) => (v) => setF((s) => ({ ...s, [k]: v }));

  const run = async (filters = f) => {
    setState((s) => ({ ...s, status: 'loading', error: null }));
    try {
      const results = await searchPrograms(Object.fromEntries(Object.entries(filters).filter(([, v]) => v)));
      setState({ status: 'done', results, error: null });
    } catch (error) {
      setState({ status: 'error', results: [], error });
    }
  };

  const reset = () => {
    setF(initial);
    setState({ status: 'idle', results: [], error: null });
  };

  return (
    <section id="program-finder" aria-labelledby={`${uid}title`} className="relative isolate overflow-hidden bg-navy py-20 text-white md:py-28">
      <div aria-hidden="true" className="map-dots absolute inset-0 -z-10 text-white/10" />
      <div aria-hidden="true" className="absolute -top-32 -right-32 -z-10 size-96 rounded-full bg-royal/40 blur-3xl" />
      <Container>
        <SectionTitle
          id={`${uid}title`}
          light
          align="center"
          eyebrow="Find your study program"
          title="Search programs around the world."
          accent="around the world."
          intro="Filter by country, degree, subject, intake and budget to discover sample programs, then book a consultation to check your eligibility."
        />

        <Reveal delay={150}>
          <form
            onSubmit={(e) => {
              e.preventDefault();
              run();
            }}
            className="mx-auto mt-12 grid max-w-6xl gap-4 rounded-3xl bg-white p-5 text-ink shadow-lift sm:grid-cols-2 lg:grid-cols-[repeat(5,minmax(0,1fr))_auto] lg:p-6"
            aria-label="Program search"
          >
            <SelectField id={`${uid}country`} label="Country" value={f.country} onChange={set('country')} options={countries} allLabel="Any country" />
            <SelectField id={`${uid}degree`} label="Degree" value={f.degree} onChange={set('degree')} options={degreeLevels} allLabel="Any degree" />
            <SelectField id={`${uid}subject`} label="Subject" value={f.subject} onChange={set('subject')} options={subjects} allLabel="Any subject" />
            <SelectField id={`${uid}intake`} label="Preferred intake" value={f.intake} onChange={set('intake')} options={intakes} allLabel="Any intake" />
            <SelectField id={`${uid}budget`} label="Budget (tuition)" value={f.budget} onChange={set('budget')} options={budgets.slice(1)} allLabel="Any budget" />
            <div className="flex items-end sm:col-span-2 lg:col-span-1">
              <Button type="submit" variant="gold" className="h-12 w-full lg:w-auto" disabled={state.status === 'loading'}>
                {state.status === 'loading' ? <Loader2 className="size-4 animate-spin" aria-hidden="true" /> : <Search className="size-4" aria-hidden="true" />}
                Search programs
              </Button>
            </div>
          </form>
        </Reveal>

        <div className="mx-auto mt-10 max-w-6xl" aria-live="polite">
          {state.status === 'idle' && (
            <p className="text-center text-white/70">
              Choose any filters (or none) and press <strong className="text-gold">Search programs</strong> to see matching programs.
            </p>
          )}
          {state.status === 'loading' && (
            <p className="flex items-center justify-center gap-2 text-white/80">
              <Loader2 className="size-5 animate-spin" aria-hidden="true" /> Searching programs…
            </p>
          )}
          {state.status === 'error' && <ErrorState message="Program search is unavailable right now." onRetry={() => run()} />}
          {state.status === 'done' && state.results.length === 0 && (
            <EmptyState icon={SearchX} title="No programs match your search" text="Try a different intake, a higher budget or fewer filters." onReset={reset} />
          )}
          {state.status === 'done' && state.results.length > 0 && (
            <>
              <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
                <p className="font-semibold">
                  {state.results.length} program{state.results.length === 1 ? '' : 's'} found
                </p>
                <button type="button" onClick={reset} className="inline-flex items-center gap-1.5 text-sm font-semibold text-gold hover:underline">
                  <RotateCcw className="size-4" aria-hidden="true" /> Reset search
                </button>
              </div>
              <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                {state.results.map((p) => (
                  <li key={p.id}>
                    <ProgramCard program={p} />
                  </li>
                ))}
              </ul>
            </>
          )}
          {isDemoMode && state.status === 'done' && (
            <p className="mt-6 text-center text-xs text-white/55">
              Sample programs with indicative fees, for demonstration. Connect the programs API for live course data.
            </p>
          )}
        </div>
      </Container>
    </section>
  );
}
