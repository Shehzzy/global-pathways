import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';

const base =
  'group/btn inline-flex items-center justify-center gap-2 rounded-full font-display font-semibold tracking-wide uppercase transition-all duration-300 focus-visible:outline-3 focus-visible:outline-offset-3 focus-visible:outline-gold disabled:cursor-not-allowed disabled:opacity-60 active:scale-[0.98]';

const variants = {
  primary: 'bg-royal text-white hover:-translate-y-0.5 hover:bg-royal-dark hover:shadow-card',
  gold: 'bg-gold text-navy hover:-translate-y-0.5 hover:bg-[#ffb83d] hover:shadow-gold',
  navy: 'bg-navy text-white hover:-translate-y-0.5 hover:bg-navy-2',
  orange: 'bg-orange text-white hover:bg-[#d4630d]',
  outline: 'border border-navy/20 text-navy hover:border-royal hover:bg-royal hover:text-white',
  'outline-light': 'border border-white/40 text-white backdrop-blur-sm hover:border-white hover:bg-white hover:text-navy',
  white: 'bg-white text-navy hover:-translate-y-0.5 hover:bg-gold',
};

const sizes = {
  sm: 'h-10 px-5 text-[11px]',
  md: 'h-12 px-6 text-xs',
  lg: 'h-14 px-8 text-[13px]',
};

/** `to` → router Link, `href` → <a>, otherwise <button>. */
export default function Button({ to, href, variant = 'primary', size = 'md', withArrow = false, className = '', children, type = 'button', ...rest }) {
  const classes = `${base} ${variants[variant]} ${sizes[size]} ${className}`;
  const content = (
    <>
      {children}
      {withArrow && <ArrowRight aria-hidden="true" className="size-4 transition-transform duration-300 group-hover/btn:translate-x-1" strokeWidth={2.25} />}
    </>
  );
  if (to)
    return (
      <Link to={to} className={classes} {...rest}>
        {content}
      </Link>
    );
  if (href)
    return (
      <a href={href} className={classes} {...rest}>
        {content}
      </a>
    );
  return (
    <button type={type} className={classes} {...rest}>
      {content}
    </button>
  );
}
