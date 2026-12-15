import Section from '../ui/Section';
import SectionTitle from '../ui/SectionTitle';
import Reveal from '../ui/Reveal';
import Button from '../ui/Button';
import BlogCard from '../cards/BlogCard';
import { CardSkeleton, ErrorState, LoadingStatus } from '../ui/AsyncStates';
import { useAsync } from '../../hooks/useAsync';
import { getPosts } from '../../lib/api';

export default function BlogSection({ count = 3 }) {
  const { data, error, loading, reload } = useAsync(getPosts);
  return (
    <Section aria-labelledby="blog-title">
      <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
        <SectionTitle id="blog-title" eyebrow="Blog & resources" title="Guides for every step of your journey." accent="every step" />
        <Reveal delay={200}>
          <Button to="/blog" variant="outline" withArrow>
            All articles
          </Button>
        </Reveal>
      </div>
      <div className="mt-12">
        {loading && (
          <>
            <LoadingStatus label="Loading articles" />
            <CardSkeleton count={count} />
          </>
        )}
        {error && <ErrorState message="We couldn’t load the latest articles." onRetry={reload} />}
        {data && (
          <ul className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {data.slice(0, count).map((p, i) => (
              <Reveal as="li" key={p.slug} delay={i * 90}>
                <BlogCard post={p} />
              </Reveal>
            ))}
          </ul>
        )}
      </div>
    </Section>
  );
}
