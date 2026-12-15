import { RefreshCw, CloudOff } from 'lucide-react';
import Button from './Button';

export function CardSkeleton({ count = 3 }) {
  return (
    <ul className="grid gap-7 md:grid-cols-2 lg:grid-cols-3" aria-hidden="true">
      {Array.from({ length: count }, (_, i) => (
        <li key={i} className="overflow-hidden rounded-2xl border border-line bg-white">
          <div className="skeleton aspect-[16/10]" />
          <div className="space-y-3 p-6">
            <div className="skeleton h-4 w-1/3 rounded-full" />
            <div className="skeleton h-6 w-5/6 rounded-full" />
            <div className="skeleton h-4 w-full rounded-full" />
            <div className="skeleton h-4 w-2/3 rounded-full" />
          </div>
        </li>
      ))}
    </ul>
  );
}

export function LoadingStatus({ label = 'Loading…' }) {
  return (
    <p role="status" className="sr-only">
      {label}
    </p>
  );
}

export function ErrorState({ message = 'Something went wrong.', onRetry }) {
  return (
    <div role="alert" className="mx-auto flex max-w-md flex-col items-center rounded-3xl bg-orange-soft/60 p-10 text-center">
      <span className="grid size-16 place-items-center rounded-2xl bg-white text-orange">
        <CloudOff className="size-8" aria-hidden="true" />
      </span>
      <p className="mt-5 font-display text-xl font-bold text-navy">{message}</p>
      <p className="mt-2 text-muted">Please check your connection and try again.</p>
      {onRetry && (
        <Button variant="orange" className="mt-6" onClick={onRetry}>
          <RefreshCw className="size-4" aria-hidden="true" />
          Try again
        </Button>
      )}
    </div>
  );
}

export function EmptyState({ title = 'No results found', text = 'Try changing or clearing your filters.', onReset, icon: Icon }) {
  return (
    <div role="status" className="mx-auto flex max-w-md flex-col items-center rounded-3xl border border-dashed border-line bg-mist p-10 text-center">
      {Icon && (
        <span className="grid size-14 place-items-center rounded-2xl bg-white text-royal shadow-card">
          <Icon className="size-7" aria-hidden="true" />
        </span>
      )}
      <p className="mt-5 font-display text-lg font-bold text-navy">{title}</p>
      <p className="mt-2 text-muted">{text}</p>
      {onReset && (
        <Button variant="outline" size="sm" className="mt-6" onClick={onReset}>
          Clear filters
        </Button>
      )}
    </div>
  );
}
