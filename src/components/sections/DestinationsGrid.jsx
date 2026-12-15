import { useMemo, useState } from 'react';
import { Search, Globe2 } from 'lucide-react';
import Section from '../ui/Section';
import SectionTitle from '../ui/SectionTitle';
import Reveal from '../ui/Reveal';
import Button from '../ui/Button';
import DestinationCard from '../cards/DestinationCard';
import { EmptyState } from '../ui/AsyncStates';
import { destinations, regions } from '../../data/destinations';

/**
 * Destination cards. With `filters`, adds region tabs and a search box
 * (matches country names and popular fields).
 */
export default function DestinationsGrid({ limit, filters = false, showTitle = true }) {
  const [region, setRegion] = useState('All');
  const [query, setQuery] = useState('');

  const list = useMemo(() => {
    const q = query.trim().toLowerCase();
    return destinations.filter(
      (d) =>
        (region === 'All' || d.region === region) &&
        (!q || d.name.toLowerCase().includes(q) || d.fields.some((f) => f.toLowerCase().includes(q))),
    );
  }, [region, query]);
  const shown = limit ? list.slice(0, limit) : list;

  return (
    <Section aria-labelledby={showTitle ? 'destinations-title' : undefined} aria-label={showTitle ? undefined : 'Destinations'} className="bg-mist">
      {showTitle && (
        <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
          <SectionTitle
            id="destinations-title"
            eyebrow="Study destinations"
            title="Where will your degree take you?"
            accent="your degree"
            intro="Compare ten of the world’s most popular study destinations, from one-year master’s degrees in the UK to tuition-free public universities in Germany."
          />
          {limit && (
            <Reveal delay={200}>
              <Button to="/destinations" variant="outline" withArrow>
                All {destinations.length} destinations
              </Button>
            </Reveal>
          )}
        </div>
      )}

      {filters && (
        <div className="flex flex-col gap-4 rounded-3xl border border-line bg-white p-4 shadow-card md:flex-row md:items-center md:justify-between">
          <div role="group" aria-label="Filter by region" className="no-scrollbar flex gap-2 overflow-x-auto">
            {regions.map((r) => (
              <button
                key={r}
                type="button"
                aria-pressed={region === r}
                onClick={() => setRegion(r)}
                className={`shrink-0 rounded-full px-5 py-2.5 text-sm font-semibold transition focus-visible:outline-3 focus-visible:outline-gold ${
                  region === r ? 'bg-navy text-white' : 'bg-mist text-ink hover:bg-sky hover:text-royal'
                }`}
              >
                {r}
              </button>
            ))}
          </div>
          <label className="relative block md:w-80">
            <span className="sr-only">Search destinations or subjects</span>
            <Search className="pointer-events-none absolute top-1/2 left-4 size-5 -translate-y-1/2 text-muted" aria-hidden="true" />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search country or subject…"
              className="h-12 w-full rounded-full border border-line bg-mist pr-4 pl-12 text-base outline-none focus:border-royal focus:bg-white focus:ring-4 focus:ring-royal/15"
            />
          </label>
        </div>
      )}
      {filters && (
        <p className="sr-only" aria-live="polite">
          {list.length} destinations found
        </p>
      )}

      <div className={showTitle || filters ? 'mt-12' : ''}>
        {shown.length === 0 ? (
          <EmptyState
            icon={Globe2}
            title="No destinations match"
            text="Try another region or search term."
            onReset={() => {
              setRegion('All');
              setQuery('');
            }}
          />
        ) : (
          <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {shown.map((d, i) => (
              <Reveal as="li" key={d.slug} delay={(i % 3) * 90}>
                <DestinationCard destination={d} />
              </Reveal>
            ))}
          </ul>
        )}
      </div>
    </Section>
  );
}
