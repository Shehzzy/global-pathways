import { Link } from 'react-router-dom';
import { CalendarDays, ArrowRight } from 'lucide-react';
import Img from '../ui/Img';
import { formatDate } from '../../lib/format';

export default function BlogCard({ post }) {
  return (
    <article className="group relative flex h-full flex-col overflow-hidden rounded-3xl border border-line bg-white transition-all duration-500 hover:-translate-y-1 hover:shadow-card">
      <div className="relative aspect-[16/10] overflow-hidden">
        <Img src={post.image} alt="" width={700} sizes="(min-width: 1024px) 33vw, (min-width: 768px) 50vw, 100vw" className="size-full object-cover transition-transform duration-700 group-hover:scale-105" />
        <span className="absolute top-4 left-4 rounded-full bg-white/95 px-3 py-1 text-xs font-bold text-royal">{post.category}</span>
      </div>
      <div className="flex flex-1 flex-col p-6">
        <p className="flex items-center gap-2 text-sm text-muted">
          <CalendarDays className="size-4 text-orange" aria-hidden="true" />
          <time dateTime={post.date}>{formatDate(post.date)}</time>
        </p>
        <h3 className="mt-3 font-display text-lg leading-snug font-bold text-navy transition-colors group-hover:text-royal">{post.title}</h3>
        <p className="mt-3 flex-1 leading-relaxed text-muted">{post.excerpt}</p>
        <Link
          to={`/blog/${post.slug}`}
          aria-label={`Read article: ${post.title}`}
          className="mt-6 inline-flex items-center gap-2 self-start font-display text-xs font-bold tracking-wider text-royal uppercase after:absolute after:inset-0 focus-visible:outline-3 focus-visible:outline-offset-4 focus-visible:outline-gold"
        >
          Read article
          <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
        </Link>
      </div>
    </article>
  );
}
