/**
 * Sample blog articles. Each `sections` entry renders as a heading with
 * paragraphs and an optional bullet list. Dates are ISO (YYYY-MM-DD).
 */
export const posts = [
  {
    slug: 'top-study-destinations',
    title: 'Top Study Destinations for International Students',
    category: 'Destinations',
    date: '2026-11-24',
    author: 'Sara Ahmed',
    image: 'photo-1488646953014-85cb44e25828',
    excerpt: 'Comparing ten popular countries on cost, course length, language and lifestyle to help you build your shortlist.',
    sections: [
      { p: ['Choosing a destination is one of the biggest decisions in your study abroad journey. The “best” country depends on your subject, budget, career plans and the kind of life you want while studying.'] },
      {
        h: 'What to compare',
        list: ['Tuition and living costs', 'Course length (e.g. one-year master’s in the UK and Ireland)', 'Language of instruction', 'Post-study work options (check current government rules)', 'Scholarship availability'],
      },
      { h: 'Popular choices', p: ['The UK, US, Canada and Australia remain popular for English-taught degrees, while Germany, France and Italy offer excellent value at public universities. Malaysia, Ireland and New Zealand combine quality with welcoming environments.'] },
    ],
  },
  {
    slug: 'strong-statement-of-purpose',
    title: 'How to Write a Strong Statement of Purpose',
    category: 'Applications',
    date: '2026-11-10',
    author: 'Daniyal Khan',
    image: 'photo-1455390582262-044cdead277a',
    excerpt: 'A clear structure, specific examples and genuine motivation: what admissions tutors want to see in your SOP.',
    sections: [
      { p: ['Your statement of purpose (SOP) is your chance to show who you are beyond grades. Admissions tutors look for clarity, motivation and fit with their program.'] },
      { h: 'A simple structure', list: ['Opening: what drives your interest in the subject', 'Academic background and key projects', 'Relevant experience and skills', 'Why this program and university', 'Your goals after graduation'] },
      { h: 'Common mistakes', p: ['Avoid generic statements, copying templates and listing achievements without reflection. Always write in your own words. Many universities use plagiarism and AI-detection tools.'] },
    ],
  },
  {
    slug: 'student-visa-requirements',
    title: 'Understanding Student Visa Requirements',
    category: 'Visas',
    date: '2026-10-28',
    author: 'Hina Malik',
    image: 'photo-1436491865332-7a61a109cc05',
    excerpt: 'What most student visas have in common, and why you should always follow the official government checklist.',
    sections: [
      { p: ['Every country has its own student visa rules, but most applications share a similar core. Rules change frequently, so the official government website is always the final authority.'] },
      { h: 'Documents most countries ask for', list: ['Valid passport', 'Offer or enrolment confirmation (e.g. CAS, I-20, CoE)', 'Proof of sufficient funds', 'Language test results where required', 'Health insurance and medical checks where required'] },
      { h: 'Tips', p: ['Apply as early as allowed, keep your documents consistent and be honest in every answer. A consultant can help you prepare, but visa decisions are made only by the government authority.'] },
    ],
  },
  {
    slug: 'scholarships-to-know',
    title: 'Scholarships Every International Student Should Know',
    category: 'Scholarships',
    date: '2026-10-15',
    author: 'Daniyal Khan',
    image: 'photo-1523240795612-9a054b0db644',
    excerpt: 'From Chevening to DAAD, an overview of major scholarship schemes and how to prepare a competitive application.',
    sections: [
      { p: ['Scholarships can make studying abroad far more affordable. Major government schemes are competitive, but many universities also offer merit awards that are easier to access.'] },
      { h: 'Well-known schemes', list: ['Chevening (UK)', 'Fulbright (USA)', 'DAAD (Germany)', 'Australia Awards', 'Erasmus Mundus (Europe)'] },
      { h: 'How to prepare', p: ['Start 12 months early, read the eligibility rules carefully and tailor every essay. Deadlines and conditions change each year, so always check the official scholarship website.'] },
    ],
  },
  {
    slug: 'choose-the-right-university',
    title: 'How to Choose the Right University',
    category: 'Planning',
    date: '2026-09-30',
    author: 'Omar Farooq',
    image: 'photo-1562774053-701939374585',
    excerpt: 'Rankings matter, but so do course content, location, cost and support. Here is how to build a balanced shortlist.',
    sections: [
      { p: ['Rankings are a useful starting point, but the right university is the one where you will learn well, feel supported and reach your goals.'] },
      { h: 'Look beyond rankings', list: ['Course modules and teaching style', 'Accreditation for your profession', 'Location and cost of living', 'Student support and career services', 'Graduate outcomes'] },
      { h: 'Build a balanced list', p: ['Apply to a mix of ambitious, target and safer options so you have good choices when offers arrive.'] },
    ],
  },
  {
    slug: 'application-timeline',
    title: 'Study Abroad Application Timeline',
    category: 'Planning',
    date: '2026-09-12',
    author: 'Sara Ahmed',
    image: 'photo-1506784983877-45594efa4cbe',
    excerpt: 'A month-by-month plan for a September intake, from research to arrival.',
    sections: [
      { p: ['Starting early is the single best thing you can do. Here is a typical plan for a September / October intake.'] },
      {
        h: 'Month by month',
        list: ['12–18 months before: research countries and programs', '10–12 months before: take language tests and draft your SOP', '8–10 months before: submit applications and scholarship forms', '4–6 months before: accept offers and arrange finances', '2–4 months before: apply for your visa and accommodation', '1 month before: pre-departure preparation'],
      },
    ],
  },
];

export const postCategories = ['All', ...new Set(posts.map((p) => p.category))];
