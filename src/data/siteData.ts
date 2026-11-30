export type ServiceName =
  | 'Design & Marketing'
  | 'Real Estate & Interiors'
  | 'Study Abroad'
  | 'Education Loans';

export type SceneId =
  | 'hero'
  | 'design-marketing'
  | 'real-estate'
  | 'study-abroad'
  | 'education-loans'
  | 'about-network';

export interface VerticalData {
  id: 'design-marketing' | 'real-estate' | 'interiors' | 'study-abroad' | 'education-loans';
  index: string;
  label: string;
  name: string;
  serviceOption: ServiceName;
  route: string;
  sceneId: SceneId;
  darkTheme?: boolean;
  heading: string;
  shortDescription: string;
  content: string[];
  services: string[];
  ctaLabel: string;
  funnelTitle: string;
  funnelSubtitle: string;
  funnelAction: string;
  disclaimer?: string;
  seoTitle: string;
  seoDescription: string;
  keywords: string[];
}

export interface StudyDestination {
  id: string;
  name: string;
  code: string;
  lat: number;
  lon: number;
  highlight: string;
  focusAreas: string[];
  intakeNote: string;
}

export interface FaqItem {
  id: string;
  category: 'General' | 'Design & Marketing' | 'Real Estate' | 'Study Abroad' | 'Education Loans';
  question: string;
  answer: string;
}

export const SITE_CONFIG = {
  brandName: 'SHIVA GROUP',
  sectorsLine: 'Creative · Realty · Education · Finance',
  tagline: 'One vision. Multiple opportunities.',
  heroTagline: 'Different needs. One vision. Infinite possibilities.',
  region: 'Hyderabad, Telangana & Andhra Pradesh, India',
  city: 'Hyderabad, Telangana',
  phoneDisplay: '+91 95814 25197',
  phoneRaw: '+919581425197',
  phoneHref: 'tel:+919581425197',
  whatsappNumber: '919581425197',
  email: 'shivagroup5197@gmail.com',
  emailHref: 'mailto:shivagroup5197@gmail.com',
  address: 'Hyderabad, Telangana — Serving Telangana & Andhra Pradesh, India',
  serviceAreas: [
    'Hyderabad',
    'HITEC City & Gachibowli',
    'Jubilee Hills & Banjara Hills',
    'Secunderabad',
    'Warangal',
    'Vijayawada',
    'Visakhapatnam',
    'Telangana & Andhra Pradesh',
  ],
  socials: {
    instagram: 'https://instagram.com',
    linkedin: 'https://linkedin.com',
    facebook: 'https://facebook.com',
  },
  seo: {
    homeTitle: 'SHIVA GROUP Hyderabad | Digital Marketing, Real Estate, Study Abroad & Education Loans',
    homeDescription:
      'SHIVA GROUP in Hyderabad offers graphic design, digital marketing, residential real estate & interior sales, study abroad counselling, and education loan assistance across Telangana & Andhra Pradesh. Call +91 95814 25197.',
    homeKeywords: [
      'SHIVA GROUP Hyderabad',
      'Digital marketing services Hyderabad',
      'Graphic design & branding agency Hyderabad',
      'Real estate & residential properties Hyderabad',
      'Interior sales Hyderabad',
      'Study abroad consultants Hyderabad',
      'Overseas education consultants Telangana',
      'Education loan assistance Hyderabad',
      'Education loan for studying abroad',
    ],
  },
} as const;

export function buildWhatsAppUrl(service?: string, customNote?: string): string {
  const parts = ['Hello SHIVA GROUP,'];
  if (service) {
    parts.push(`I would like to inquire about ${service}.`);
  } else {
    parts.push('I would like to discuss my requirements.');
  }
  if (customNote) {
    parts.push(customNote);
  }
  const text = encodeURIComponent(parts.join(' '));
  return `https://wa.me/${SITE_CONFIG.whatsappNumber}?text=${text}`;
}

export const CORE_VERTICALS: VerticalData[] = [
  {
    id: 'design-marketing',
    index: '01',
    label: '01 · Creative & Growth',
    name: 'Design & Marketing',
    serviceOption: 'Design & Marketing',
    route: '/design-marketing',
    sceneId: 'design-marketing',
    darkTheme: false,
    heading: 'Ideas deserve more than just good visuals.',
    shortDescription:
      'Graphic design, brand identity, creative advertising, social media marketing and digital growth campaigns in Hyderabad.',
    content: [
      'We help businesses create a strong brand identity, communicate effectively, and build a meaningful digital presence through thoughtful graphic design and digital marketing services in Hyderabad.',
      'Our approach combines creativity, strategic thinking and local audience understanding to help brands across Telangana and Andhra Pradesh stand out and generate qualified inquiries.',
    ],
    services: [
      'Graphic Design',
      'Logo & Brand Identity',
      'Creative Strategy',
      'Social Media Design',
      'Social Media Marketing',
      'Digital Marketing',
      'Advertising Creatives',
      'Campaign Design',
      'Marketing Content',
      'Business Promotion',
      'Visual Communication',
    ],
    ctaLabel: 'Build Your Brand With Us',
    funnelTitle: 'Get a Brand & Marketing Consultation',
    funnelSubtitle:
      'Share your business stage and growth goals to request a tailored branding, graphic design, or digital marketing quote.',
    funnelAction: 'Request a Brand Quote',
    seoTitle: 'Graphic Design & Digital Marketing Services in Hyderabad | SHIVA GROUP',
    seoDescription:
      'Top branding, graphic design, advertising creatives, social media marketing, and digital marketing services in Hyderabad by SHIVA GROUP. Contact +91 95814 25197.',
    keywords: [
      'Graphic design services in Hyderabad',
      'Digital marketing services Hyderabad',
      'Branding agency Hyderabad',
      'Social media marketing Hyderabad',
      'Creative agency Hyderabad',
      'Advertising design services',
      'Business branding services Hyderabad',
    ],
  },
  {
    id: 'real-estate',
    index: '02',
    label: '02 · Property & Living',
    name: 'Real Estate & Interiors',
    serviceOption: 'Real Estate & Interiors',
    route: '/real-estate',
    sceneId: 'real-estate',
    darkTheme: true,
    heading: 'Find a place that feels like your future.',
    shortDescription:
      'Residential property sales, curated apartments, villa opportunities and turnkey home interior sales in Hyderabad.',
    content: [
      'Finding the right residential property in Hyderabad is more than a transaction. It is about choosing the right location, long-term value, lifestyle and future.',
      'SHIVA GROUP connects homebuyers and investors with verified apartment sales, villa opportunities, real estate consultation and interior sales solutions across Hyderabad, Telangana and Andhra Pradesh.',
    ],
    services: [
      'Residential Property Sales',
      'Property Discovery',
      'Real Estate Marketing',
      'Property Consultation',
      'Apartment Sales',
      'Villa Opportunities',
      'Interior Sales',
      'Interior Solutions',
    ],
    ctaLabel: 'Explore Property Opportunities',
    funnelTitle: 'Find a Property or Interior Solution',
    funnelSubtitle:
      'Tell us your preferred Hyderabad corridor, home format, or interior scope to schedule a consultation call.',
    funnelAction: 'Schedule a Property Call',
    seoTitle: 'Real Estate, Residential Properties & Interior Sales in Hyderabad | SHIVA GROUP',
    seoDescription:
      'Explore residential property sales, apartments, villas, property consultation, and interior sales in Hyderabad with SHIVA GROUP. Call +91 95814 25197.',
    keywords: [
      'Real estate Hyderabad',
      'Residential properties in Hyderabad',
      'Property sales Hyderabad',
      'Apartments for sale Hyderabad',
      'Villa opportunities Hyderabad',
      'Real estate consultation Hyderabad',
      'Interior sales Hyderabad',
    ],
  },
  {
    id: 'study-abroad',
    index: '03',
    label: '03 · Global Education',
    name: 'Study Abroad',
    serviceOption: 'Study Abroad',
    route: '/study-abroad',
    sceneId: 'study-abroad',
    darkTheme: true,
    heading: 'Your ambitions have no borders.',
    shortDescription:
      'Overseas education counselling, university shortlisting, course selection and admissions guidance for UK, USA, Canada, Australia & Europe.',
    content: [
      'Planning to study abroad from India requires clarity across university discovery, course selection, entry requirements, applications and pre-departure preparation.',
      'As overseas education consultants in Hyderabad serving Telangana and Andhra Pradesh, SHIVA GROUP guides students toward leading international universities across the UK, USA, Canada, Australia, Ireland, France and Germany.',
    ],
    services: [
      'Study Abroad Counselling',
      'University Selection',
      'Course Selection',
      'International Admissions',
      'Application Assistance',
      'Country Exploration',
      'Student Guidance',
      'Study Pathway Planning',
    ],
    ctaLabel: 'Start Your Study Abroad Journey',
    funnelTitle: 'Talk to an Overseas Education Advisor',
    funnelSubtitle:
      'Share your academic profile and target study country to receive structured university and course guidance.',
    funnelAction: 'Start Your Study Profile',
    seoTitle: 'Study Abroad Consultants Hyderabad | Overseas Education Guidance | SHIVA GROUP',
    seoDescription:
      'Trusted study abroad consultants in Hyderabad & Telangana for UK, USA, Canada, Australia, Ireland, France & Germany university admissions. Call +91 95814 25197.',
    keywords: [
      'Study abroad consultants Hyderabad',
      'Overseas education consultants Telangana',
      'Study in UK from India',
      'Study in USA from India',
      'Study in Canada from India',
      'Study in Australia from India',
      'International university admissions Hyderabad',
      'Overseas education guidance',
    ],
  },
  {
    id: 'education-loans',
    index: '04',
    label: '04 · Education Finance',
    name: 'Education Loans',
    serviceOption: 'Education Loans',
    route: '/education-loans',
    sceneId: 'education-loans',
    darkTheme: false,
    heading: 'The right financial support can move your future forward.',
    shortDescription:
      'Education loan option exploration, documentation checklists and student financing assistance for international higher education.',
    content: [
      'Financing higher education is a critical milestone in every international student’s journey.',
      'SHIVA GROUP provides structured education loan guidance in Hyderabad to help students explore overseas education financing options, organize required documentation and navigate the application process clearly.',
    ],
    services: [
      'Education Loan Assistance',
      'Loan Option Exploration',
      'Student Financial Guidance',
      'Documentation Guidance',
      'Education Financing Support',
      'Loan Application Assistance',
    ],
    ctaLabel: 'Explore Education Loan Assistance',
    funnelTitle: 'Check Available Loan Assistance',
    funnelSubtitle:
      'Request clear guidance on overseas education loan options and documentation checklists for your target university.',
    funnelAction: 'Request Loan Guidance',
    disclaimer:
      'SHIVA GROUP provides education loan assistance and process guidance. Final loan eligibility, interest rates, approval decisions, and terms are determined solely by the respective lending institutions.',
    seoTitle: 'Education Loan Assistance for Study Abroad Hyderabad | SHIVA GROUP',
    seoDescription:
      'Explore overseas education loan options, documentation guidance, and student financing assistance in Hyderabad with SHIVA GROUP. Call +91 95814 25197.',
    keywords: [
      'Education loan for studying abroad',
      'Study abroad loan assistance Hyderabad',
      'Overseas education financing India',
      'Education loan guidance Hyderabad',
      'International education loan assistance Telangana',
    ],
  },
];

export const INTERIORS_VERTICAL: VerticalData = {
  id: 'interiors',
  index: '02B',
  label: '02B · Interior Living',
  name: 'Interior Sales & Solutions',
  serviceOption: 'Real Estate & Interiors',
  route: '/interiors',
  sceneId: 'real-estate',
  darkTheme: false,
  heading: 'Spaces shaped around the way you live.',
  shortDescription:
    'Thoughtful residential interior sales and tailored living solutions for apartments, villas and newly acquired homes in Hyderabad.',
  content: [
    'Acquiring a residential property is only the beginning. Turning an apartment or villa into a refined, functional home requires balanced spatial planning, quality finishes and reliable execution.',
    'SHIVA GROUP connects homeowners and property buyers across Hyderabad, Telangana and Andhra Pradesh with curated interior sales solutions aligned with their lifestyle, handover timelines and budget expectations.',
  ],
  services: [
    'Interior Sales',
    'Modular Kitchen Solutions',
    'Wardrobe & Storage Systems',
    'Living & Dining Space Concepts',
    'Apartment Turnkey Interiors',
    'Villa Interior Coordination',
    'Lighting & Material Selection',
    'Interior Consultation',
  ],
  ctaLabel: 'Discuss Interior Solutions',
  funnelTitle: 'Plan Your Home Interiors',
  funnelSubtitle:
    'Share your property type, handover timeline, and space requirements to connect with our interior sales specialists.',
  funnelAction: 'Request Interior Consultation',
  seoTitle: 'Interior Sales & Residential Interior Solutions in Hyderabad | SHIVA GROUP',
  seoDescription:
    'Explore modern apartment and villa interior sales and residential living solutions in Hyderabad with SHIVA GROUP. Contact +91 95814 25197.',
  keywords: [
    'Interior sales Hyderabad',
    'Home interior solutions Hyderabad',
    'Apartment interiors Hyderabad',
    'Villa interior sales Telangana',
  ],
};

export const STUDY_DESTINATIONS: StudyDestination[] = [
  {
    id: 'uk',
    name: 'United Kingdom',
    code: 'UK',
    lat: 53.5,
    lon: -2.5,
    highlight: 'Focused one-year master’s programs and globally recognized research universities.',
    focusAreas: ['Data Science & AI', 'Management & Finance', 'Engineering'],
    intakeNote: 'Primary intakes in September and January',
  },
  {
    id: 'usa',
    name: 'United States',
    code: 'USA',
    lat: 39.5,
    lon: -98.35,
    highlight: 'Flexible interdisciplinary curricula, STEM innovation hubs and deep research labs.',
    focusAreas: ['Computer Science', 'STEM & Robotics', 'MBA & Analytics'],
    intakeNote: 'Major intakes in Fall (Aug/Sep) and Spring (Jan)',
  },
  {
    id: 'canada',
    name: 'Canada',
    code: 'CAN',
    lat: 56.13,
    lon: -106.34,
    highlight: 'Career-oriented degrees, co-op academic pathways and welcoming multicultural campuses.',
    focusAreas: ['Applied Computing', 'Supply Chain', 'Healthcare & Biotech'],
    intakeNote: 'Intakes across September, January and May',
  },
  {
    id: 'australia',
    name: 'Australia',
    code: 'AUS',
    lat: -25.27,
    lon: 133.77,
    highlight: 'Industry-integrated coursework across metropolitan campuses with strong student support.',
    focusAreas: ['Information Technology', 'Civil & Mining Engineering', 'Business'],
    intakeNote: 'Primary intakes in February and July',
  },
  {
    id: 'ireland',
    name: 'Ireland',
    code: 'IRL',
    lat: 53.41,
    lon: -8.24,
    highlight: 'European technology and pharmaceutical corridor with English-taught specialized degrees.',
    focusAreas: ['Cloud & Cybersecurity', 'Pharmaceutical Sciences', 'FinTech'],
    intakeNote: 'Main intake in September with selective January entries',
  },
  {
    id: 'france',
    name: 'France',
    code: 'FRA',
    lat: 46.22,
    lon: 2.21,
    highlight: 'Renowned Grande École business institutions, design heritage and engineering programs.',
    focusAreas: ['Luxury & Brand Management', 'Aerospace & Energy', 'International Business'],
    intakeNote: 'Autumn and Spring English-taught intakes',
  },
  {
    id: 'germany',
    name: 'Germany',
    code: 'DEU',
    lat: 51.16,
    lon: 10.45,
    highlight: 'Precision engineering excellence, applied sciences universities and strong research funding.',
    focusAreas: ['Mechanical & Automotive', 'Renewable Systems', 'Embedded AI'],
    intakeNote: 'Winter (October) and Summer (April) semesters',
  },
];

export const WHY_SHIVA_ITEMS = [
  {
    index: '01',
    title: 'Multiple Services. One Platform.',
    description:
      'Access creative, property, education and finance-related services through one unified business ecosystem.',
  },
  {
    index: '02',
    title: 'Requirement-Driven Approach',
    description:
      'We understand the requirement first, rather than offering unnecessary services or one-size-fits-all packages.',
  },
  {
    index: '03',
    title: 'Creative & Practical Thinking',
    description:
      'Combining sharp creative ideas with real-world execution and practical guidance across every vertical.',
  },
  {
    index: '04',
    title: 'Built Around Relationships',
    description:
      'Clear communication, customer-focused guidance and long-term connections that grow alongside your goals.',
  },
];

export const PROCESS_STEPS = [
  {
    step: '01',
    title: 'Understand',
    description: 'We learn about your goals, needs, budget and requirements.',
  },
  {
    step: '02',
    title: 'Explore',
    description: 'We explore relevant options, ideas and opportunities.',
  },
  {
    step: '03',
    title: 'Plan',
    description: 'We help you understand the available approach and next steps.',
  },
  {
    step: '04',
    title: 'Move Forward',
    description: 'We connect you with the service and assistance relevant to your journey.',
  },
];

export const SELECTOR_OPTIONS: Array<{
  id: string;
  symbol: string;
  title: string;
  prompt: string;
  service: ServiceName;
  detailHint: string;
}> = [
  {
    id: 'creative',
    symbol: '✦',
    title: 'Creative & Marketing',
    prompt: 'I want to grow my business or brand.',
    service: 'Design & Marketing',
    detailHint: 'Brand identity, graphic design, social media or digital marketing',
  },
  {
    id: 'real-estate',
    symbol: '⌂',
    title: 'Real Estate',
    prompt: "I'm looking for a property or interiors.",
    service: 'Real Estate & Interiors',
    detailHint: 'Apartments, villas, residential sales or interior solutions',
  },
  {
    id: 'study-abroad',
    symbol: '◎',
    title: 'Study Abroad',
    prompt: 'I want to study in another country.',
    service: 'Study Abroad',
    detailHint: 'University selection, course guidance & overseas admissions',
  },
  {
    id: 'education-loan',
    symbol: '↗',
    title: 'Education Loan',
    prompt: 'I need help with education financing.',
    service: 'Education Loans',
    detailHint: 'Loan option exploration & documentation guidance',
  },
];

export const FAQ_ITEMS: FaqItem[] = [
  {
    id: 'gen-1',
    category: 'General',
    question: 'What is SHIVA GROUP?',
    answer:
      'SHIVA GROUP is a multi-sector business in Hyderabad offering creative and digital marketing services, real estate and interior sales, study abroad guidance, and education loan assistance.',
  },
  {
    id: 'gen-2',
    category: 'General',
    question: 'What services does SHIVA GROUP provide?',
    answer:
      'Our services include graphic design, branding, digital marketing, residential property sales, interior sales, overseas education counselling, university admissions assistance and education loan support.',
  },
  {
    id: 'gen-3',
    category: 'General',
    question: 'Where is SHIVA GROUP located?',
    answer:
      'SHIVA GROUP operates from Hyderabad, Telangana, serving clients across Hyderabad, Telangana and Andhra Pradesh.',
  },
  {
    id: 'gen-4',
    category: 'General',
    question: 'How can I contact SHIVA GROUP?',
    answer:
      'You can contact SHIVA GROUP by calling or WhatsApping +91 95814 25197, emailing shivagroup5197@gmail.com, or submitting our website inquiry form.',
  },
  {
    id: 'dm-1',
    category: 'Design & Marketing',
    question: 'Do you offer graphic design and digital marketing services in Hyderabad?',
    answer:
      'Yes. We provide graphic design, brand identity, advertising creatives, social media design and digital marketing solutions for businesses across Hyderabad, Telangana and Andhra Pradesh.',
  },
  {
    id: 'dm-2',
    category: 'Design & Marketing',
    question: 'Can you help a new business establish its brand identity?',
    answer:
      'Yes. We help new and growing businesses develop their visual identity, creative communication and promotional design requirements.',
  },
  {
    id: 're-1',
    category: 'Real Estate',
    question: 'Can I contact SHIVA GROUP for property sales in Hyderabad?',
    answer:
      'Yes. You can contact us to explore curated residential property opportunities, apartments, villas and real estate consultation in Hyderabad.',
  },
  {
    id: 're-2',
    category: 'Real Estate',
    question: 'Do you offer interior sales?',
    answer:
      'We offer residential interior sales and living solutions for apartments and villas. Contact our team at +91 95814 25197 to discuss your requirements.',
  },
  {
    id: 'sa-1',
    category: 'Study Abroad',
    question: 'Can SHIVA GROUP help me study abroad from India?',
    answer:
      'We help students from Hyderabad, Telangana and Andhra Pradesh explore international education opportunities, university selection, course options and admission guidance.',
  },
  {
    id: 'sa-2',
    category: 'Study Abroad',
    question: 'Which countries can I explore for overseas education?',
    answer:
      'Students can enquire about destinations such as the UK, USA, Canada, Australia, Ireland, France, Germany and other international study destinations, depending on available services and eligibility.',
  },
  {
    id: 'el-1',
    category: 'Education Loans',
    question: 'Does SHIVA GROUP provide education loans?',
    answer:
      'We assist students in exploring education financing options and navigating the education loan assistance process. Loan approval and terms are determined by the respective lending institutions.',
  },
];
