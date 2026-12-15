import PageHeader from '../components/ui/PageHeader';
import ConsultationSection from '../components/sections/ConsultationSection';
import HowItWorks from '../components/sections/HowItWorks';
import FAQAccordion from '../components/sections/FAQAccordion';
import { usePageTitle } from '../hooks/usePageTitle';

export default function Consultation() {
  usePageTitle('Book a Free Consultation');
  return (
    <>
      <PageHeader
        title="Book a free consultation"
        intro="A free, no-obligation session to discuss your goals, compare destinations and plan your next steps."
        image="photo-1522202176988-66273c2fd55f"
        crumbs={[{ label: 'Free Consultation' }]}
      />
      <ConsultationSection id="book" />
      <HowItWorks />
      <FAQAccordion />
    </>
  );
}
