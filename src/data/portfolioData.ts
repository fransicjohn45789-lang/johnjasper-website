import type { PortfolioCategory, PortfolioConcept } from '../types/site';
import { TECHNICAL_EVIDENCE_PROJECTS } from './conceptsTechnicalEvidence';
import { REAL_ESTATE_CONCEPTS_DATA } from './conceptsRealEstate';
import { AGENTS_AND_OPS_CONCEPTS } from './conceptsAgentsAndOps';
import { WEB_AND_MEDIA_CONCEPTS } from './conceptsWebAndMedia';

// Exact 37 distinct published portfolio projects (zero duplicates, zero unfinished storyboards):
// AI and Automation: 19 (6 genuine uploaded evidence + 8 Real Estate + 5 additional concepts)
// Websites: 9 (3 Real Estate + 6 multi-industry)
// Shopify: 9
// AI Video: 2 (the 2 real playable MP4 video references, cross-listed from AI and Automation)
export const PORTFOLIO_CONCEPTS: PortfolioConcept[] = [
  ...TECHNICAL_EVIDENCE_PROJECTS,
  ...AGENTS_AND_OPS_CONCEPTS,
  ...REAL_ESTATE_CONCEPTS_DATA,
  ...WEB_AND_MEDIA_CONCEPTS,
];

// Real uploaded technical workflow screenshots (4 distinct n8n projects from 5 supplied PNGs)
export const TECHNICAL_SCREENSHOT_PROJECTS: PortfolioConcept[] =
  TECHNICAL_EVIDENCE_PROJECTS.filter((c) => c.evidenceImages && c.evidenceImages.length > 0);

// Real playable uploaded MP4 video demonstrations (2 genuine MP4 files)
export const PLAYABLE_VIDEO_PROJECTS: PortfolioConcept[] =
  TECHNICAL_EVIDENCE_PROJECTS.filter((c) => Boolean(c.videoAsset));

// Real Estate industry subset (11 preserved concepts; unfinished RE-12 storyboard removed)
export const REAL_ESTATE_CONCEPTS: PortfolioConcept[] =
  PORTFOLIO_CONCEPTS.filter((c) => c.isRealEstate);

// Additional curated showcase concepts for homepage section 12
export const ADDITIONAL_HOME_CONCEPTS: PortfolioConcept[] = [
  PORTFOLIO_CONCEPTS.find((c) => c.slug === 'artisan-ceramic-shopify-storefront')!,
  PORTFOLIO_CONCEPTS.find((c) => c.slug === 'dental-studio-redesign-website')!,
  PORTFOLIO_CONCEPTS.find((c) => c.slug === 'luxury-residential-property-website')!,
  PORTFOLIO_CONCEPTS.find((c) => c.slug === 'social-media-multi-platform-publishing-hub')!,
  PORTFOLIO_CONCEPTS.find((c) => c.slug === 'shopify-post-purchase-and-support-automation')!,
  PORTFOLIO_CONCEPTS.find((c) => c.slug === 'local-bakery-and-cafe-website')!,
].filter(Boolean);

export const PORTFOLIO_CATEGORIES: PortfolioCategory[] = [
  'All',
  'Websites',
  'Shopify',
  'AI and Automation',
  'AI Video',
];

export const PORTFOLIO_INDUSTRY_FILTERS = [
  'All Industries',
  'Real Estate',
  'Dental',
  'Veterinary',
  'Medical',
  'Ecommerce',
  'Shopify',
  'Hospitality',
  'Restaurants',
  'Professional Services',
  'Marketing Agencies',
  'Beauty & Wellness',
  'Local Services',
  'Founders',
] as const;

export function getCategoryCount(category: PortfolioCategory): number {
  if (category === 'All') return PORTFOLIO_CONCEPTS.length;
  return PORTFOLIO_CONCEPTS.filter((c) => c.categories.includes(category)).length;
}
