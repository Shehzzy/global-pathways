/** WhatsApp click-to-chat links. Number comes from .env (VITE_WHATSAPP_NUMBER). */
export const WHATSAPP_NUMBER = import.meta.env.VITE_WHATSAPP_NUMBER || '923001234567';

export function whatsappLink(message = 'Hello Global Pathways, I would like to know more about studying abroad.') {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}

export function consultationMessage(v) {
  return [
    'Hello Global Pathways, I would like to book a free consultation.',
    `Name: ${v.fullName}`,
    `Destination: ${v.destination}`,
    `Education: ${v.educationLevel}`,
    `Intended degree: ${v.degree}`,
    `Intake: ${v.intake}`,
    `Preferred date: ${v.date}`,
    v.message ? `Message: ${v.message}` : null,
  ]
    .filter(Boolean)
    .join('\n');
}
