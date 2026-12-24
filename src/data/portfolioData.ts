import type { PortfolioCategory, PortfolioConcept } from '../types/site';
import { REAL_ESTATE_CONCEPTS_DATA } from './conceptsRealEstate';
import { AGENTS_AND_OPS_CONCEPTS } from './conceptsAgentsAndOps';
import { WEB_AND_MEDIA_CONCEPTS } from './conceptsWebAndMedia';

// Exact 50 published original concept builds:
// Real Estate: 12 | AI Agents & Receptionists: 8 | Business Automation & CRM: 8
// Website Development: 8 | Shopify & Ecommerce: 6 | Social Media Automation: 4
// AI Video: 3 | Author Publicity: 1
export const PORTFOLIO_CONCEPTS: PortfolioConcept[] = [
  ...REAL_ESTATE_CONCEPTS_DATA,
  ...AGENTS_AND_OPS_CONCEPTS,
  ...WEB_AND_MEDIA_CONCEPTS,
];

export const REAL_ESTATE_CONCEPTS = PORTFOLIO_CONCEPTS.filter(
  (c) => c.primaryCategory === 'Real Estate'
);

export const FEATURED_HOME_CONCEPTS: PortfolioConcept[] = [
  // Balanced cross-business selection: Automation, Shopify, Real Estate, Website, AI Agent, Social, Video, Author Publicity
  PORTFOLIO_CONCEPTS.find((c) => c.slug === 'n8n-lead-capture-and-routing-workflow')!,
  PORTFOLIO_CONCEPTS.find((c) => c.slug === 'artisan-ceramic-shopify-storefront')!,
  PORTFOLIO_CONCEPTS.find((c) => c.slug === 'luxury-residential-property-website')!,
  PORTFOLIO_CONCEPTS.find((c) => c.slug === 'dental-clinic-ai-receptionist')!,
  PORTFOLIO_CONCEPTS.find((c) => c.slug === 'dental-studio-redesign-website')!,
  PORTFOLIO_CONCEPTS.find((c) => c.slug === 'dental-clinic-social-content-calendar')!,
  PORTFOLIO_CONCEPTS.find((c) => c.slug === 'ecommerce-product-ad-video-concept')!,
  PORTFOLIO_CONCEPTS.find((c) => c.slug === 'real-estate-ai-receptionist')!,
  PORTFOLIO_CONCEPTS.find((c) => c.slug === 'nonfiction-book-launch-publicity-kit')!,
].filter(Boolean);

export const PORTFOLIO_CATEGORIES: PortfolioCategory[] = [
  'All',
  'Real Estate',
  'AI Agents & Receptionists',
  'Business Automation & CRM',
  'Website Development',
  'Shopify & Ecommerce',
  'Social Media Automation',
  'AI Video',
  'Author Publicity',
];

export function getCategoryCount(category: PortfolioCategory): number {
  if (category === 'All') return PORTFOLIO_CONCEPTS.length;
  return PORTFOLIO_CONCEPTS.filter((c) => c.categories.includes(category)).length;
}
