import type { RealEstateServicePillar } from '../types/site';

export const REAL_ESTATE_SERVICE_PILLARS: RealEstateServicePillar[] = [
  {
    index: '01',
    title: 'Websites & Digital Property Showcases',
    description:
      'Fast, structured property websites built to turn browsing traffic into clear enquiries and scheduled viewings.',
    services: [
      {
        name: 'Real estate website development and redesign',
        outcome: 'Clear brand presentation, mobile-first browsing, and direct enquiry capture.',
      },
      {
        name: 'Property listing websites',
        outcome: 'Searchable residential and commercial catalogues with clean filters and unit specs.',
      },
      {
        name: 'Property management websites',
        outcome: 'Dedicated portals for landlord onboarding, tenant requests, and maintenance intake.',
      },
      {
        name: 'Virtual property tour experiences',
        outcome: 'Guided room walkthroughs, floor plan highlights, and contextual enquiry buttons.',
      },
    ],
  },
  {
    index: '02',
    title: 'Enquiry Capture, AI & Messaging',
    description:
      'Immediate, helpful responses across web, phone, and WhatsApp so no prospective buyer or tenant waits for hours.',
    services: [
      {
        name: 'AI real estate receptionists',
        outcome: 'Answer after-hours enquiries, capture caller needs, and route urgent matters to agents.',
      },
      {
        name: 'AI property enquiry assistants',
        outcome: 'Explain listing details, parking, lease terms, and viewing windows in plain language.',
      },
      {
        name: 'WhatsApp property enquiry automation',
        outcome: 'Structured two-way threads for brochure delivery, pre-screening, and slot confirmation.',
      },
      {
        name: 'Automated lead capture and qualification',
        outcome: 'Gather budget, timeframe, financing status, and preferred area before agent review.',
      },
      {
        name: 'Property matching based on customer preferences',
        outcome: 'Pair buyer criteria with active inventory and clear reasoning for each suggestion.',
      },
    ],
  },
  {
    index: '03',
    title: 'CRM, Scheduling & Rental Operations',
    description:
      'Connect every enquiry, calendar booking, tenant message, and pipeline stage into one orderly sales operation.',
    services: [
      {
        name: 'Real estate CRM integration',
        outcome: 'Push clean contact profiles, enquiry history, and property tags directly into your CRM.',
      },
      {
        name: 'Property viewing appointment scheduling',
        outcome: 'Calendar availability sync with travel buffers and automated reminders.',
      },
      {
        name: 'Automated buyer and seller follow up',
        outcome: 'Timely post-viewing check-ins and valuation follow-up sequences without manual chasing.',
      },
      {
        name: 'Email marketing automation',
        outcome: 'Segmented property alerts, open-house invitations, and new release announcements.',
      },
      {
        name: 'Property listing synchronization through authorized integrations',
        outcome: 'Keep pricing, availability, and status aligned across permitted feeds and channels.',
      },
      {
        name: 'Rental enquiry automation',
        outcome: 'Screen move-in dates, occupancy needs, and lease length before booking tours.',
      },
      {
        name: 'Tenant communication automation',
        outcome: 'Structured maintenance logging, inspection notices, and renewal reminders.',
      },
      {
        name: 'Real estate sales pipeline management',
        outcome: 'Track enquiries from initial contact through viewing, offer preparation, and handover.',
      },
      {
        name: 'Property enquiry and performance reporting dashboards',
        outcome: 'Clear visibility into enquiry sources, response times, and viewing bottlenecks.',
      },
    ],
  },
  {
    index: '04',
    title: 'Media & Social Content Workflows',
    description:
      'Repeatable listing media and social publishing systems that keep active properties visible across every channel.',
    services: [
      {
        name: 'AI property promotional videos',
        outcome: 'Structured storyboards, scene sequences, and formatted vertical and widescreen cuts.',
      },
      {
        name: 'Real estate social media content automation',
        outcome: 'Turn new listings and price updates into scheduled draft posts ready for review.',
      },
      {
        name: 'Instagram, Facebook, TikTok and YouTube content workflows',
        outcome: 'Platform-adapted captions, aspect ratios, and publishing queues from one source brief.',
      },
    ],
  },
];

export const REAL_ESTATE_HANDOVER_RULES = [
  {
    topic: 'Price Negotiations & Offers',
    action: 'Automation pauses immediately and flags the assigned senior agent with full conversation history.',
  },
  {
    topic: 'Contracts & Legal Disclosures',
    action: 'No contract advice or document interpretation is generated. Enquiries route directly to legal or agency principals.',
  },
  {
    topic: 'Mortgage & Financial Discussions',
    action: 'Affordability, deposit structuring, and tax questions transfer to qualified human advisors or mortgage brokers.',
  },
  {
    topic: 'Custom Lease & Tenant Exceptions',
    action: 'Non-standard clauses, arrears discussions, and deposit disputes are reserved exclusively for property managers.',
  },
];
