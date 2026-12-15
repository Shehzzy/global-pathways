import PageHeader from '../components/ui/PageHeader';
import Container from '../components/ui/Container';
import { company, contact } from '../data/site';
import { usePageTitle } from '../hooks/usePageTitle';

/**
 * TEMPLATE legal pages. Have them reviewed by a qualified legal professional
 * and adapted to applicable data-protection laws before publishing.
 */
const pages = {
  privacy: {
    title: 'Privacy Policy',
    sections: [
      ['Who we are', `${company.name} is an independent education consultancy. This policy explains how we handle personal information submitted through this website.`],
      ['What we collect', 'Information you provide in our forms, such as your name, email, phone number, education details, preferred destination and messages.'],
      ['How we use it', 'Only to respond to your enquiry, arrange consultations, provide the services you request and, if you subscribe, send our newsletter.'],
      ['Sharing', 'We do not sell your data. We share information with universities or other parties only with your explicit consent, as part of an application you ask us to support.'],
      ['Retention and your rights', 'We keep information only as long as needed. You may request access, correction or deletion of your data at any time.'],
      ['Contact', `For privacy questions, email ${contact.email}.`],
    ],
  },
  terms: {
    title: 'Terms & Conditions',
    sections: [
      ['Our services', `${company.name} provides guidance and application support. Admission, scholarship and visa decisions are made solely by universities, funding bodies and government authorities.`],
      ['No guarantees', 'We cannot guarantee admission, scholarships or visa approval. Information on this website is general guidance and may change without notice.'],
      ['Accuracy of information', 'You are responsible for providing accurate and genuine documents. We will not support applications containing false information.'],
      ['Fees', 'Initial consultations are free. Any paid services, fees and refund terms will be agreed in writing before work begins.'],
      ['Third-party websites', 'Links to universities, scholarship providers and government websites are provided for convenience; we are not responsible for their content.'],
      ['Contact', `Questions about these terms can be sent to ${contact.email}.`],
    ],
  },
};

export default function Legal({ page }) {
  const p = pages[page];
  usePageTitle(p.title);
  return (
    <>
      <PageHeader title={p.title} crumbs={[{ label: p.title }]} />
      <Container className="max-w-3xl py-16 md:py-20">
        <p className="rounded-2xl bg-gold-soft p-4 text-sm text-ink">
          Template text for demonstration. Have this page reviewed by a qualified legal professional before publishing.
        </p>
        <div className="prose-gp mt-6 text-lg text-ink">
          {p.sections.map(([h, t]) => (
            <div key={h}>
              <h2>{h}</h2>
              <p>{t}</p>
            </div>
          ))}
        </div>
      </Container>
    </>
  );
}
