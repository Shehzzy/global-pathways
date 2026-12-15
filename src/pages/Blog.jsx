import { useMemo, useState } from 'react';
import { Search, FileSearch } from 'lucide-react';
import PageHeader from '../components/ui/PageHeader';
import Section from '../components/ui/Section';
import Reveal from '../components/ui/Reveal';
import BlogCard from '../components/cards/BlogCard';
import { CardSkeleton, ErrorState, EmptyState, LoadingStatus } from '../components/ui/AsyncStates';
import { useAsync } from '../hooks/useAsync';
import { usePageTitle } from '../hooks/usePageTitle';
import { getPosts } from '../lib/api';
import { postCategories } from '../data/posts';

export default function Blog() {
  usePageTitle('Blog & Resources');
  const { data, error, loading, reload } = useAsync(getPosts);
  const [cat, setCat] = useState('All');
  const [q, setQ] = useState('');

  const list = useMemo(() => {
    const s = q.trim().toLowerCase();
    return (data || []).filter((p) => (cat === 'All' || p.category === cat) && (!s || p.title.toLowerCase().includes(s) || p.excerpt.toLowerCase().includes(s)));
  }, [data, cat, q]);

  return (
    <>
      <PageHeader title="Blog & resources" intro="Practical guides on destinations, applications, scholarships and visas." image="photo-1455390582262-044cdead277a" crumbs={[{ label: 'Blog' }]} />
      <Section aria-label="Articles">
        <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <div role="group" aria-label="Filter by category" className="no-scrollbar -mx-5 flex gap-2 overflow-x-auto px-5 md:mx-0 md:px-0">
            {postCategories.map((c) => (
              <button
                key={c}
                type="button"
                aria-pressed={cat === c}
                onClick={() => setCat(c)}
                className={`shrink-0 rounded-full px-5 py-2.5 text-sm font-semibold transition focus-visible:outline-3 focus-visible:outline-gold ${
                  cat === c ? 'bg-navy text-white' : 'bg-mist text-ink hover:bg-sky hover:text-royal'
                }`}
              >
                {c}
              </button>
            ))}
          </div>
          <label className="relative block md:w-72">
            <span className="sr-only">Search articles</span>
            <Search className="pointer-events-none absolute top-1/2 left-4 size-5 -translate-y-1/2 text-muted" aria-hidden="true" />
            <input
              type="search"
              value={q}
              onChange={(e) => setQ(e.target.value)}
              placeholder="Search articles…"
              className="h-12 w-full rounded-full border border-line bg-mist pr-4 pl-12 text-base outline-none focus:border-royal focus:bg-white focus:ring-4 focus:ring-royal/15"
            />
          </label>
        </div>

        <div className="mt-10">
          {loading && (
            <>
              <LoadingStatus label="Loading articles" />
              <CardSkeleton count={6} />
            </>
          )}
          {error && <ErrorState message="We couldn’t load articles." onRetry={reload} />}
          {data && list.length === 0 && (
            <EmptyState
              icon={FileSearch}
              title="No articles found"
              text="Try another category or search term."
              onReset={() => {
                setCat('All');
                setQ('');
              }}
            />
          )}
          {data && list.length > 0 && (
            <>
              <p className="sr-only" aria-live="polite">
                {list.length} articles
              </p>
              <ul key={cat} className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                {list.map((p, i) => (
                  <Reveal as="li" key={p.slug} delay={(i % 3) * 80}>
                    <BlogCard post={p} />
                  </Reveal>
                ))}
              </ul>
            </>
          )}
        </div>
      </Section>
    </>
  );
}
