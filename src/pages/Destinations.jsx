import PageHeader from '../components/ui/PageHeader';
import Container from '../components/ui/Container';
import VerifyNotice from '../components/ui/VerifyNotice';
import DestinationsGrid from '../components/sections/DestinationsGrid';
import CTABanner from '../components/sections/CTABanner';
import { usePageTitle } from '../hooks/usePageTitle';

export default function Destinations() {
  usePageTitle('Study Destinations');
  return (
    <>
      <PageHeader
        title="Study destinations"
        intro="Ten countries, each with its own strengths. Filter by region or search by subject, then open a destination for a full guide."
        image="photo-1488646953014-85cb44e25828"
        crumbs={[{ label: 'Study Destinations' }]}
      />
      <DestinationsGrid filters showTitle={false} />
      <Container className="pb-6">
        <VerifyNotice />
      </Container>
      <CTABanner title="Not sure which country fits you?" text="Compare destinations with a consultant based on your grades, budget and career goals." />
    </>
  );
}
