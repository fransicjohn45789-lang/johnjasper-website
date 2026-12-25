import type { IndustryProfile } from '../types/site';

export const INDUSTRIES: IndustryProfile[] = [
  {
    id: 'real-estate',
    title: 'Real Estate',
    featured: true,
    route: 'real-estate',
    relatedCategory: 'AI and Automation',
    problemSolved: 'Enquiries go cold between viewings while listings, WhatsApp threads, calendars, and CRM records live in separate tools.',
    summary:
      'Property listing websites, AI receptionists, WhatsApp viewing booking, CRM pipelines, rental management, and property marketing workflows.',
    workflows: [
      'Property enquiry capture & qualification',
      'Viewing appointment scheduling',
      'CRM pipeline & rental triage',
    ],
  },
  {
    id: 'dental-practices',
    title: 'Dental Practices',
    relatedCategory: 'AI and Automation',
    problemSolved: 'Front-desk teams miss phone enquiries during patient check-ins and answer repeated hours, parking, and hygiene recall calls.',
    summary:
      'Calm clinic websites, after-hours patient enquiry handling, appointment request flows, and recall reminders with strict clinical escalation.',
    workflows: [
      'New patient enquiry intake',
      'Recall & pre-visit reminders',
      'Human handover for clinical symptoms',
    ],
  },
  {
    id: 'veterinary-clinics',
    title: 'Veterinary Clinics',
    relatedCategory: 'AI and Automation',
    problemSolved: 'Routine booster and repeat-prescription requests jam morning phone lines alongside genuine pet emergencies.',
    summary:
      'Structured booking guidance, vaccination reminder emails, prescription intake forms, and immediate emergency contact routing.',
    workflows: [
      'Routine appointment requests',
      'Vaccination & check-up reminders',
      'Immediate emergency priority routing',
    ],
  },
  {
    id: 'medical-clinics',
    title: 'Medical Clinics',
    relatedCategory: 'AI and Automation',
    problemSolved: 'Administrative teams spend hours repeating clinic directions, forms, and scheduling basics.',
    summary:
      'Accessible clinic websites, non-clinical FAQ assistants, intake routing, and structured callback logs.',
    workflows: [
      'Admin FAQ & directions replies',
      'Callback request logging',
      'Strict escalation for clinical queries',
    ],
  },
  {
    id: 'ecommerce-businesses',
    title: 'Ecommerce Businesses',
    relatedCategory: 'Shopify',
    problemSolved: 'Growing order volumes create repetitive "where is my order?" emails, stock surprises, and disconnected marketing updates.',
    summary:
      'Storefront optimization, post-purchase notifications, inventory alerts, support triage, and product ad workflows.',
    workflows: [
      'Order status & tracking replies',
      'Low-stock threshold digests',
      'Consented post-purchase follow-ups',
    ],
  },
  {
    id: 'shopify-stores',
    title: 'Shopify Stores',
    relatedCategory: 'Shopify',
    problemSolved: 'Messy product pages and fragmented apps cause shopper hesitation and manual back-office work.',
    summary:
      'Shopify builds, redesigns, migrations, product page improvements, WhatsApp ecommerce updates, and email flows.',
    workflows: [
      'Storefront & product page polish',
      'Shopify migration & catalogue cleanup',
      'WhatsApp & email customer updates',
    ],
  },
  {
    id: 'retail-businesses',
    title: 'Retail Businesses',
    relatedCategory: 'Shopify',
    problemSolved: 'In-store and online teams lose time checking stock availability, answering repeat opening-hours questions, and following up with enquiries manually.',
    summary:
      'Connected product catalogues, WhatsApp stock and order enquiry flows, customer follow-up emails, and steady multi-platform promotions.',
    workflows: [
      'Stock & product availability enquiries',
      'Order updates & click-and-collect notices',
      'Seasonal campaign & social scheduling',
    ],
  },
  {
    id: 'hotels-hospitality',
    title: 'Hotels & Hospitality',
    relatedCategory: 'Websites',
    problemSolved: 'High-fee listing platforms dilute direct guest relationships while pre-arrival questions overload reception.',
    summary:
      'Direct booking showcases, guest pre-arrival messaging, event hire enquiries, and calm post-stay follow-up.',
    workflows: [
      'Direct stay & group hire intake',
      'Pre-arrival check-in guidance',
      'Post-stay feedback invitations',
    ],
  },
  {
    id: 'restaurants',
    title: 'Restaurants & Cafes',
    relatedCategory: 'Websites',
    problemSolved: 'Unreadable PDF menus, peak-hour call interruptions, and messy catering enquiries frustrate busy guests.',
    summary:
      'Mobile-friendly menus, table & catering request forms, multilingual voice ordering concepts, and scheduled social updates.',
    workflows: [
      'Readable menus & allergen notes',
      'Table & group catering intake',
      'Multilingual voice order concepts',
    ],
  },
  {
    id: 'professional-services',
    title: 'Professional Services',
    relatedCategory: 'Websites',
    problemSolved: 'Generic websites fail to clarify service scope while discovery briefs and proposal follow-ups live in scattered emails.',
    summary:
      'Credible multi-page websites, consultation intake, CRM deal tracking, onboarding checklists, and polite follow-ups.',
    workflows: [
      'Consultation brief qualification',
      'Client onboarding checklists',
      'Proposal follow-up reminders',
    ],
  },
  {
    id: 'marketing-agencies',
    title: 'Marketing Agencies',
    relatedCategory: 'AI and Automation',
    problemSolved: 'Manual SEO research, repetitive social repurposing, and multi-channel client approvals slow campaign delivery.',
    summary:
      'Modular n8n SEO content pipelines, six-platform social approval queues, reporting digests, and client landing pages.',
    workflows: [
      'SEO research & brief pipelines',
      'Multi-platform social review queues',
      'Automated reporting summaries',
    ],
  },
  {
    id: 'beauty-wellness',
    title: 'Beauty & Wellness',
    relatedCategory: 'Websites',
    problemSolved: 'Unclear treatment menus and last-minute no-shows leave gaps in appointment schedules.',
    summary:
      'Serene treatment websites, booking reminders, refill/product store flows, and steady social content calendars.',
    workflows: [
      'Treatment menu & consultation intake',
      'Pre-visit reminder sequences',
      'Product store & refill emails',
    ],
  },
  {
    id: 'local-services',
    title: 'Local Service Businesses',
    relatedCategory: 'AI and Automation',
    problemSolved: 'Teams miss calls while out on jobs and lose track of quote requests across texts and voicemail.',
    summary:
      'Clean service websites, missed-call recovery flows, structured quote intake, and simple appointment reminders.',
    workflows: [
      'Job & postcode enquiry intake',
      'Missed-call SMS / email follow-up',
      'Polite quote check-in reminders',
    ],
  },
  {
    id: 'founders-growing-companies',
    title: 'Founders & Growing Companies',
    relatedCategory: 'AI and Automation',
    problemSolved: 'Early tools grow disconnected fast, pulling founders into repetitive admin instead of core product and customer work.',
    summary:
      'Practical n8n workflows, CRM foundations, custom AI assistants, launch websites, and video explainers.',
    workflows: [
      'Cross-tool workflow orchestration',
      'Custom AI assistants & memory',
      'Operations & reporting digests',
    ],
  },
];
