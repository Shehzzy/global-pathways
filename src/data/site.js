/**
 * Company-wide content. SAMPLE CONTENT — replace contact details, team and
 * figures with real, verifiable information before publishing.
 */
import {
  UserCheck,
  Eye,
  Award,
  FileCheck2,
  Globe2,
  LifeBuoy,
  Compass,
  FileText,
  Stamp,
  BadgeDollarSign,
  PlaneTakeoff,
  CalendarCheck,
  MessagesSquare,
  School,
  Send,
  Luggage,
  Target,
  HeartHandshake,
  ShieldCheck,
} from 'lucide-react';

export const company = {
  name: 'Global Pathways',
  tagline: 'Study abroad consultants',
  description:
    'Independent study abroad consultants helping students choose the right country, university and program, and guiding them through applications, scholarships and visas.',
  founded: 2015,
};

export const navLinks = [
  { to: '/', label: 'Home' },
  { to: '/about', label: 'About Us' },
  { to: '/destinations', label: 'Study Destinations', dropdown: 'destinations' },
  { to: '/universities', label: 'Universities' },
  { to: '/services', label: 'Services' },
  { to: '/scholarships', label: 'Scholarships' },
  { to: '/success-stories', label: 'Success Stories' },
  { to: '/contact', label: 'Contact' },
];

export const hero = {
  image: 'photo-1523050854058-8df90110c9f1',
  imageAlt: 'Graduates throwing caps in the air outside a university',
  title: ['Your global future', 'starts here.'],
  sub: 'Dreaming of studying abroad? We help turn your international education ambitions into reality with expert guidance, personalized support and trusted admission assistance.',
  trust: [
    { icon: UserCheck, text: 'Personalized Admission Guidance' },
    { icon: School, text: 'University Application Support' },
    { icon: LifeBuoy, text: 'End-to-End Student Assistance' },
  ],
};

export const about = {
  image: 'photo-1522202176988-66273c2fd55f',
  secondaryImage: 'photo-1541339907198-e08756dedf3f',
  title: ['Opening doors to', 'global opportunities.'],
  body: [
    'Global Pathways is an independent education consultancy that helps students and families plan, apply for and begin their studies abroad. We combine honest advice with hands-on support, from your first question to your first week on campus.',
    'We start with your goals, grades and budget, then shortlist countries, universities and programs that genuinely fit. Our consultants help you prepare strong applications, understand scholarship options and get your visa documents right.',
  ],
  highlights: [
    { icon: UserCheck, text: 'Experienced education consultants' },
    { icon: Compass, text: 'Personalized university selection' },
    { icon: FileText, text: 'Application & documentation help' },
    { icon: Stamp, text: 'Visa application guidance' },
    { icon: BadgeDollarSign, text: 'Scholarship information' },
    { icon: PlaneTakeoff, text: 'Pre-departure support' },
  ],
};

export const steps = [
  { icon: CalendarCheck, title: 'Book a Consultation', text: 'Schedule a free session online, by phone or WhatsApp.' },
  { icon: MessagesSquare, title: 'Discuss Your Academic Goals', text: 'We review your grades, interests, budget and timeline.' },
  { icon: School, title: 'Select Your University & Program', text: 'Get a personalised shortlist across your chosen countries.' },
  { icon: Send, title: 'Submit Your Application', text: 'We help you prepare documents, SOPs and submissions.' },
  { icon: Luggage, title: 'Prepare for Your Journey', text: 'Visa guidance, accommodation tips and pre-departure briefing.' },
];

export const whyChoose = [
  { icon: Target, title: 'Personalized Student Guidance', text: 'Advice built around your profile, goals and budget, not a one-size-fits-all list.' },
  { icon: Eye, title: 'Transparent Consultancy Process', text: 'Clear steps, clear timelines and no hidden surprises at any stage.' },
  { icon: Award, title: 'Experienced Education Consultants', text: 'Advisers who understand admissions in all the destinations we cover.' },
  { icon: FileCheck2, title: 'Application Documentation Support', text: 'Checklists and reviews for transcripts, SOPs, references and more.' },
  { icon: Globe2, title: 'Multiple Study Destinations', text: 'Compare ten countries side by side before you decide.' },
  { icon: HeartHandshake, title: 'Continued Student Assistance', text: 'Support continues after your offer, through visa, travel and arrival.' },
];

export const values = [
  { icon: ShieldCheck, title: 'Integrity', text: 'Honest advice, even when the answer is “not this university”.' },
  { icon: Target, title: 'Student first', text: 'Your goals and wellbeing guide every recommendation we make.' },
  { icon: Globe2, title: 'Global outlook', text: 'We help students thrive in new cultures, not just get admitted.' },
];

/** Sample team — replace with real consultants (with their permission). */
export const team = [
  { name: 'Sara Ahmed', role: 'Founder & Lead Consultant', image: 'photo-1573496359142-b8d87734a5a2', focus: 'UK & Ireland admissions' },
  { name: 'Omar Farooq', role: 'Senior Consultant', image: 'photo-1560250097-0b93528c311a', focus: 'USA & Canada' },
  { name: 'Hina Malik', role: 'Visa & Compliance Adviser', image: 'photo-1580489944761-15a19d654956', focus: 'Visa documentation' },
  { name: 'Daniyal Khan', role: 'Scholarships Adviser', image: 'photo-1519085360753-af0119f7cbe7', focus: 'Europe & funding' },
];

export const contact = {
  address: 'Office 402, 4th Floor, Blue Area, Islamabad, Pakistan',
  mapQuery: 'Blue Area Islamabad',
  phone: '+92 300 1234567',
  phoneHref: 'tel:+923001234567',
  email: 'hello@globalpathways.pk',
  hours: [
    { days: 'Monday – Friday', time: '10:00 AM – 7:00 PM' },
    { days: 'Saturday', time: '11:00 AM – 4:00 PM' },
    { days: 'Sunday', time: 'Closed' },
  ],
};

export const socials = [
  { name: 'Facebook', href: 'https://facebook.com/' },
  { name: 'Instagram', href: 'https://instagram.com/' },
  { name: 'LinkedIn', href: 'https://linkedin.com/' },
  { name: 'YouTube', href: 'https://youtube.com/' },
];
