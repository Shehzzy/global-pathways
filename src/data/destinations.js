/**
 * Study destinations. EDITABLE SAMPLE CONTENT.
 * Admission, language, visa and cost information changes often and differs by
 * institution and program — always verify against the official sources listed
 * in `officialSources` before advising a student.
 *
 * `code` is the ISO country code used for flag images (flagcdn.com).
 */
const commonProcess = [
  'Shortlist universities and programs with your consultant',
  'Check entry and language requirements for each program',
  'Prepare transcripts, SOP, CV and references',
  'Submit applications before the published deadlines',
  'Accept your offer and pay any required deposit',
  'Apply for your student visa with the documents requested',
  'Arrange accommodation, travel and insurance',
];

export const destinations = [
  {
    slug: 'united-kingdom',
    code: 'gb',
    name: 'United Kingdom',
    region: 'Europe',
    image: 'photo-1513635269975-59663e0ac1ad',
    intro: 'World-renowned universities, shorter degrees and a rich academic tradition.',
    fields: ['Business', 'Law', 'Engineering', 'Medicine'],
    overview:
      'The UK is home to some of the world’s oldest and most respected universities. Undergraduate degrees usually take three years (four in Scotland) and most taught master’s programs take one year, which can reduce overall cost and time.',
    educationSystem:
      'Higher education includes bachelor’s degrees (3–4 years), taught master’s (usually 1 year), research master’s and PhDs (3–4 years). Applications for undergraduate study go through UCAS; postgraduate applications are usually made directly to each university.',
    universities: ['University of Oxford', 'University of Cambridge', 'Imperial College London', 'University of Manchester', 'University of Edinburgh', 'King’s College London'],
    programs: ['Business & Management', 'Computer Science & AI', 'Engineering', 'Law', 'Medicine & Health', 'Finance & Economics'],
    requirements: [
      'Completed secondary school (A Levels, IB or equivalent) for bachelor’s; a relevant bachelor’s for master’s',
      'Academic transcripts and certificates',
      'Personal statement or statement of purpose',
      'One or two academic references',
    ],
    language: [
      'IELTS Academic or another accepted English test (e.g. TOEFL iBT, PTE Academic)',
      'Many programs ask for IELTS 6.0–7.0 overall; some accept prior English-medium study',
      'For visa purposes the test must meet UK Home Office rules where required',
    ],
    scholarships: ['Chevening Scholarships', 'Commonwealth Scholarships', 'University merit scholarships'],
    visa: {
      name: 'Student visa',
      points: [
        'Requires a Confirmation of Acceptance for Studies (CAS) from a licensed sponsor',
        'Proof of funds for tuition and living costs, held for the required period',
        'Immigration Health Surcharge payment and tuberculosis test for some nationalities',
      ],
    },
    costs: { tuition: '£12,000 – £38,000 per year (international)', living: '£12,000 – £16,000 per year (higher in London)' },
    process: commonProcess,
    officialSources: [
      { label: 'GOV.UK – Student visa', url: 'https://www.gov.uk/student-visa' },
      { label: 'UCAS', url: 'https://www.ucas.com' },
    ],
  },
  {
    slug: 'united-states',
    code: 'us',
    name: 'United States',
    region: 'North America',
    image: 'photo-1485738422979-f5c462d49f74',
    intro: 'Flexible degrees, world-class research and the widest choice of universities.',
    fields: ['Computer Science', 'Business', 'Data Science', 'Engineering'],
    overview:
      'The US offers thousands of accredited institutions, a flexible liberal-arts approach at undergraduate level and strong research opportunities. Students can often explore subjects before choosing a major.',
    educationSystem:
      'Bachelor’s degrees typically take four years, master’s one to two years and PhDs four to six years. Institutions include public universities, private universities, liberal arts colleges and community colleges.',
    universities: ['Massachusetts Institute of Technology', 'Stanford University', 'Arizona State University', 'University of Texas at Austin', 'New York University', 'Purdue University'],
    programs: ['Computer Science', 'Data Science & Analytics', 'Business (MBA)', 'Engineering', 'Public Health', 'Liberal Arts'],
    requirements: [
      'High school diploma or equivalent; bachelor’s for graduate study',
      'Transcripts, essays and recommendation letters',
      'Standardised tests (SAT/ACT, GRE/GMAT) may be required or optional by program',
      'Evidence of financial support for the I-20 form',
    ],
    language: ['TOEFL iBT, IELTS Academic or Duolingo English Test (accepted by many universities)', 'Minimum scores vary widely by institution and program'],
    scholarships: ['Fulbright Foreign Student Program', 'University merit and need-based aid', 'Graduate assistantships'],
    visa: {
      name: 'F-1 student visa',
      points: ['Form I-20 issued by a SEVP-certified school', 'SEVIS fee payment and DS-160 application', 'Visa interview at a US embassy or consulate'],
    },
    costs: { tuition: '$20,000 – $60,000 per year', living: '$12,000 – $20,000 per year depending on city' },
    process: commonProcess,
    officialSources: [
      { label: 'EducationUSA', url: 'https://educationusa.state.gov' },
      { label: 'US Department of State – Student visa', url: 'https://travel.state.gov/content/travel/en/us-visas/study/student-visa.html' },
    ],
  },
  {
    slug: 'canada',
    code: 'ca',
    name: 'Canada',
    region: 'North America',
    image: 'photo-1503614472-8c93d56e92ce',
    intro: 'High-quality education, welcoming cities and a multicultural society.',
    fields: ['Engineering', 'Computer Science', 'Business', 'Healthcare'],
    overview:
      'Canada combines internationally respected universities and colleges with a safe, diverse environment. Programs range from practical college diplomas to research-intensive degrees.',
    educationSystem:
      'Options include universities (bachelor’s, master’s, PhD) and colleges (diplomas, advanced diplomas, graduate certificates). Education is managed by each province, so rules can differ.',
    universities: ['University of Toronto', 'University of British Columbia', 'McGill University', 'University of Waterloo', 'University of Alberta', 'McMaster University'],
    programs: ['Computer Science', 'Engineering', 'Business Administration', 'Nursing & Health', 'Data Analytics', 'Hospitality'],
    requirements: ['Secondary or bachelor’s transcripts as appropriate', 'Statement of purpose and references for graduate programs', 'Program-specific prerequisites'],
    language: ['IELTS Academic, TOEFL iBT, PTE Academic or other accepted tests', 'French-language programs may require French proficiency'],
    scholarships: ['University entrance scholarships', 'Provincial and institutional awards', 'Graduate research funding'],
    visa: {
      name: 'Study permit',
      points: ['Letter of acceptance from a Designated Learning Institution (DLI)', 'Provincial or territorial attestation letter where required', 'Proof of funds, biometrics and medical exam if requested'],
    },
    costs: { tuition: 'CA$20,000 – CA$45,000 per year', living: 'Check current IRCC proof-of-funds amount; budget CA$20,000+ per year' },
    process: commonProcess,
    officialSources: [{ label: 'Government of Canada – Study permit', url: 'https://www.canada.ca/en/immigration-refugees-citizenship/services/study-canada/study-permit.html' }],
  },
  {
    slug: 'australia',
    code: 'au',
    name: 'Australia',
    region: 'Oceania',
    image: 'photo-1506973035872-a4ec16b8e8d9',
    intro: 'Top-ranked universities, an outdoor lifestyle and vibrant student cities.',
    fields: ['IT', 'Engineering', 'Nursing', 'Accounting'],
    overview:
      'Australia’s universities are known for quality teaching, strong industry links and excellent student support. Cities such as Melbourne, Sydney and Brisbane are popular with international students.',
    educationSystem:
      'Qualifications follow the Australian Qualifications Framework (AQF): diplomas, bachelor’s (3–4 years), master’s (1–2 years) and doctoral degrees. Many universities offer February and July intakes.',
    universities: ['University of Melbourne', 'University of Sydney', 'Monash University', 'UNSW Sydney', 'University of Queensland', 'Australian National University'],
    programs: ['Information Technology', 'Engineering', 'Nursing', 'Accounting & Finance', 'Education', 'Environmental Science'],
    requirements: ['Academic transcripts and certificates', 'Program prerequisites and portfolio where relevant', 'Genuine Student requirement statement for visa purposes'],
    language: ['IELTS Academic, TOEFL iBT, PTE Academic or other accepted tests', 'Visa and course minimum scores may differ — check both'],
    scholarships: ['Australia Awards', 'Destination Australia', 'University international merit scholarships'],
    visa: {
      name: 'Student visa (subclass 500)',
      points: ['Confirmation of Enrolment (CoE) from a CRICOS-registered course', 'Overseas Student Health Cover (OSHC)', 'Evidence of funds and Genuine Student requirement'],
    },
    costs: { tuition: 'A$25,000 – A$50,000 per year', living: 'Check the current Department of Home Affairs financial requirement' },
    process: commonProcess,
    officialSources: [{ label: 'Department of Home Affairs – Student visa', url: 'https://immi.homeaffairs.gov.au/visas/getting-a-visa/visa-listing/student-500' }, { label: 'Study Australia', url: 'https://www.studyaustralia.gov.au' }],
  },
  {
    slug: 'germany',
    code: 'de',
    name: 'Germany',
    region: 'Europe',
    image: 'photo-1467269204594-9661b134dd2b',
    intro: 'Low or no tuition at public universities and excellence in engineering.',
    fields: ['Engineering', 'Computer Science', 'Natural Sciences', 'Economics'],
    overview:
      'Germany is popular for its strong public universities, many of which charge little or no tuition fees (some states charge non-EU students). A growing number of master’s programs are taught in English.',
    educationSystem:
      'Universities (Universitäten) focus on research; universities of applied sciences (Fachhochschulen) focus on practical, industry-linked study. Bachelor’s degrees take 3–4 years and master’s 1–2 years.',
    universities: ['Technical University of Munich', 'Ludwig Maximilian University of Munich', 'Heidelberg University', 'RWTH Aachen University', 'Humboldt University of Berlin', 'University of Stuttgart'],
    programs: ['Mechanical Engineering', 'Computer Science', 'Data Science', 'Physics', 'Economics', 'Renewable Energy'],
    requirements: ['Recognised school-leaving certificate or bachelor’s degree', 'Some applicants need a foundation year (Studienkolleg)', 'Applications via the university or uni-assist'],
    language: ['English-taught programs: IELTS or TOEFL', 'German-taught programs: TestDaF or DSH'],
    scholarships: ['DAAD Scholarships', 'Deutschlandstipendium', 'Foundation scholarships'],
    visa: {
      name: 'National visa for study',
      points: ['Admission letter from a German university', 'Proof of funds, often through a blocked account', 'Health insurance coverage'],
    },
    costs: { tuition: '€0 – €3,000 per semester at most public universities (fees vary by state)', living: 'Check the current blocked-account amount; budget about €11,000+ per year' },
    process: commonProcess,
    officialSources: [{ label: 'DAAD – Study in Germany', url: 'https://www.daad.de/en/' }],
  },
  {
    slug: 'france',
    code: 'fr',
    name: 'France',
    region: 'Europe',
    image: 'photo-1502602898657-3e91760cbb34',
    intro: 'Affordable public universities, top business schools and a world-famous culture.',
    fields: ['Business', 'Fashion & Design', 'Engineering', 'Hospitality'],
    overview:
      'France offers affordable public universities, prestigious grandes écoles and internationally recognised business schools. Many master’s programs are now available in English.',
    educationSystem:
      'The LMD system: Licence (bachelor’s, 3 years), Master (2 years) and Doctorat (3 years). Grandes écoles offer selective programs in engineering, business and public service.',
    universities: ['Sorbonne University', 'Université PSL', 'Institut Polytechnique de Paris', 'Sciences Po', 'Université Paris-Saclay', 'HEC Paris'],
    programs: ['Business & Management', 'Luxury & Fashion', 'Engineering', 'International Relations', 'Hospitality', 'Arts & Design'],
    requirements: ['Many applicants apply through the Études en France procedure (Campus France)', 'Transcripts, CV and motivation letter', 'Interviews for some programs'],
    language: ['French-taught programs: DELF/DALF or TCF', 'English-taught programs: IELTS or TOEFL'],
    scholarships: ['Eiffel Excellence Scholarship', 'Campus France scholarships', 'Institutional scholarships'],
    visa: { name: 'Long-stay student visa (VLS-TS)', points: ['Acceptance from a French institution', 'Campus France procedure where applicable', 'Proof of funds and accommodation'] },
    costs: { tuition: 'Public universities: registration fees set annually; private schools €8,000 – €30,000+', living: '€9,000 – €15,000 per year (higher in Paris)' },
    process: commonProcess,
    officialSources: [{ label: 'Campus France', url: 'https://www.campusfrance.org/en' }],
  },
  {
    slug: 'italy',
    code: 'it',
    name: 'Italy',
    region: 'Europe',
    image: 'photo-1515542622106-78bda8ba0e5b',
    intro: 'Historic universities, affordable fees and excellence in art, design and architecture.',
    fields: ['Architecture', 'Design', 'Engineering', 'Medicine'],
    overview:
      'Italy is home to some of the oldest universities in the world and is a leader in design, architecture and the arts. Public university fees are often based on family income.',
    educationSystem:
      'Laurea (bachelor’s, 3 years), Laurea Magistrale (master’s, 2 years) and Dottorato (PhD). Single-cycle degrees exist for medicine, law and architecture.',
    universities: ['Politecnico di Milano', 'University of Bologna', 'Sapienza University of Rome', 'University of Padua', 'Politecnico di Torino', 'Bocconi University'],
    programs: ['Architecture', 'Industrial Design', 'Engineering', 'Medicine (English-taught)', 'Economics', 'Fashion'],
    requirements: ['Pre-enrolment through the Universitaly portal for many applicants', 'Declaration of Value or CIMEA statement of comparability', 'Entrance tests for some programs'],
    language: ['English-taught programs: IELTS or TOEFL', 'Italian-taught programs: Italian proficiency (e.g. CILS or CELI)'],
    scholarships: ['Italian Government (MAECI) Scholarships', 'Regional DSU scholarships', 'University merit awards'],
    visa: { name: 'Type D study visa', points: ['University pre-enrolment', 'Proof of funds and accommodation', 'Health insurance'] },
    costs: { tuition: '€1,000 – €4,000 per year at many public universities; private universities higher', living: '€8,000 – €13,000 per year' },
    process: commonProcess,
    officialSources: [{ label: 'Universitaly', url: 'https://www.universitaly.it' }],
  },
  {
    slug: 'malaysia',
    code: 'my',
    name: 'Malaysia',
    region: 'Asia',
    image: 'photo-1596422846543-75c6fc197f07',
    intro: 'Affordable quality education, international branch campuses and a multicultural lifestyle.',
    fields: ['Business', 'IT', 'Engineering', 'Hospitality'],
    overview:
      'Malaysia offers affordable English-taught programs, including degrees from branch campuses of UK and Australian universities, in a modern and culturally diverse setting.',
    educationSystem:
      'Public universities, private universities and international branch campuses offer foundation programs, diplomas, bachelor’s (3–4 years), master’s and PhDs.',
    universities: ['Universiti Malaya', 'Universiti Putra Malaysia', 'Universiti Kebangsaan Malaysia', 'Taylor’s University', 'Monash University Malaysia', 'University of Nottingham Malaysia'],
    programs: ['Business', 'Computer Science', 'Engineering', 'Hospitality & Tourism', 'Pharmacy', 'Media & Communication'],
    requirements: ['Transcripts and certificates', 'Passport copy and photographs', 'Program-specific requirements'],
    language: ['IELTS, TOEFL or MUET depending on institution', 'Some universities offer English foundation courses'],
    scholarships: ['Malaysia International Scholarship (MIS)', 'University merit scholarships'],
    visa: { name: 'Student Pass', points: ['Applied through Education Malaysia Global Services (EMGS) with your institution', 'Medical screening', 'Valid passport and offer letter'] },
    costs: { tuition: 'US$4,000 – US$15,000 per year', living: 'US$5,000 – US$8,000 per year' },
    process: commonProcess,
    officialSources: [{ label: 'Education Malaysia Global Services', url: 'https://educationmalaysia.gov.my' }],
  },
  {
    slug: 'ireland',
    code: 'ie',
    name: 'Ireland',
    region: 'Europe',
    image: 'photo-1590089415225-401ed6f9db8e',
    intro: 'English-speaking, friendly and home to Europe’s leading tech companies.',
    fields: ['Computer Science', 'Data Analytics', 'Pharmaceutical Science', 'Business'],
    overview:
      'Ireland is an English-speaking EU country with strong links to global tech, pharmaceutical and finance companies. Universities offer high-quality, industry-relevant programs.',
    educationSystem:
      'Universities and technological universities offer bachelor’s (3–4 years), one-year taught master’s and PhDs, following the National Framework of Qualifications.',
    universities: ['Trinity College Dublin', 'University College Dublin', 'University of Galway', 'University College Cork', 'Dublin City University', 'University of Limerick'],
    programs: ['Computer Science', 'Data Analytics', 'Business Analytics', 'Biotechnology', 'Finance', 'Law'],
    requirements: ['Transcripts and degree certificates', 'Statement of purpose and references', 'Program-specific requirements'],
    language: ['IELTS Academic, TOEFL iBT or other accepted tests'],
    scholarships: ['Government of Ireland International Education Scholarships', 'University scholarships'],
    visa: { name: 'Study visa (long stay ‘D’) where required', points: ['Letter of acceptance and fee payment', 'Proof of funds', 'Private medical insurance'] },
    costs: { tuition: '€10,000 – €30,000 per year', living: '€10,000 – €15,000 per year (higher in Dublin)' },
    process: commonProcess,
    officialSources: [{ label: 'Irish Immigration Service – Study', url: 'https://www.irishimmigration.ie/coming-to-study-in-ireland/' }],
  },
  {
    slug: 'new-zealand',
    code: 'nz',
    name: 'New Zealand',
    region: 'Oceania',
    image: 'photo-1507699622108-4be3abd695ad',
    intro: 'Safe, beautiful and practical, with a strong focus on research and wellbeing.',
    fields: ['Agriculture', 'Environmental Science', 'IT', 'Tourism'],
    overview:
      'New Zealand’s eight universities are all internationally ranked, and the country is known for its welcoming culture, safety and outstanding natural environment.',
    educationSystem:
      'Universities, institutes of technology and private providers offer qualifications under the NZ Qualifications and Credentials Framework, from diplomas to doctorates.',
    universities: ['University of Auckland', 'University of Otago', 'Victoria University of Wellington', 'University of Canterbury', 'Massey University', 'Lincoln University'],
    programs: ['Agriculture & Food Science', 'Environmental Science', 'Information Technology', 'Engineering', 'Tourism', 'Education'],
    requirements: ['Transcripts and certificates', 'Program-specific requirements', 'Statement of purpose for postgraduate study'],
    language: ['IELTS Academic, TOEFL iBT or other accepted tests'],
    scholarships: ['Manaaki New Zealand Scholarships', 'University international scholarships'],
    visa: { name: 'Fee Paying Student Visa', points: ['Offer of place from an approved provider', 'Evidence of funds and tuition payment', 'Health and character requirements'] },
    costs: { tuition: 'NZ$22,000 – NZ$45,000 per year', living: 'Check the current Immigration New Zealand funds requirement' },
    process: commonProcess,
    officialSources: [{ label: 'Immigration New Zealand', url: 'https://www.immigration.govt.nz' }, { label: 'Study with New Zealand', url: 'https://www.studywithnewzealand.govt.nz' }],
  },
];

export const regions = ['All', ...new Set(destinations.map((d) => d.region))];
export const destinationBySlug = (slug) => destinations.find((d) => d.slug === slug);
export const destinationByName = (name) => destinations.find((d) => d.name === name);
