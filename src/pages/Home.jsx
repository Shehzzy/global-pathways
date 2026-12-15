import Hero from '../components/sections/Hero';
import AboutIntro from '../components/sections/AboutIntro';
import DestinationsGrid from '../components/sections/DestinationsGrid';
import ServicesGrid from '../components/sections/ServicesGrid';
import UniversityExplorer from '../components/sections/UniversityExplorer';
import ProgramFinder from '../components/sections/ProgramFinder';
import ScholarshipExplorer from '../components/sections/ScholarshipExplorer';
import HowItWorks from '../components/sections/HowItWorks';
import WhyChooseUs from '../components/sections/WhyChooseUs';
import SuccessCarousel from '../components/sections/SuccessCarousel';
import ConsultationSection from '../components/sections/ConsultationSection';
import FAQAccordion from '../components/sections/FAQAccordion';
import BlogSection from '../components/sections/BlogSection';
import CTABanner from '../components/sections/CTABanner';
import { usePageTitle } from '../hooks/usePageTitle';

export default function Home() {
  usePageTitle();
  return (
    <>
      <Hero />
      <AboutIntro />
      <DestinationsGrid limit={6} />
      <ServicesGrid />
      <ProgramFinder />
      <UniversityExplorer limit={4} filters={false} />
      <ScholarshipExplorer limit={3} filters={false} />
      <HowItWorks />
      <WhyChooseUs />
      <SuccessCarousel />
      <ConsultationSection />
      <FAQAccordion />
      <BlogSection />
      <CTABanner />
    </>
  );
}
