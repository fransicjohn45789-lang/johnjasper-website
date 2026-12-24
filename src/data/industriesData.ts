import type { IndustryProfile } from '../types/site';

export const INDUSTRIES: IndustryProfile[] = [
  {
    id: 'real-estate',
    title: 'Real Estate',
    featured: true,
    route: 'real-estate',
    summary:
      'Websites, listing catalogues, enquiry capture, WhatsApp booking, CRM workflows, rental triage, and media systems for brokerages, agencies, developers, and property managers.',
    workflows: [
      'Property enquiry capture & qualification',
      'Viewing appointment scheduling',
      'Real estate CRM & pipeline sync',
      'Rental & tenant communication flows',
      'Social media & listing video workflows',
    ],
    conceptCount: 12,
  },
  {
    id: 'hospitality',
    title: 'Hospitality & Wellness',
    summary:
      'Direct booking websites, guest enquiry assistants, pre-arrival message flows, and review request systems built for boutique hotels, retreats, and studios.',
    workflows: [
      'Direct room & service enquiry routing',
      'Pre-arrival FAQ & confirmation messaging',
      'Event & private hire intake',
    ],
    conceptCount: 1,
  },
  {
    id: 'home-services',
    title: 'Home Services & Trades',
    summary:
      'Quote intake websites, missed-call SMS recovery, job triage workflows, and appointment dispatch systems for contractors, electricians, and HVAC teams.',
    workflows: [
      'Structured photo & scope quote intake',
      'After-hours call follow-up',
      'Job scheduling & reminder sequences',
    ],
    conceptCount: 1,
  },
  {
    id: 'local-retail',
    title: 'Local Retail & Showrooms',
    summary:
      'Clean product showcase websites, stock enquiry workflows, consultation booking, and repeat-customer email systems for showrooms and specialty stores.',
    workflows: [
      'Digital catalogue & availability lookup',
      'Showroom consultation booking',
      'Order status & pickup notifications',
    ],
    conceptCount: 1,
  },
];
