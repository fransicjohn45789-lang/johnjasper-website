import type { IndustryProfile } from '../types/site';

export const INDUSTRIES: IndustryProfile[] = [
  {
    id: 'real-estate',
    title: 'Real Estate',
    featured: true,
    route: 'real-estate',
    relatedCategory: 'Real Estate',
    summary:
      'Property listing websites, AI receptionists, WhatsApp booking threads, CRM pipelines, rental management, and social media workflows for agencies and developers.',
    workflows: [
      'Property enquiry capture & qualification',
      'Viewing appointment scheduling',
      'CRM pipeline & rental triage',
    ],
  },
  {
    id: 'dental-practices',
    title: 'Dental Practices',
    relatedCategory: 'AI Agents & Receptionists',
    summary:
      'Calm clinic websites, after-hours patient enquiry handling, appointment request flows, and hygiene recall reminders that lighten front-desk load.',
    workflows: [
      'New patient enquiry intake',
      'Recall & pre-visit reminders',
      'Clear human transfer for clinical questions',
    ],
  },
  {
    id: 'veterinary-practices',
    title: 'Veterinary Practices',
    relatedCategory: 'AI Agents & Receptionists',
    summary:
      'Structured booking guidance, vaccination reminder emails, repeat-prescription request forms, and immediate emergency routing for pet owners.',
    workflows: [
      'Routine appointment requests',
      'Vaccination & check-up reminders',
      'Emergency line priority routing',
    ],
  },
  {
    id: 'medical-clinics',
    title: 'Medical Clinics',
    relatedCategory: 'AI Agents & Receptionists',
    summary:
      'Accessible clinic websites, administrative FAQ assistants, intake form routing, and structured callback logs designed strictly around non-clinical admin.',
    workflows: [
      'Admin FAQ & directions replies',
      'Callback request logging',
      'Strict escalation for clinical queries',
    ],
  },
  {
    id: 'hotels-hospitality',
    title: 'Hotels & Hospitality',
    relatedCategory: 'Website Development',
    summary:
      'Direct booking showcases, guest pre-arrival messaging, event hire enquiries, and follow-up emails built for boutique hotels and venues.',
    workflows: [
      'Direct stay & group hire intake',
      'Pre-arrival check-in guidance',
      'Post-stay feedback invitations',
    ],
  },
  {
    id: 'shopify-ecommerce',
    title: 'Shopify & Ecommerce Businesses',
    relatedCategory: 'Shopify & Ecommerce',
    summary:
      'Custom Shopify storefronts, product page polish, post-purchase email automation, order-status triage, and social catalogue video workflows.',
    workflows: [
      'Storefront design & conversion flow',
      'Post-purchase & reorder email flows',
      'Product launch & ad video kits',
    ],
  },
  {
    id: 'professional-services',
    title: 'Professional Services',
    relatedCategory: 'Business Automation & CRM',
    summary:
      'Credible websites, structured consultation intake, CRM deal tracking, onboarding checklists, and polite proposal follow-ups for advisory firms.',
    workflows: [
      'Consultation brief qualification',
      'Client onboarding checklists',
      'Proposal follow-up reminders',
    ],
  },
  {
    id: 'beauty-wellness',
    title: 'Beauty & Wellness',
    relatedCategory: 'Social Media Automation',
    summary:
      'Polished treatment websites, booking reminders, skincare/product storefront flows, and steady short-form social content calendars.',
    workflows: [
      'Treatment menu & booking flow',
      'Appointment reminder sequences',
      'Multi-channel social draft queues',
    ],
  },
  {
    id: 'home-services',
    title: 'Home Services',
    relatedCategory: 'Business Automation & CRM',
    summary:
      'Quote intake websites, missed-call follow-up messages, job triage boards, and appointment reminders for contractors and repair teams.',
    workflows: [
      'Structured job & postcode intake',
      'Missed-call SMS recovery',
      'Quote follow-up automation',
    ],
  },
  {
    id: 'local-businesses',
    title: 'Local Businesses',
    relatedCategory: 'Website Development',
    summary:
      'Clean, mobile-ready websites, enquiry forms, local email lists, and simple operational workflows that replace messy paper or inbox notes.',
    workflows: [
      'Clear service & hours pages',
      'Direct email enquiry routing',
      'Repeatable social content drafts',
    ],
  },
  {
    id: 'founders-growing-companies',
    title: 'Founders & Growing Companies',
    relatedCategory: 'Business Automation & CRM',
    summary:
      'Practical n8n workflows, CRM foundations, launch landing pages, product video explainers, and connected customer systems built to scale cleanly.',
    workflows: [
      'Cross-tool workflow orchestration',
      'Launch websites & demo videos',
      'Internal ops & reporting digests',
    ],
  },
];
