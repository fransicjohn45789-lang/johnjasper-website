export type PageRoute =
  | 'home'
  | 'real-estate'
  | 'industries'
  | 'portfolio'
  | 'project'
  | 'services'
  | 'contact';

export type PortfolioCategory =
  | 'All'
  | 'Real Estate'
  | 'Websites'
  | 'Automation & AI'
  | 'CRM & Operations'
  | 'Media & Social'
  | 'Other Industries';

export type RealEstateSubCategory =
  | 'All'
  | 'Websites & Launches'
  | 'Enquiry & Messaging'
  | 'CRM & Management'
  | 'Matching & Booking'
  | 'Media & Social';

export interface ProjectArtifact {
  id: 'workflow' | 'schema' | 'templates' | 'handover' | 'hosting';
  label: string;
  summary: string;
  items: {
    heading: string;
    detail: string;
    code?: string;
  }[];
}

export interface PortfolioConcept {
  slug: string;
  orderNumber: string;
  title: string;
  fictionalBrand: string;
  subtitle: string;
  industry: 'Real Estate' | 'Hospitality' | 'Home Services' | 'Local Retail';
  realEstateGroup?: Exclude<RealEstateSubCategory, 'All'>;
  categories: Exclude<PortfolioCategory, 'All'>[];
  featuredOnHome: boolean;
  label: string;
  accentHex: string;
  surfaceMode: 'light' | 'dark';
  imageKey?: keyof typeof import('../data/assets').ASSETS;
  overview: string;
  operationalProblem: string;
  systemSolution: string;
  deliverables: string[];
  humanHandoverNote: string;
  artifacts: ProjectArtifact[];
  demoType:
    | 'luxury-residential'
    | 'commercial-platform'
    | 'ai-receptionist'
    | 'whatsapp-hub'
    | 'crm-dashboard'
    | 'property-matcher'
    | 'viewing-scheduler'
    | 'rental-management'
    | 'social-publishing'
    | 'promo-video'
    | 'developer-launch'
    | 'investor-qualification'
    | 'hospitality-concierge'
    | 'trades-dispatch'
    | 'retail-catalog';
}

export interface RealEstateServicePillar {
  index: string;
  title: string;
  description: string;
  services: {
    name: string;
    outcome: string;
  }[];
}

export interface IndustryProfile {
  id: string;
  title: string;
  featured?: boolean;
  route?: PageRoute;
  summary: string;
  workflows: string[];
  conceptCount: number;
}
