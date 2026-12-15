import PageHeader from '../components/ui/PageHeader';
import ScholarshipExplorer from '../components/sections/ScholarshipExplorer';
import FAQAccordion from '../components/sections/FAQAccordion';
import CTABanner from '../components/sections/CTABanner';
import { usePageTitle } from '../hooks/usePageTitle';

export default function Scholarships() {
  usePageTitle('Scholarships');
  return (
    <>
      <PageHeader
        title="Scholarships & funding"
        intro="Your education deserves every opportunity. Filter major scholarships by country, degree level and funding type."
        image="photo-1523240795612-9a054b0db644"
        crumbs={[{ label: 'Scholarships' }]}
      />
      <ScholarshipExplorer />
      <FAQAccordion />
      <CTABanner title="Need help with a scholarship application?" text="We help you check eligibility, plan deadlines and get feedback on your essays." />
    </>
  );
}
