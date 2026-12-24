export type PageRoute =
  | 'home'
  | 'services'
  | 'service-detail'
  | 'real-estate'
  | 'industries'
  | 'portfolio'
  | 'project'
  | 'contact';

export type PortfolioCategory =
  | 'All'
  | 'Real Estate'
  | 'AI Agents & Receptionists'
  | 'Business Automation & CRM'
  | 'Website Development'
  | 'Shopify & Ecommerce'
  | 'Social Media Automation'
  | 'AI Video'
  | 'Author Publicity';

export type RealEstateSubCategory =
  | 'All'
  | 'Websites & Launches'
  | 'Enquiry & Messaging'
  | 'CRM & Management'
  | 'Matching & Booking'
  | 'Media & Social';

export interface ProjectArtifact {
  id: 'workflow' | 'schema' | 'templates' | 'handover' | 'delivery';
  label: string;
  summary: string;
  items: {
    heading: string;
    detail: string;
    code?: string;
  }[];
}

export type DemoType =
  // 12 preserved Real Estate interactive demos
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
  // New distinct interactive archetypes for the remaining 38 concepts
  | 'agent-desk'
  | 'workflow-mapper'
  | 'website-showcase'
  | 'shopify-storefront'
  | 'social-calendar'
  | 'video-storyboard'
  | 'author-campaign';

export interface DemoConfig {
  tagline: string;
  primaryMetricLabel: string;
  primaryMetricValue: string;
  secondaryMetricLabel: string;
  secondaryMetricValue: string;
  // Used by agent-desk
  chatPrompts?: {
    label: string;
    customer: string;
    assistant: string;
    action: string;
    handover?: boolean;
  }[];
  // Used by workflow-mapper
  steps?: {
    title: string;
    channel: string;
    detail: string;
    handover?: boolean;
  }[];
  // Used by website-showcase
  navItems?: string[];
  sections?: { title: string; body: string }[];
  // Used by shopify-storefront
  products?: { name: string; sku: string; price: number; detail: string }[];
  // Used by social-calendar
  posts?: { channel: 'Instagram' | 'TikTok' | 'Facebook' | 'YouTube'; format: string; day: string; caption: string }[];
  // Used by video-storyboard
  scenes?: { time: string; title: string; voiceover: string; formatNote: string }[];
  // Used by author-campaign
  campaigns?: { stage: string; channel: string; deliverable: string; status: string }[];
}

export interface PortfolioConcept {
  slug: string;
  orderNumber: string;
  title: string;
  fictionalBrand: string;
  subtitle: string;
  industry: string;
  primaryCategory: Exclude<PortfolioCategory, 'All'>;
  realEstateGroup?: Exclude<RealEstateSubCategory, 'All'>;
  categories: Exclude<PortfolioCategory, 'All'>[];
  featuredOnHome: boolean;
  label: 'Concept build';
  accentHex: string;
  surfaceMode: 'light' | 'dark';
  imageKey?: keyof typeof import('../data/assets').ASSETS;
  overview: string;
  operationalProblem: string;
  systemSolution: string;
  deliverables: string[];
  humanHandoverNote: string;
  artifacts: ProjectArtifact[];
  demoType: DemoType;
  demoConfig?: DemoConfig;
}

export interface ServicePageData {
  slug: string;
  index: string;
  title: string;
  shortTitle: string;
  secondary?: boolean;
  dedicatedRoute?: PageRoute;
  contactEmail: 'service' | 'web';
  headline: string;
  summary: string;
  problemsSolved: string[];
  whatWeBuild: { name: string; detail: string }[];
  integrations: string[];
  handoverRules: string[];
  relatedCategory: Exclude<PortfolioCategory, 'All'>;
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
  relatedCategory: Exclude<PortfolioCategory, 'All'>;
}
