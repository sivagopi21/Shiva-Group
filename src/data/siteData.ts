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
  phoneDisplay: '+91 40 4820 9100',
  phoneHref: 'tel:+914048209100',
  whatsappNumber: '914048209100',
  email: 'hello@shivagroup.in',
  emailHref: 'mailto:hello@shivagroup.in',
  address: 'Financial District & Jubilee Hills Corridor, Hyderabad, Telangana, India',
  socials: {
    instagram: 'https://instagram.com',
    linkedin: 'https://linkedin.com',
    facebook: 'https://facebook.com',
  },
  seo: {
    homeTitle: 'SHIVA GROUP | Digital Marketing, Real Estate & Study Abroad Hyderabad',
    homeDescription:
      'SHIVA GROUP offers creative design, digital marketing, real estate, interior sales, study abroad guidance and education loan assistance in Hyderabad, Telangana.',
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
      'Graphic design, brand identity, creative advertising, digital marketing and structured business promotion for growing enterprises.',
    content: [
      'We help businesses create a strong brand identity, communicate effectively, and build a meaningful digital presence through thoughtful design and marketing.',
      'Our approach combines creativity, strategic thinking and audience understanding to help brands stand out in a competitive market across Hyderabad, Telangana and Andhra Pradesh.',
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
    funnelTitle: 'Get a Brand Consultation',
    funnelSubtitle: 'Share your business stage and marketing goals to request a tailored branding or digital campaign quote.',
    funnelAction: 'Request a Brand Quote',
    seoTitle: 'Graphic Design & Digital Marketing Services in Hyderabad | SHIVA GROUP',
    seoDescription:
      'Build your brand with graphic design, branding, creative advertising and digital marketing services from SHIVA GROUP in Hyderabad.',
    keywords: [
      'Graphic design services in Hyderabad',
      'Digital marketing services Hyderabad',
      'Branding agency Hyderabad',
      'Social media marketing Hyderabad',
      'Creative agency Hyderabad',
      'Advertising design services',
      'Business branding services',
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
      'Residential property sales, curated apartment and villa opportunities, real estate marketing and turnkey interior sales.',
    content: [
      'Finding the right property is more than a transaction. It is about choosing the right location, investment, lifestyle and future.',
      'SHIVA GROUP connects customers with residential property opportunities and interior sales solutions across Hyderabad, Telangana and Andhra Pradesh based on their preferences, needs and aspirations.',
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
    funnelSubtitle: 'Tell us your preferred Hyderabad corridor, home type, or interior scope to schedule a consultation call.',
    funnelAction: 'Schedule a Property Call',
    seoTitle: 'Real Estate & Property Sales in Hyderabad | SHIVA GROUP',
    seoDescription:
      'Explore property opportunities, residential real estate and interior sales with SHIVA GROUP. Connect with us for property-related requirements in Hyderabad.',
    keywords: [
      'Real estate Hyderabad',
      'Residential properties in Hyderabad',
      'Property sales Hyderabad',
      'Apartments for sale Hyderabad',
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
      'Overseas education counselling, university discovery, course selection, international admissions and pathway planning.',
    content: [
      'Planning to study abroad can be overwhelming. Finding the right university, selecting a course, understanding entry requirements, managing applications and preparing for your international journey require clarity and proper guidance.',
      'We help students from Telangana, Andhra Pradesh and across India explore overseas education opportunities and navigate their study-abroad journey with informed guidance.',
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
    funnelTitle: 'Talk to an Education Advisor',
    funnelSubtitle: 'Share your academic background and target destination to start building your overseas study profile.',
    funnelAction: 'Start Your Study Profile',
    seoTitle: 'Study Abroad & Overseas Education Guidance | SHIVA GROUP',
    seoDescription:
      'Explore overseas education, international universities, course selection and admission guidance with SHIVA GROUP.',
    keywords: [
      'Study abroad consultants Hyderabad',
      'Overseas education consultants Telangana',
      'Study in UK from India',
      'Study in Canada from India',
      'Study in Australia from India',
      'International university admissions',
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
      'Education loan option exploration, documentation guidance and structured financing support for higher education.',
    content: [
      'Financing higher education is an important part of the study-abroad journey.',
      'SHIVA GROUP helps students explore education loan options, understand the assistance process, and navigate financial documentation requirements for pursuing their academic goals.',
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
    funnelSubtitle: 'Request structured guidance on education loan options and required documentation for your target study destination.',
    funnelAction: 'Request Loan Guidance',
    disclaimer:
      'SHIVA GROUP provides education loan assistance and process guidance. Final loan eligibility, interest rates, approval decisions, and terms are determined solely by the respective lending institutions.',
    seoTitle: 'Education Loan Assistance for Study Abroad | SHIVA GROUP',
    seoDescription:
      'Explore education loan options, financing requirements and loan assistance guidance for your international higher education journey with SHIVA GROUP.',
    keywords: [
      'Education loan for studying abroad',
      'Study abroad loan assistance',
      'Overseas education financing',
      'Education loan guidance Hyderabad',
      'International education loan assistance',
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
    'SHIVA GROUP connects homeowners and property buyers across Hyderabad with curated interior sales solutions aligned with their lifestyle, timelines and budget expectations.',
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
  funnelSubtitle: 'Share your property type, handover timeline, and space requirements to connect with our interior sales specialists.',
  funnelAction: 'Request Interior Consultation',
  seoTitle: 'Interior Sales & Residential Interior Solutions Hyderabad | SHIVA GROUP',
  seoDescription:
    'Explore residential interior sales and home interior solutions in Hyderabad with SHIVA GROUP for modern apartments and villas.',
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
      'SHIVA GROUP is a multi-sector business offering creative and digital marketing services, real estate and interior sales, study abroad guidance, and education loan assistance.',
  },
  {
    id: 'gen-2',
    category: 'General',
    question: 'What services does SHIVA GROUP provide?',
    answer:
      'Our services include graphic design, branding, digital marketing, property sales, interior sales, overseas education guidance, university admissions assistance and education loan support.',
  },
  {
    id: 'gen-3',
    category: 'General',
    question: 'Where is SHIVA GROUP located?',
    answer:
      'SHIVA GROUP operates from Hyderabad, Telangana, serving clients across Telangana and Andhra Pradesh.',
  },
  {
    id: 'gen-4',
    category: 'General',
    question: 'How can I contact SHIVA GROUP?',
    answer:
      'You can contact us through our website inquiry form, phone, email or WhatsApp to discuss your requirement.',
  },
  {
    id: 'dm-1',
    category: 'Design & Marketing',
    question: 'Do you offer graphic design and digital marketing services?',
    answer:
      'Yes. We provide creative design, branding, advertising creatives, social media design and digital marketing solutions for businesses.',
  },
  {
    id: 'dm-2',
    category: 'Design & Marketing',
    question: 'Can you help a new business establish its brand identity?',
    answer:
      'Yes. We help businesses develop their visual identity, creative communication and promotional design requirements.',
  },
  {
    id: 're-1',
    category: 'Real Estate',
    question: 'Can I contact SHIVA GROUP for property sales?',
    answer:
      'Yes. You can contact us to explore property opportunities and discuss your residential or real estate requirements.',
  },
  {
    id: 're-2',
    category: 'Real Estate',
    question: 'Do you offer interior sales?',
    answer:
      'We offer interior-related sales and solutions. Contact our team to discuss your requirements.',
  },
  {
    id: 'sa-1',
    category: 'Study Abroad',
    question: 'Can SHIVA GROUP help me study abroad?',
    answer:
      'We help students explore international education opportunities, university selection, course options and admission guidance.',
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
