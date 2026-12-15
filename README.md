# Global Pathways: Study Abroad Consultancy

A premium, multi-page website for a fictional international education consultancy, built with **React 19**, **React Router 7**, **Vite**, **Tailwind CSS v4** and **Lucide** icons. It is ready to connect to a MERN (Express/MongoDB) backend.

## Getting started

```bash
npm install
npm run dev       # http://localhost:5173
npm run build     # production build in /dist
```

Requires Node.js 20.19+ (or 22.12+). Copy `.env.example` to `.env` to configure the API URL and WhatsApp number.

## Pages

| Route                     | Page                                                                                            |
| ------------------------- | ----------------------------------------------------------------------------------------------- |
| `/`                       | Home: every section from the brief                                                              |
| `/about`                  | Story, values, team (`#team`), why choose us, process                                           |
| `/destinations`           | All 10 destinations with region filter and search                                               |
| `/destinations/:slug`     | Full country guide: overview, system, universities, programs, requirements, visa, costs, process |
| `/universities`           | University filters (country, level, subject, mode, verified partners) + program finder          |
| `/services`               | Detailed service sections (`#university-selection`, `#visa-guidance`…)                          |
| `/scholarships`           | Scholarship filters (country, level, funding) with detail modal                                 |
| `/success-stories`        | Carousel + stories filtered by country                                                          |
| `/blog`, `/blog/:slug`    | Articles with category filter, search and detail pages                                          |
| `/consultation`           | Free consultation booking form (pre-fills from `?destination=&degree=&program=`)                |
| `/contact`                | Contact details, map, WhatsApp, socials and contact form                                        |
| `/privacy-policy`, `/terms` | Legal page templates                                                                          |

## Architecture

```
src/
├── data/          destinations, universities, programs, scholarships, services,
│                  testimonials, faqs, posts, options, site (all editable sample content)
├── lib/
│   ├── api.js     ← the single data/API layer (demo mode ↔ live backend)
│   ├── validators.js, whatsapp.js, format.js, images.js
├── hooks/         useForm, useAsync, useInView, useScrolled, useLockBody, usePageTitle
├── components/
│   ├── layout/    Navbar (destinations dropdown + mobile menu), Footer (newsletter), WhatsAppFloat, ScrollManager
│   ├── cards/     DestinationCard, ServiceCard, UniversityCard, ProgramCard, ScholarshipCard, TestimonialCard, BlogCard
│   ├── sections/  Hero, AboutIntro, DestinationsGrid, ServicesGrid, UniversityExplorer, ProgramFinder,
│   │              ScholarshipExplorer, HowItWorks, WhyChooseUs, SuccessCarousel, ConsultationSection,
│   │              FAQAccordion, BlogSection, ContactSection, TeamSection, CTABanner
│   └── ui/        Button, SectionTitle, PageHeader, FormField, SelectField, Modal, Flag, VerifyNotice,
│                  FormResult, AsyncStates (loading / error / empty), WorldGraphic, …
└── pages/
```

## Connecting the backend (MERN)

Everything goes through `src/lib/api.js`:

- **Demo mode** (no `VITE_API_URL`): reads use sample data; forms validate but **send nothing**. The UI says so clearly and offers WhatsApp instead. It never shows a fake confirmed booking.
- **Live mode** (`VITE_API_URL=https://your-api.com`): the same functions call your API:

| Method | Endpoint                                                   | Used by               |
| ------ | ---------------------------------------------------------- | --------------------- |
| GET    | `/universities`                                            | University explorer   |
| GET    | `/programs?country=&degree=&subject=&intake=&budget=`      | Program finder        |
| GET    | `/scholarships`                                            | Scholarship explorer  |
| GET    | `/posts`, `/posts/:slug`                                   | Blog                  |
| POST   | `/consultations`                                           | Consultation form (return `{ reference }`) |
| POST   | `/contact`                                                 | Contact form          |
| POST   | `/newsletter`                                              | Footer newsletter     |

Response shapes match the objects in `src/data/*.js`.

## Content integrity: before going live

- **Admission, visa, language and cost information** is indicative sample content. Each destination page links to official sources; verify and update everything regularly.
- **Universities:** every record has `verifiedPartner: false`. Set it to `true` only where a signed representation agreement exists. All others are labelled “Recommendation”. No official logos are used (monogram placeholders).
- **Scholarships:** deadlines and eligibility change yearly. Each record links to its official site and has a `lastReviewed` date.
- **Success stories, team, contact details** are samples. Publish only genuine, consented testimonials and real staff details.
- **Legal pages** are templates; have them reviewed by a legal professional.
- Flags load from flagcdn.com, and photos from Unsplash. Replace them with your own assets if preferred.

## Hosting

Client-side routing is supported on Netlify (`public/_redirects`) and Vercel (`vercel.json`).
