import { useCallback, useEffect, useRef, useState } from 'react';
import { ChevronLeft, ChevronRight, Pause, Play } from 'lucide-react';
import Section from '../ui/Section';
import SectionTitle from '../ui/SectionTitle';
import Reveal from '../ui/Reveal';
import Button from '../ui/Button';
import TestimonialCard from '../cards/TestimonialCard';
import { testimonials } from '../../data/testimonials';

const AUTOPLAY_MS = 6500;

/** Scroll-snap testimonial carousel: swipe, buttons, dots, arrow keys, pausable autoplay. */
export default function SuccessCarousel({ showLink = true }) {
  const trackRef = useRef(null);
  const [active, setActive] = useState(0);
  const [playing, setPlaying] = useState(true);
  const [paused, setPaused] = useState(false);
  const n = testimonials.length;

  const goTo = useCallback(
    (i) => {
      const track = trackRef.current;
      if (!track) return;
      const target = track.children[((i % n) + n) % n];
      track.scrollTo({ left: target.offsetLeft - track.offsetLeft, behavior: 'smooth' });
    },
    [n],
  );

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;
    const io = new IntersectionObserver((entries) => entries.forEach((en) => en.isIntersecting && setActive(Number(en.target.dataset.index))), {
      root: track,
      threshold: 0.6,
    });
    [...track.children].forEach((c) => io.observe(c));
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    if (!playing || paused || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const id = setInterval(() => goTo(active + 1), AUTOPLAY_MS);
    return () => clearInterval(id);
  }, [playing, paused, active, goTo]);

  const btn = 'grid size-12 place-items-center rounded-full border border-line bg-white text-navy transition hover:border-royal hover:bg-royal hover:text-white focus-visible:outline-3 focus-visible:outline-gold';

  return (
    <Section aria-labelledby="stories-title" className="overflow-hidden">
      <div className="flex flex-col justify-between gap-8 md:flex-row md:items-end">
        <SectionTitle id="stories-title" eyebrow="Success stories" title="From dreams to international destinations." accent="international destinations." />
        <Reveal delay={200} className="flex gap-3">
          <button type="button" className={btn} onClick={() => setPlaying((p) => !p)} aria-label={playing ? 'Pause automatic rotation' : 'Play automatic rotation'}>
            {playing ? <Pause className="size-5" aria-hidden="true" /> : <Play className="size-5" aria-hidden="true" />}
          </button>
          <button type="button" className={btn} onClick={() => goTo(active - 1)} aria-label="Previous story">
            <ChevronLeft className="size-5" aria-hidden="true" />
          </button>
          <button type="button" className={btn} onClick={() => goTo(active + 1)} aria-label="Next story">
            <ChevronRight className="size-5" aria-hidden="true" />
          </button>
        </Reveal>
      </div>

      <div
        role="region"
        aria-roledescription="carousel"
        aria-label="Student success stories"
        onMouseEnter={() => setPaused(true)}
        onMouseLeave={() => setPaused(false)}
        onFocus={() => setPaused(true)}
        onBlur={() => setPaused(false)}
      >
        <ul
          ref={trackRef}
          tabIndex={0}
          aria-label="Use left and right arrow keys to browse stories"
          onKeyDown={(e) => {
            if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') {
              e.preventDefault();
              goTo(active + (e.key === 'ArrowRight' ? 1 : -1));
            }
          }}
          className="no-scrollbar mt-12 flex snap-x snap-mandatory gap-6 overflow-x-auto px-1 pt-2 pb-10 focus-visible:outline-3 focus-visible:outline-offset-4 focus-visible:outline-gold"
        >
          {testimonials.map((t, i) => (
            <li key={t.name} data-index={i} aria-roledescription="slide" aria-label={`${i + 1} of ${n}`} className="w-[88%] shrink-0 snap-start sm:w-[calc(50%-12px)] lg:w-[calc(33.333%-16px)]">
              <TestimonialCard item={t} />
            </li>
          ))}
        </ul>
      </div>

      <div className="flex justify-center gap-1">
        {testimonials.map((t, i) => (
          <button
            key={t.name}
            type="button"
            onClick={() => goTo(i)}
            aria-label={`Show story ${i + 1}`}
            aria-current={active === i ? 'true' : undefined}
            className="grid h-11 place-items-center px-1 focus-visible:outline-3 focus-visible:outline-gold"
          >
            <span className={`block h-2 rounded-full transition-all duration-500 ${active === i ? 'w-8 bg-gold' : 'w-2 bg-line'}`} />
          </button>
        ))}
      </div>

      <p className="mt-6 text-center text-xs text-muted">Illustrative sample stories. Only genuine, consented testimonials will be published on the live site.</p>
      {showLink && (
        <div className="mt-8 text-center">
          <Button to="/success-stories" variant="outline" withArrow>
            More success stories
          </Button>
        </div>
      )}
    </Section>
  );
}
