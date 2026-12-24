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
  | 'Websites'
  | 'Shopify'
  | 'AI and Automation'
  | 'AI Video';

export type RealEstateSubCategory =
  | 'All'
  | 'Websites & Launches'
  | 'Enquiry & Messaging'
  | 'CRM & Management'
  | 'Matching & Booking'
  | 'Media & Social';

export type ProjectStatusLabel =
  | 'Technical demonstration'
  | 'Educational technical reference'
  | 'Concept build'
  | 'Video storyboard (media pending)';

export interface EvidenceImage {
  src: string;
  alt: string;
  caption: string;
  width: number;
  height: number;
  redactionNote?: string;
}

export interface VideoMediaAsset {
  src: string;
  poster: string;
  width: number;
  height: number;
  durationLabel: string;
  durationSeconds: number;
  orientation: 'landscape' | 'portrait';
  alt: string;
}

export interface WorkflowStage {
  stage: string;
  title: string;
  detail: string;
}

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
  // Additional concept archetypes
  | 'agent-desk'
  | 'workflow-mapper'
  | 'website-showcase'
  | 'shopify-storefront'
  | 'social-calendar'
  | 'video-storyboard'
  // Genuine uploaded evidence types
  | 'technical-screenshot'
  | 'video-demo';

export interface DemoConfig {
  tagline: string;
  primaryMetricLabel: string;
  primaryMetricValue: string;
  secondaryMetricLabel: string;
  secondaryMetricValue: string;
  chatPrompts?: {
    label: string;
    customer: string;
    assistant: string;
    action: string;
    handover?: boolean;
  }[];
  steps?: {
    title: string;
    channel: string;
    detail: string;
    handover?: boolean;
  }[];
  navItems?: string[];
  sections?: { title: string; body: string }[];
  products?: { name: string; sku: string; price: number; detail: string }[];
  posts?: {
    channel: 'Instagram' | 'TikTok' | 'Facebook' | 'YouTube' | 'LinkedIn' | 'X';
    format: string;
    day: string;
    caption: string;
  }[];
  scenes?: { time: string; title: string; voiceover: string; formatNote: string }[];
}

export interface PortfolioConcept {
  slug: string;
  orderNumber: string;
  title: string;
  fictionalBrand: string;
  subtitle: string;
  industry: string;
  industryTags?: string[];
  primaryCategory: Exclude<PortfolioCategory, 'All'>;
  realEstateGroup?: Exclude<RealEstateSubCategory, 'All'>;
  isRealEstate?: boolean;
  isRealEvidence?: boolean;
  isPlayableVideo?: boolean;
  categories: Exclude<PortfolioCategory, 'All'>[];
  featuredOnHome: boolean;
  label: ProjectStatusLabel;
  accentHex: string;
  surfaceMode: 'light' | 'dark';
  imageKey?: keyof typeof import('../data/assets').ASSETS;
  evidenceImages?: EvidenceImage[];
  videoAsset?: VideoMediaAsset;
  technologies?: string[];
  businessApplications?: string[];
  intendedBenefits?: string[];
  workflowStages?: WorkflowStage[];
  architectureSummary?: string;
  systemOutput?: string;
  ownershipNotice?: string;
  uncertainItems?: string[];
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
  featuredProjectSlugs?: string[];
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
  problemSolved: string;
  workflows: string[];
  relatedCategory: Exclude<PortfolioCategory, 'All'>;
}
