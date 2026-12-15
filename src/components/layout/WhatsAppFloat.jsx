import SocialIcon from '../ui/SocialIcon';
import { useScrolled } from '../../hooks/useScrolled';
import { whatsappLink } from '../../lib/whatsapp';

export default function WhatsAppFloat() {
  const visible = useScrolled(500);
  return (
    <a
      href={whatsappLink()}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with Global Pathways on WhatsApp (opens in a new tab)"
      tabIndex={visible ? 0 : -1}
      className={`fixed right-5 bottom-5 z-40 grid size-14 place-items-center rounded-full bg-[#25D366] text-white shadow-lift transition-all duration-500 hover:scale-110 focus-visible:outline-3 focus-visible:outline-offset-4 focus-visible:outline-gold sm:right-8 sm:bottom-8 ${
        visible ? 'translate-y-0 opacity-100' : 'pointer-events-none translate-y-6 opacity-0'
      }`}
    >
      <SocialIcon name="WhatsApp" className="size-7" />
    </a>
  );
}
