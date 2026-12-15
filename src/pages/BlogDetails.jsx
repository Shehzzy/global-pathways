import { useCallback } from 'react';
import { useParams } from 'react-router-dom';
import { ArrowLeft, CalendarDays, Tag, UserRound } from 'lucide-react';
import Container from '../components/ui/Container';
import Img from '../components/ui/Img';
import Button from '../components/ui/Button';
import Reveal from '../components/ui/Reveal';
import BlogCard from '../components/cards/BlogCard';
import { ErrorState } from '../components/ui/AsyncStates';
import CTABanner from '../components/sections/CTABanner';
import { useAsync } from '../hooks/useAsync';
import { usePageTitle } from '../hooks/usePageTitle';
import { getPostBySlug } from '../lib/api';
import { formatDate } from '../lib/format';
import { posts } from '../data/posts';
import NotFound from './NotFound';

export default function BlogDetails() {
  const { slug } = useParams();
  const load = useCallback(() => getPostBySlug(slug), [slug]);
  const { data: post, error, loading, reload } = useAsync(load, [load]);
  usePageTitle(post?.title || 'Blog');

  if (error?.status === 404) return <NotFound />;
  const related = post ? posts.filter((p) => p.slug !== post.slug).slice(0, 3) : [];

  return (
    <>
      <header className="relative isolate overflow-hidden bg-navy pt-36 pb-16 text-white md:pt-44">
        <div aria-hidden="true" className="map-dots absolute inset-0 -z-10 text-white/10" />
        <Container className="max-w-4xl">
          <Button to="/blog" variant="outline-light" size="sm">
            <ArrowLeft className="size-4" aria-hidden="true" /> All articles
          </Button>
          {loading && (
            <div className="mt-8 space-y-4" role="status" aria-label="Loading article">
              <div className="h-5 w-40 rounded-full bg-white/10" />
              <div className="h-12 w-full rounded-2xl bg-white/10" />
            </div>
          )}
          {post && (
            <>
              <ul className="mt-8 flex flex-wrap gap-x-6 gap-y-2 text-sm text-white/70">
                <li className="flex items-center gap-1.5">
                  <Tag className="size-4 text-gold" aria-hidden="true" />
                  {post.category}
                </li>
                <li className="flex items-center gap-1.5">
                  <CalendarDays className="size-4 text-gold" aria-hidden="true" />
                  <time dateTime={post.date}>{formatDate(post.date, { day: 'numeric', month: 'long', year: 'numeric' })}</time>
                </li>
                <li className="flex items-center gap-1.5">
                  <UserRound className="size-4 text-gold" aria-hidden="true" />
                  {post.author}
                </li>
              </ul>
              <h1 className="mt-5 animate-rise font-display text-[clamp(2rem,4.8vw,3.4rem)] leading-[1.1] font-bold tracking-tight">{post.title}</h1>
              <p className="mt-5 text-xl text-white/75">{post.excerpt}</p>
            </>
          )}
        </Container>
      </header>

      <article className="py-14">
        <Container className="max-w-4xl">
          {error && error.status !== 404 && <ErrorState message="We couldn’t load this article." onRetry={reload} />}
          {loading && <div className="skeleton aspect-[16/9] rounded-[2rem]" />}
          {post && (
            <>
              <Img src={post.image} alt="" width={1400} priority className="aspect-[16/9] w-full rounded-[2rem] object-cover" />
              <div className="prose-gp mx-auto mt-10 max-w-3xl text-lg text-ink">
                {post.sections.map((s, i) => (
                  <div key={i}>
                    {s.h && <h2>{s.h}</h2>}
                    {s.p?.map((t) => (
                      <p key={t}>{t}</p>
                    ))}
                    {s.list && (
                      <ul>
                        {s.list.map((t) => (
                          <li key={t}>{t}</li>
                        ))}
                      </ul>
                    )}
                  </div>
                ))}
                <p className="!mt-10 rounded-2xl bg-mist p-5 text-base text-muted">
                  This article is general guidance. Requirements differ by country and institution, so always check official sources or book a consultation for advice on your situation.
                </p>
              </div>
            </>
          )}
        </Container>
      </article>

      {related.length > 0 && (
        <section aria-labelledby="related-title" className="bg-mist py-20">
          <Container>
            <h2 id="related-title" className="font-display text-3xl font-bold text-navy uppercase">
              Keep reading
            </h2>
            <ul className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {related.map((p, i) => (
                <Reveal as="li" key={p.slug} delay={i * 80}>
                  <BlogCard post={p} />
                </Reveal>
              ))}
            </ul>
          </Container>
        </section>
      )}
      <CTABanner />
    </>
  );
}
