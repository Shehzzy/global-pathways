import { useEffect, useRef } from 'react';
import { CheckCircle2, AlertTriangle } from 'lucide-react';
import Button from './Button';
import SocialIcon from './SocialIcon';

/**
 * Shown after a form is submitted.
 * - Live mode: a genuine "received" confirmation (with reference if provided).
 * - Demo mode: makes it explicit that nothing was sent, and offers WhatsApp instead.
 */
export default function FormResult({ result, liveTitle, liveText, whatsappHref, onReset, resetLabel = 'Send another' }) {
  const ref = useRef(null);
  useEffect(() => ref.current?.focus(), []);
  const demo = result?.demo;

  return (
    <div ref={ref} tabIndex={-1} role="status" className="flex flex-col items-center py-8 text-center outline-none">
      <span className={`grid size-18 place-items-center rounded-3xl ${demo ? 'bg-gold-soft text-orange' : 'bg-royal text-white'}`}>
        {demo ? <AlertTriangle className="size-9" aria-hidden="true" /> : <CheckCircle2 className="size-9" aria-hidden="true" />}
      </span>
      <h3 className="mt-6 font-display text-2xl font-bold text-navy">{demo ? 'Demo mode: request not sent' : liveTitle}</h3>
      <p className="mt-3 max-w-md leading-relaxed text-muted">
        {demo
          ? 'Your details passed validation, but this website is not yet connected to a booking backend, so nothing has been sent and no appointment exists. Please contact us directly on WhatsApp to continue.'
          : liveText}
      </p>
      {!demo && result?.reference && (
        <p className="mt-4 rounded-xl bg-sky px-4 py-2 font-semibold text-royal">
          Reference: <span className="font-display">{result.reference}</span>
        </p>
      )}
      <div className="mt-8 flex flex-col gap-3 sm:flex-row">
        {demo && whatsappHref && (
          <Button href={whatsappHref} target="_blank" rel="noopener noreferrer" variant="gold">
            <SocialIcon name="WhatsApp" />
            Continue on WhatsApp
          </Button>
        )}
        <Button variant="outline" onClick={onReset}>
          {resetLabel}
        </Button>
      </div>
    </div>
  );
}
