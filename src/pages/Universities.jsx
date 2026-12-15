import PageHeader from '../components/ui/PageHeader';
import Container from '../components/ui/Container';
import VerifyNotice from '../components/ui/VerifyNotice';
import UniversityExplorer from '../components/sections/UniversityExplorer';
import ProgramFinder from '../components/sections/ProgramFinder';
import CTABanner from '../components/sections/CTABanner';
import { usePageTitle } from '../hooks/usePageTitle';

export default function Universities() {
  usePageTitle('Universities & Programs');
  return (
    <>
      <PageHeader
        title="Universities & programs"
        intro="Filter universities by country, degree level, subject and study mode, or search sample programs by intake and budget."
        image="photo-1562774053-701939374585"
        crumbs={[{ label: 'Universities' }]}
      />
      <Container className="pt-12">
        <VerifyNotice>
          Universities marked “Recommendation” are independent suggestions. Global Pathways does not claim to represent them. Only institutions with a signed agreement are labelled
          “Verified partner”. Program and fee details are indicative; confirm on each university’s official website.
        </VerifyNotice>
      </Container>
      <UniversityExplorer />
      <ProgramFinder />
      <CTABanner />
    </>
  );
}
