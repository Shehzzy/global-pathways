import Reveal from './Reveal';

/**
 * Eyebrow + bold title. `accent` is a phrase inside `title` shown in the accent
 * colour (royal on light backgrounds, gold on dark ones).
 */
export default function SectionTitle({ eyebrow, title, accent, intro, align = 'left', id, light = false, className = '', as: Tag = 'h2' }) {
  const centered = align === 'center';
  const lines = Array.isArray(title) ? title : [title];
  const accentClass = light ? 'text-gold' : 'text-royal';

  const render = (line) => {
    if (!accent || !line.includes(accent)) return line;
    const [before, after] = line.split(accent);
    return (
      <>
        {before}
        <span className={accentClass}>{accent}</span>
        {after}
      </>
    );
  };

  return (
    <div className={`${centered ? 'mx-auto max-w-3xl text-center' : 'max-w-2xl'} ${className}`}>
      {eyebrow && (
        <Reveal
          as="p"
          className={`flex items-center gap-3 text-xs font-bold tracking-[0.2em] uppercase ${centered ? 'justify-center' : ''} ${
            light ? 'text-gold' : 'text-orange'
          }`}
        >
          <span aria-hidden="true" className="h-0.5 w-8 rounded-full bg-current" />
          {eyebrow}
        </Reveal>
      )}
      <Reveal
        as={Tag}
        id={id}
        delay={80}
        className={`mt-4 font-display text-[clamp(1.9rem,4.2vw,3.2rem)] leading-[1.1] font-bold tracking-tight uppercase ${light ? 'text-white' : 'text-navy'}`}
      >
        {lines.map((l, i) => (
          <span key={i} className="block">
            {render(l)}
          </span>
        ))}
      </Reveal>
      {intro && (
        <Reveal as="p" delay={160} className={`mt-5 text-lg leading-relaxed ${light ? 'text-white/75' : 'text-muted'}`}>
          {intro}
        </Reveal>
      )}
    </div>
  );
}
