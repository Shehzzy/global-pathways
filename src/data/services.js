import { Compass, FileText, Stamp, BadgeDollarSign, Languages, PenLine, Landmark, PlaneTakeoff } from 'lucide-react';

/** Consultancy services. `id` is also the anchor on the Services page. */
export const services = [
  {
    id: 'university-selection',
    icon: Compass,
    title: 'University Selection',
    short: 'Find universities and programs that align with your academic background, interests and budget.',
    details: [
      'Profile review of your grades, test scores, interests and budget',
      'Country comparison covering cost, duration, work rights and lifestyle',
      'Balanced shortlist of ambitious, target and safer options',
    ],
  },
  {
    id: 'admission-assistance',
    icon: FileText,
    title: 'Admission Assistance',
    short: 'Get support with university applications, documentation and application submissions.',
    details: ['Application timeline and deadline tracker', 'Document checklist and review', 'Help completing online application portals'],
  },
  {
    id: 'visa-guidance',
    icon: Stamp,
    title: 'Student Visa Guidance',
    short: 'Understand visa requirements and prepare the necessary documentation.',
    details: [
      'Country-specific visa document checklists',
      'Mock interview practice where interviews apply',
      'Guidance only: visa decisions are made solely by the relevant government authority',
    ],
  },
  {
    id: 'scholarship-assistance',
    icon: BadgeDollarSign,
    title: 'Scholarship Assistance',
    short: 'Explore available scholarships and funding opportunities.',
    details: ['Personalised list of scholarships you are eligible for', 'Essay and application feedback', 'Deadline reminders'],
  },
  {
    id: 'language-tests',
    icon: Languages,
    title: 'IELTS & Language Test Guidance',
    short: 'Get guidance on language requirements and preparation resources.',
    details: ['Which test to take for your countries and universities', 'Target score planning', 'Preparation resources and practice plans'],
  },
  {
    id: 'sop',
    icon: PenLine,
    title: 'Statement of Purpose (SOP)',
    short: 'Receive guidance on preparing compelling application documents.',
    details: [
      'Structure and storytelling workshops',
      'Feedback on drafts: your SOP stays in your own words',
      'CV and reference letter guidance',
    ],
  },
  {
    id: 'financial-documents',
    icon: Landmark,
    title: 'Financial Documentation Guidance',
    short: 'Understand the financial documentation required for international applications.',
    details: ['Proof-of-funds requirements by country', 'Bank statement and sponsor letter guidance', 'Blocked account and GIC explanations where relevant'],
  },
  {
    id: 'pre-departure',
    icon: PlaneTakeoff,
    title: 'Pre-Departure Assistance',
    short: 'Prepare for accommodation, travel and settling into a new country.',
    details: ['Accommodation options and tips', 'Pre-departure briefing and packing checklist', 'Arrival guidance: banking, SIM cards and registration'],
  },
];
