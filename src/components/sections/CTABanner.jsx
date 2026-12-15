import Container from '../ui/Container';
import Reveal from '../ui/Reveal';
import Img from '../ui/Img';
import Button from '../ui/Button';
import SocialIcon from '../ui/SocialIcon';
import { whatsappLink } from '../../lib/whatsapp';

export default function CTABanner({ title = 'Ready to take the first step?', text = 'Book a free, no-obligation consultation and get a personalised study abroad plan.' }) {
  return (
    <section aria-labelledby="cta-title" className="px-3 py-10 sm:px-6">
      <div className="relative isolate overflow-hidden rounded-[2.5rem] bg-royal text-white">
        <Img src="photo-1436491865332-7a61a109cc05" alt="" width={1600} className="absolute inset-0 -z-20 size-full object-cover opacity-25 mix-blend-luminosity" />
        <div aria-hidden="true" className="map-dots absolute inset-0 -z-10 text-white/15" />
        <span aria-hidden="true" className="absolute -right-20 -bottom-24 -z-10 size-80 rounded-full bg-gold/90" />
        <Container className="grid items-center gap-10 py-16 md:py-24 lg:grid-cols-[1.4fr_1fr]">
          <div>
            <Reveal as="h2" id="cta-title" className="font-display text-[clamp(2rem,4.6vw,3.4rem)] leading-[1.08] font-bold tracking-tight uppercase">
              {title}
            </Reveal>
            <Reveal as="p" delay={120} className="mt-5 max-w-xl text-lg text-white/85">
              {text}
            </Reveal>
          </div>
          <Reveal delay={200} className="flex flex-col gap-3 sm:flex-row lg:flex-col lg:items-end">
            <Button to="/consultation" variant="gold" size="lg" withArrow>
              Book free consultation
            </Button>
            <Button href={whatsappLink()} target="_blank" rel="noopener noreferrer" variant="outline-light" size="lg">
              <SocialIcon name="WhatsApp" /> Chat on WhatsApp
            </Button>
          </Reveal>
        </Container>
      </div>
    </section>
  );
}
