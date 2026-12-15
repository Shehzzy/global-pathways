/** "2026-11-28" -> "28 Nov 2026" (parsed as a local date, not UTC). */
export function formatDate(iso, opts = { day: 'numeric', month: 'short', year: 'numeric' }) {
  const [y, m, d] = iso.split('-').map(Number);
  return new Date(y, m - 1, d).toLocaleDateString('en-GB', opts);
}

export function readingTime(paragraphs) {
  const words = paragraphs.join(' ').split(/\s+/).length;
  return `${Math.max(1, Math.round(words / 200))} min read`;
}
