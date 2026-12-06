export const COMPANY_INFO = {
  name: 'Al Fatimiyah International',
  domain: 'https://alfatimiyahinternational.com',
  email: 'ceo@alfatimiyahinternational.com',
  ceoName: 'Syed Hasnain Haider Shah',
  ceoDesignation: 'Chief Executive Officer',
  logoPath: `${import.meta.env.BASE_URL}assets/aistudio/alfatimiyah-logo_ef5042f2.png`,
  ceoImagePath: `${import.meta.env.BASE_URL}assets/aistudio/ceo-picture_7a7e0fe7.jpeg`,
} as const;

export interface ServiceItem {
  id: string;
  slug: string;
  path: string;
  title: string;
  shortTitle: string;
  shortDescription: string;
  tagline: string;
}

export const SERVICES_LIST: ServiceItem[] = [
  {
    id: 'website-development',
    slug: 'website-development',
    path: '/services/website-development',
    title: 'Website Development',
    shortTitle: 'Website Development',
    shortDescription:
      'Modern, responsive, high-performance websites and web applications built for credibility, speed, and conversion.',
    tagline: 'Corporate platforms, e-commerce, and custom web applications.',
  },
  {
    id: 'seo',
    slug: 'seo',
    path: '/services/seo',
    title: 'Search Engine Optimization',
    shortTitle: 'SEO',
    shortDescription:
      'Technical, on-page, and authority-driven SEO strategies engineered to strengthen organic visibility and qualified traffic.',
    tagline: 'Technical audits, keyword architecture, and sustainable organic growth.',
  },
  {
    id: 'aeo',
    slug: 'aeo',
    path: '/services/aeo',
    title: 'Answer Engine Optimization',
    shortTitle: 'AEO',
    shortDescription:
      'Structured content and schema engineering designed to improve brand discoverability across conversational AI search.',
    tagline: 'Entity optimization, structured schema, and answer-ready content.',
  },
  {
    id: 'social-media-management',
    slug: 'social-media-management',
    path: '/services/social-media-management',
    title: 'Social Media Management',
    shortTitle: 'Social Media Management',
    shortDescription:
      'Consistent brand storytelling, creative campaigns, short-form video strategy, and audience engagement across key platforms.',
    tagline: 'Creative execution, content calendars, and social growth management.',
  },
  {
    id: 'custom-software-solutions',
    slug: 'custom-software-solutions',
    path: '/services/custom-software-solutions',
    title: 'Custom Software Solutions',
    shortTitle: 'Custom Software Solutions',
    shortDescription:
      'Tailored business software, CRM and ERP platforms, API integrations, and scalable cloud architectures built around your workflow.',
    tagline: 'Bespoke CRM, ERP, SaaS platforms, and system integration.',
  },
  {
    id: 'ai-services',
    slug: 'ai-services',
    path: '/services/ai-services',
    title: 'AI Services',
    shortTitle: 'AI Services',
    shortDescription:
      'Practical artificial intelligence solutions including AI assistants, workflow automation, document processing, and generative AI tools.',
    tagline: 'AI chatbots, intelligent automation, and custom AI integration.',
  },
];

// Editable social media profile placeholders. Replace '#' with official profile URLs when active.
export const SOCIAL_LINKS = [
  { id: 'facebook', name: 'Facebook', url: '#' },
  { id: 'instagram', name: 'Instagram', url: '#' },
  { id: 'linkedin', name: 'LinkedIn', url: '#' },
  { id: 'x', name: 'X', url: '#' },
  { id: 'youtube', name: 'YouTube', url: '#' },
] as const;
