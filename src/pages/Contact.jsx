import PageHeader from '../components/ui/PageHeader';
import ContactSection from '../components/sections/ContactSection';
import FAQAccordion from '../components/sections/FAQAccordion';
import { usePageTitle } from '../hooks/usePageTitle';

export default function Contact() {
  usePageTitle('Contact');
  return (
    <>
      <PageHeader
        title="Contact us"
        intro="Visit our office, call, message us on WhatsApp or send a message. We reply within one working day."
        image="photo-1497366216548-37526070297c"
        crumbs={[{ label: 'Contact' }]}
      />
      <ContactSection />
      <FAQAccordion />
    </>
  );
}
