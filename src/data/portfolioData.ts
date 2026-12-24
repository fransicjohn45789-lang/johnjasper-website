import type { PortfolioConcept } from '../types/site';

export const PORTFOLIO_CONCEPTS: PortfolioConcept[] = [
  // =========================================================================
  // 12 ORIGINAL REAL ESTATE CONCEPTS
  // =========================================================================
  {
    slug: 'luxury-residential-property-website',
    orderNumber: '01',
    title: 'Luxury Residential Property Website',
    fictionalBrand: 'Alder & Crest Estates',
    subtitle: 'Editorial residence showcase with floor-plan specs, gallery viewer, and private viewing intake.',
    industry: 'Real Estate',
    realEstateGroup: 'Websites & Launches',
    categories: ['Real Estate', 'Websites'],
    featuredOnHome: true,
    label: 'Concept build',
    accentHex: '#926F34',
    surfaceMode: 'light',
    imageKey: 'heroRealEstate',
    overview:
      'A calm, architectural residence website designed for private residential agencies representing high-value homes. The experience focuses on generous photography, transparent property specifications, and effortless private viewing requests.',
    operationalProblem:
      'Prospective buyers of distinctive homes often abandon cluttered portal templates and slow brochure PDFs without leaving enough context for an agent to prepare properly.',
    systemSolution:
      'A dedicated editorial listing experience featuring room-by-room visual framing, metric/imperial floor area toggle, neighbourhood context, and a structured private viewing request that captures timing and purchase readiness.',
    deliverables: [
      'Editorial listing layout & gallery viewer',
      'Private viewing request intake drawer',
      'Metric / imperial area unit switching',
      'Structured buyer enquiry JSON output',
    ],
    humanHandoverNote:
      'Off-market price discussions, proof-of-funds checks, and solicitor introductions are never automated and route directly to the listing partner.',
    demoType: 'luxury-residential',
    artifacts: [
      {
        id: 'workflow',
        label: 'Flow Blueprint',
        summary: 'How a residence visitor moves from visual discovery to a prepared private viewing.',
        items: [
          { heading: '01. Editorial Entry', detail: 'Visitor arrives from social campaign or search directly onto the hero residence frame.' },
          { heading: '02. Specification Check', detail: 'Visitor reviews interior photography, toggles sq ft / sq m, and inspects key room dimensions.' },
          { heading: '03. Private Viewing Request', detail: 'Visitor selects a preferred day window and purchase position (Cash / Mortgage / Chain).' },
          { heading: '04. Partner Brief Generated', detail: 'Structured dossier enters the agency CRM and alerts the assigned listing partner.' },
        ],
      },
      {
        id: 'schema',
        label: 'Data Schema',
        summary: 'Sample listing record structure powering the frontend catalogue.',
        items: [
          {
            heading: 'Residence Record',
            detail: 'Clean typed listing structure kept easy to edit or sync from an authorized feed.',
            code: `{
  "listingId": "AC-2041",
  "title": "Saltmeadow Limestone House",
  "location": "West Harbor Ridge",
  "guidePrice": 3450000,
  "currency": "USD",
  "bedrooms": 5,
  "areaSqM": 462,
  "tenure": "Freehold",
  "status": "Available"
}`,
          },
        ],
      },
      {
        id: 'templates',
        label: 'Message Templates',
        summary: 'Draft confirmation copy sent after a viewing request is submitted.',
        items: [
          {
            heading: 'Email Confirmation',
            detail: 'Subject: Private viewing request — Saltmeadow Limestone House. "Thank you for your interest. A listing partner will confirm your preferred window shortly and share arrival directions."',
          },
        ],
      },
      {
        id: 'handover',
        label: 'Human Handover',
        summary: 'Strict boundaries between website intake and senior partner representation.',
        items: [
          { heading: 'Offers & Negotiations', detail: 'Routed straight to listing partner via direct phone/email callout.' },
          { heading: 'Privacy & Discretion', detail: 'NDA-gated address releases require manual partner approval.' },
        ],
      },
      {
        id: 'hosting',
        label: 'Hosting Notes',
        summary: 'Built to deploy as static assets with zero runtime lock-in.',
        items: [
          { heading: 'Deployment Target', detail: 'Cloudflare Pages static build via GitHub repository.' },
          { heading: 'External Requirements', detail: 'None for public browsing; connect any preferred form endpoint when live.' },
        ],
      },
    ],
  },
  {
    slug: 'commercial-real-estate-listing-platform',
    orderNumber: '02',
    title: 'Commercial Real Estate Listing Platform',
    fictionalBrand: 'Meridian Commercial Exchange',
    subtitle: 'Searchable Grade-A office, retail, and logistics space directory with side-by-side suite comparison.',
    industry: 'Real Estate',
    realEstateGroup: 'Websites & Launches',
    categories: ['Real Estate', 'Websites'],
    featuredOnHome: true,
    label: 'Concept build',
    accentHex: '#1E3A8A',
    surfaceMode: 'light',
    imageKey: 'commercialTower',
    overview:
      'A crisp commercial brokerage platform tailored for tenant reps and asset teams managing multi-floor office plates, retail frontages, and urban industrial units.',
    operationalProblem:
      'Commercial enquiries stall when leasing brokers have to answer basic repetitive questions about floor area, ceiling height, parking ratios, and service charge bands before a shortlist exists.',
    systemSolution:
      'Filterable commercial inventory with instant side-by-side suite comparison, floor-plate specifications, and a shortlist brief builder that sends exact unit codes to the leasing desk.',
    deliverables: [
      'Multi-criteria commercial asset filter',
      'Interactive shortlist comparison drawer',
      'Annual lease & service charge calculator (illustrative)',
      'Structured tenant brief submission',
    ],
    humanHandoverNote:
      'Heads of terms, rent-free periods, tenant fit-out contributions, and covenant checks are always handled by licensed leasing brokers.',
    demoType: 'commercial-platform',
    artifacts: [
      {
        id: 'workflow',
        label: 'Flow Blueprint',
        summary: 'Streamlining corporate space discovery from initial brief to tour itinerary.',
        items: [
          { heading: '01. Asset Filtering', detail: 'Prospective tenant filters by sector (Office, Retail, Industrial) and minimum sq ft.' },
          { heading: '02. Shortlist Assembly', detail: 'User pins up to 3 units to inspect headline rent, floor plate, and availability side by side.' },
          { heading: '03. Tour Brief Export', detail: 'System compiles a clean reference list of unit codes and headcount requirements.' },
        ],
      },
      {
        id: 'schema',
        label: 'Data Schema',
        summary: 'Commercial suite specification structure.',
        items: [
          {
            heading: 'Commercial Suite',
            detail: 'Explicit unit specs prevent back-and-forth emails.',
            code: `{
  "unitCode": "MER-08B",
  "building": "One Canal Plaza",
  "sector": "Office",
  "areaSqFt": 6400,
  "rentPerSqFt": 48,
  "serviceChargePerSqFt": 9.5,
  "parkingSpaces": 12,
  "availability": "Ready for fit-out"
}`,
          },
        ],
      },
      {
        id: 'templates',
        label: 'Message Templates',
        summary: 'Automated leasing desk acknowledgement.',
        items: [
          {
            heading: 'Broker Shortlist Summary',
            detail: 'Includes unit codes, target move-in quarter, approximate desk count, and preferred tour window.',
          },
        ],
      },
      {
        id: 'handover',
        label: 'Human Handover',
        summary: 'Clear commercial compliance boundaries.',
        items: [
          { heading: 'Lease Negotiations', detail: 'All rent, break clause, and incentive terms require a qualified broker.' },
        ],
      },
      {
        id: 'hosting',
        label: 'Hosting Notes',
        summary: 'Lightweight static frontend with feed-ready JSON data layer.',
        items: [
          { heading: 'Feed Sync Ready', detail: 'Can consume authorized CSV/JSON exports from commercial listing systems.' },
        ],
      },
    ],
  },
  {
    slug: 'real-estate-ai-receptionist',
    orderNumber: '03',
    title: 'Real Estate AI Receptionist',
    fictionalBrand: 'Harbourline Desk',
    subtitle: 'Interactive call and chat intake simulation handling after-hours enquiries and warm agent transfers.',
    industry: 'Real Estate',
    realEstateGroup: 'Enquiry & Messaging',
    categories: ['Real Estate', 'Automation & AI'],
    featuredOnHome: true,
    label: 'Concept build',
    accentHex: '#0F172A',
    surfaceMode: 'dark',
    overview:
      'A structured reception assistant concept that answers common caller intents, captures essential buyer or tenant details, and creates tidy call summaries — even outside office hours.',
    operationalProblem:
      'When agents are inside viewings or off-duty in the evening, incoming phone enquiries often hit voicemail and callers immediately ring the next agency on the list.',
    systemSolution:
      'An interactive front-desk assistant that identifies intent (Buy, Rent, Valuation, Urgent Repair, Offer/Contract), responds concisely with verified facts, and escalates sensitive topics straight to a human line.',
    deliverables: [
      'Intent-routing conversation simulator',
      'Live call summary card generator',
      'After-hours operating mode toggle',
      'Explicit escalation trigger for offers & legal topics',
    ],
    humanHandoverNote:
      'Contract disputes, urgent safety repairs, price negotiations, and mortgage discussions bypass automation and trigger immediate human callback routing.',
    demoType: 'ai-receptionist',
    artifacts: [
      {
        id: 'workflow',
        label: 'Flow Blueprint',
        summary: 'Decision tree for incoming property calls and web chat.',
        items: [
          { heading: '01. Greeting & Intent', detail: 'Clarifies whether caller is buying, renting, requesting a valuation, or calling about a tenancy.' },
          { heading: '02. Fact Collection', detail: 'Captures property reference, caller name, contact number, and timeframe.' },
          { heading: '03. Routing Check', detail: 'Sensitive keywords escalate immediately; routine viewing requests receive calendar options.' },
        ],
      },
      {
        id: 'schema',
        label: 'Data Schema',
        summary: 'Structured call log passed to the agency inbox.',
        items: [
          {
            heading: 'Reception Call Summary',
            detail: 'Standardized handoff object so agents never listen to rambling voicemails.',
            code: `{
  "callId": "HRB-8812",
  "intent": "Viewing Enquiry",
  "propertyRef": "14 Linden Terrace",
  "callerTimeframe": "Moving within 60 days",
  "escalationRequired": false,
  "nextStep": "Send viewing link"
}`,
          },
        ],
      },
      {
        id: 'templates',
        label: 'Message Templates',
        summary: 'Concise SMS follow-up dispatched after an after-hours call.',
        items: [
          {
            heading: 'Missed Call Recovery SMS',
            detail: '"Thanks for contacting Harbourline Desk regarding 14 Linden Terrace. Here is the property brief and a link to request a viewing time that suits you."',
          },
        ],
      },
      {
        id: 'handover',
        label: 'Human Handover',
        summary: 'Zero-tolerance rules for sensitive conversations.',
        items: [
          { heading: 'Emergency Maintenance', detail: 'Water leaks, gas smells, or lockouts immediately surface the 24/7 duty phone.' },
          { heading: 'Active Offers', detail: 'Existing buyers making or revising offers transfer straight to the branch manager.' },
        ],
      },
      {
        id: 'hosting',
        label: 'Hosting Notes',
        summary: 'Client-side simulation requiring no API keys for public preview.',
        items: [
          { heading: 'Live Production Path', detail: 'Connects cleanly to authorized telephony or chat APIs during client deployment.' },
        ],
      },
    ],
  },
  {
    slug: 'whatsapp-property-enquiry-and-booking-system',
    orderNumber: '04',
    title: 'WhatsApp Property Enquiry & Booking System',
    fictionalBrand: 'Veranda WhatsApp Hub',
    subtitle: 'Interactive WhatsApp-style thread for brochures, quick qualification, and viewing slot confirmation.',
    industry: 'Real Estate',
    realEstateGroup: 'Enquiry & Messaging',
    categories: ['Real Estate', 'Automation & AI'],
    featuredOnHome: true,
    label: 'Concept build',
    accentHex: '#166534',
    surfaceMode: 'light',
    overview:
      'Many prospective buyers prefer sending a quick WhatsApp message instead of filling a long contact form. This concept shows how structured quick-reply flows handle enquiry triage and viewing bookings cleanly.',
    operationalProblem:
      'Unstructured WhatsApp threads across personal agent phones create lost leads, duplicated replies, and no central record inside the CRM.',
    systemSolution:
      'A guided WhatsApp Business conversation simulator capturing property selection, buyer timeframe, and viewing slot preference before syncing the structured record to the central office team.',
    deliverables: [
      'Interactive WhatsApp conversation flow',
      'Quick-reply qualification buttons',
      'In-thread viewing slot selection',
      'Live CRM lead-card preview alongside chat',
    ],
    humanHandoverNote:
      'At any stage, pressing "Speak to an Agent" pauses automated replies and notifies the assigned property specialist with the full chat transcript.',
    demoType: 'whatsapp-hub',
    artifacts: [
      {
        id: 'workflow',
        label: 'Flow Blueprint',
        summary: 'Structured opt-in enquiry to confirmed viewing slot.',
        items: [
          { heading: '01. Keyword / Link Trigger', detail: 'Listing button opens WhatsApp with pre-filled property reference.' },
          { heading: '02. Brochure & Key Facts', detail: 'Immediate reply confirms availability, asking price, and floor area.' },
          { heading: '03. Qualification', detail: 'Two quick taps capture preferred budget band and move-in timeframe.' },
          { heading: '04. Slot Booking', detail: 'Available viewing times appear inside the chat for instant selection.' },
        ],
      },
      {
        id: 'schema',
        label: 'Data Schema',
        summary: 'Webhook payload captured at conversation completion.',
        items: [
          {
            heading: 'WhatsApp Lead Payload',
            detail: 'Clean structured fields pushed into any connected CRM.',
            code: `{
  "channel": "whatsapp_business",
  "propertyRef": "VRD-309",
  "qualification": "Mortgage in principle",
  "requestedSlot": "Thu 14:30",
  "handoverRequested": false
}`,
          },
        ],
      },
      {
        id: 'templates',
        label: 'Message Templates',
        summary: 'Utility reminder template formats.',
        items: [
          { heading: '24-Hour Reminder', detail: '"Reminder: Your viewing at Oakfield Mews is scheduled for tomorrow at 14:30. Reply RESCHEDULE to adjust your time."' },
        ],
      },
      {
        id: 'handover',
        label: 'Human Handover',
        summary: 'Seamless pause when complex questions arise.',
        items: [
          { heading: 'One-Tap Agent Pause', detail: 'Marks conversation as "Human Active" so automated follow-ups never interrupt.' },
        ],
      },
      {
        id: 'hosting',
        label: 'Hosting Notes',
        summary: 'Interactive browser simulation using fictional contacts.',
        items: [
          { heading: 'Production Integration', detail: 'Deploys on authorized WhatsApp Business API providers with approved templates.' },
        ],
      },
    ],
  },
  {
    slug: 'real-estate-crm-and-sales-dashboard',
    orderNumber: '05',
    title: 'Real Estate CRM & Sales Dashboard',
    fictionalBrand: 'Keystone Pipeline OS',
    subtitle: 'Operational pipeline view tracking enquiries, viewing feedback, follow-up queues, and handover status.',
    industry: 'Real Estate',
    realEstateGroup: 'CRM & Management',
    categories: ['Real Estate', 'CRM & Operations'],
    featuredOnHome: true,
    label: 'Concept build',
    accentHex: '#1D4ED8',
    surfaceMode: 'light',
    overview:
      'A focused real estate CRM interface emphasizing response discipline, stage clarity, and follow-up accountability — without bloated enterprise menus.',
    operationalProblem:
      'Enquiries captured across websites, WhatsApp, and phone calls often sit in scattered spreadsheets, causing agents to forget follow-ups after the first viewing.',
    systemSolution:
      'A clean stage-based pipeline where teams filter by source or urgency, advance leads across stages, inspect automated follow-up timelines, and flag deals entering human negotiation.',
    deliverables: [
      'Stage-based interactive lead pipeline',
      'Lead detail inspector & activity log',
      'Follow-up task completion toggles',
      'Source & stage filter controls',
    ],
    humanHandoverNote:
      'Leads entering "Offer Discussion" automatically lock automated marketing emails so buyers only receive personal outreach from their assigned agent.',
    demoType: 'crm-dashboard',
    artifacts: [
      {
        id: 'workflow',
        label: 'Flow Blueprint',
        summary: 'End-to-end contact lifecycle across sales stages.',
        items: [
          { heading: 'New Enquiry', detail: 'Auto-created from website, WhatsApp, or reception intake.' },
          { heading: 'Qualified', detail: 'Budget, timeframe, and area criteria captured.' },
          { heading: 'Viewing Booked', detail: 'Calendar invite sent and automated reminder queued.' },
          { heading: 'Human Handover', detail: 'Negotiation, solicitor details, and financing handled exclusively by the agent.' },
        ],
      },
      {
        id: 'schema',
        label: 'Data Schema',
        summary: 'Pipeline record model compatible with common CRMs.',
        items: [
          {
            heading: 'Lead Record',
            detail: 'Minimal clean schema mapped cleanly into HubSpot, Pipedrive, or custom databases.',
            code: `{
  "leadId": "KP-412",
  "name": "Daniela Foster",
  "source": "WhatsApp",
  "stage": "Viewing Booked",
  "property": "9 Cedar Courtyard",
  "automationPaused": false
}`,
          },
        ],
      },
      {
        id: 'templates',
        label: 'Message Templates',
        summary: 'Post-viewing check-in email.',
        items: [
          { heading: 'Viewing Feedback Note', detail: '"Thank you for visiting 9 Cedar Courtyard today. Did the layout and garden aspect fit what you have in mind, or would you prefer to see similar options nearby?"' },
        ],
      },
      {
        id: 'handover',
        label: 'Human Handover',
        summary: 'Suppression rules protect active negotiations.',
        items: [
          { heading: 'Automation Freeze', detail: 'Moving any card to Negotiation automatically halts queued follow-up messages.' },
        ],
      },
      {
        id: 'hosting',
        label: 'Hosting Notes',
        summary: 'Zero-backend local state simulation for clear evaluation.',
        items: [
          { heading: 'Production Option', detail: 'Syncs with your existing CRM rather than forcing a database migration.' },
        ],
      },
    ],
  },
  {
    slug: 'ai-property-matching-assistant',
    orderNumber: '06',
    title: 'AI Property Matching Assistant',
    fictionalBrand: 'Compass Match Studio',
    subtitle: 'Preference-driven listing matcher with explainable criteria scoring and zero black-box guesswork.',
    industry: 'Real Estate',
    realEstateGroup: 'Matching & Booking',
    categories: ['Real Estate', 'Automation & AI'],
    featuredOnHome: false,
    label: 'Concept build',
    accentHex: '#0F766E',
    surfaceMode: 'light',
    imageKey: 'luxuryInterior',
    overview:
      'Instead of forcing buyers to click through dozens of irrelevant listings, Compass Match Studio translates plain preferences—budget, bedrooms, commute priority, and outdoor space—into clearly explained recommendations.',
    operationalProblem:
      'Rigid keyword filters miss strong alternative homes just outside an arbitrary boundary or bedroom count, causing enquiries to drop off.',
    systemSolution:
      'An interactive preference matcher showing exactly why each fictional property fits (or where it trades off), ready to feed straight into a viewing booking link.',
    deliverables: [
      'Interactive preference & budget sliders',
      'Live deterministic listing ranking',
      'Transparent fit explanation per property',
      'Shortlist export to enquiry brief',
    ],
    humanHandoverNote:
      'When a buyer asks for tailored investment returns, tax advice, or off-market alternatives, the assistant hands the preference brief directly to an advisor.',
    demoType: 'property-matcher',
    artifacts: [
      {
        id: 'workflow',
        label: 'Flow Blueprint',
        summary: 'Deterministic matching logic paired with clear human explanation.',
        items: [
          { heading: '01. Preference Capture', detail: 'Buyer sets budget ceiling, bedroom minimum, district preference, and priority feature.' },
          { heading: '02. Transparent Ranking', detail: 'Every listing displays matched criteria and trade-offs explicitly.' },
          { heading: '03. Viewing Hand-Off', detail: 'Buyer selects top matches to request a combined afternoon viewing route.' },
        ],
      },
      {
        id: 'schema',
        label: 'Data Schema',
        summary: 'Structured buyer brief object.',
        items: [
          {
            heading: 'Buyer Match Profile',
            detail: 'Reusable profile powering future new-listing email alerts.',
            code: `{
  "maxBudget": 850000,
  "minBedrooms": 3,
  "priority": "Outdoor space",
  "districts": ["Riverside", "North Park"],
  "flexTolerancePercent": 5
}`,
          },
        ],
      },
      {
        id: 'templates',
        label: 'Message Templates',
        summary: 'Alert template for newly matched inventory.',
        items: [
          { heading: 'New Match Alert', detail: '"A newly listed 3-bedroom townhouse in North Park matches 4 of your 5 preferences, including south-facing garden access."' },
        ],
      },
      {
        id: 'handover',
        label: 'Human Handover',
        summary: 'Honest boundaries on market advice.',
        items: [
          { heading: 'Valuation & Future Growth', detail: 'No automated price appreciation claims are generated; routed to a qualified advisor.' },
        ],
      },
      {
        id: 'hosting',
        label: 'Hosting Notes',
        summary: 'Pure TypeScript scoring engine — fast, transparent, free to host.',
        items: [
          { heading: 'No Paid API Required', detail: 'Deterministic filtering runs instantaneously in the browser.' },
        ],
      },
    ],
  },
  {
    slug: 'property-viewing-appointment-automation',
    orderNumber: '07',
    title: 'Property Viewing Appointment Automation',
    fictionalBrand: 'OpenDoor Scheduler',
    subtitle: 'Smart viewing calendar with agent availability, travel buffers, and automated reminder timeline.',
    industry: 'Real Estate',
    realEstateGroup: 'Matching & Booking',
    categories: ['Real Estate', 'CRM & Operations'],
    featuredOnHome: false,
    label: 'Concept build',
    accentHex: '#334155',
    surfaceMode: 'light',
    overview:
      'A practical viewing scheduling interface built around real agency logistics: preventing double bookings, protecting travel time between districts, and reducing missed appointments.',
    operationalProblem:
      'Coordinating viewing slots via endless email chains wastes hours each week and creates calendar clashes when multiple agents show the same property.',
    systemSolution:
      'Interactive calendar grid with selectable agent filter, automatic travel buffer toggle, instant slot confirmation, and a visible reminder timeline before and after the visit.',
    deliverables: [
      'Weekly viewing calendar & agent selector',
      'Travel buffer protection toggle',
      'Interactive slot booking confirmation',
      'Pre- and post-viewing message timeline',
    ],
    humanHandoverNote:
      'Key-collection exceptions, occupied-tenant notice rules, and rescheduled back-to-back tours escalate for manual confirmation.',
    demoType: 'viewing-scheduler',
    artifacts: [
      {
        id: 'workflow',
        label: 'Flow Blueprint',
        summary: 'From confirmed slot to post-viewing follow-up.',
        items: [
          { heading: 'Booking Confirmed', detail: 'Calendar block created with address, parking notes, and agent phone.' },
          { heading: '24 Hours Prior', detail: 'Automated confirmation check-in with simple reschedule option.' },
          { heading: '2 Hours Prior', detail: 'Short reminder with meeting point instructions.' },
          { heading: '4 Hours After', detail: 'Polite feedback prompt routed to the assigned agent.' },
        ],
      },
      {
        id: 'schema',
        label: 'Data Schema',
        summary: 'Viewing appointment payload.',
        items: [
          {
            heading: 'Appointment Event',
            detail: 'Standard calendar-compatible record.',
            code: `{
  "appointmentId": "OD-992",
  "property": "22 Elmwood Grove",
  "agent": "Hannah Reid",
  "start": "2026-05-14T14:00:00",
  "durationMin": 30,
  "bufferAfterMin": 20
}`,
          },
        ],
      },
      {
        id: 'templates',
        label: 'Message Templates',
        summary: 'Arrival reminder copy.',
        items: [
          { heading: 'Short SMS Reminder', detail: '"See you at 22 Elmwood Grove at 2:00 PM today. Street parking is available on Birch Lane. Call Hannah on arrival if needed."' },
        ],
      },
      {
        id: 'handover',
        label: 'Human Handover',
        summary: 'Respecting current occupants.',
        items: [
          { heading: 'Tenant Notice Rule', detail: 'Occupied rental properties hold tentative bookings until tenant access is confirmed.' },
        ],
      },
      {
        id: 'hosting',
        label: 'Hosting Notes',
        summary: 'Static demonstration ready for calendar webhook integration.',
        items: [
          { heading: 'Integration Path', detail: 'Compatible with Google Calendar, Microsoft 365, or Cal.com workflows.' },
        ],
      },
    ],
  },
  {
    slug: 'rental-property-management-dashboard',
    orderNumber: '08',
    title: 'Rental Property Management Dashboard',
    fictionalBrand: 'Northgate Lettings',
    subtitle: 'Operational console for unit tracking, maintenance triage, tenant comms, and lease renewal alerts.',
    industry: 'Real Estate',
    realEstateGroup: 'CRM & Management',
    categories: ['Real Estate', 'CRM & Operations'],
    featuredOnHome: true,
    label: 'Concept build',
    accentHex: '#1E293B',
    surfaceMode: 'light',
    imageKey: 'rentalApartments',
    overview:
      'A tidy residential lettings console showing how property managers keep track of occupied units, tenant repair tickets, contractor assignments, and upcoming lease renewals in one view.',
    operationalProblem:
      'Tenant emails, repair photos, and lease renewal dates often scatter across shared inboxes, making it slow to see which maintenance jobs need landlord approval.',
    systemSolution:
      'Centralized unit directory paired with an interactive maintenance triage board where staff update ticket statuses, view priority flags, and preview standardized tenant updates.',
    deliverables: [
      'Portfolio unit status directory',
      'Interactive maintenance ticket triage',
      'Lease renewal watchlist',
      'Draft tenant communication previews',
    ],
    humanHandoverNote:
      'Deposit disputes, rent arrears, eviction notices, and insurance claims are strictly escalated to senior property managers and legal counsel.',
    demoType: 'rental-management',
    artifacts: [
      {
        id: 'workflow',
        label: 'Flow Blueprint',
        summary: 'Maintenance intake to verified job closure.',
        items: [
          { heading: '01. Tenant Report', detail: 'Structured ticket gathers unit ID, issue category, urgency, and photo attachment.' },
          { heading: '02. Priority Triage', detail: 'Urgent safety items alert duty manager; routine fixes queue for landlord approval.' },
          { heading: '03. Contractor Dispatch', detail: 'Approved work orders generate clear access instructions.' },
          { heading: '04. Status Closure', detail: 'Tenant receives confirmation prompt once work is complete.' },
        ],
      },
      {
        id: 'schema',
        label: 'Data Schema',
        summary: 'Maintenance ticket record structure.',
        items: [
          {
            heading: 'Maintenance Ticket',
            detail: 'Auditable unit maintenance log.',
            code: `{
  "ticketId": "NG-104",
  "unit": "Apt 3B — Northgate House",
  "category": "Plumbing",
  "priority": "Standard",
  "status": "Awaiting Approval",
  "tenantNotified": true
}`,
          },
        ],
      },
      {
        id: 'templates',
        label: 'Message Templates',
        summary: 'Lease renewal notice template.',
        items: [
          { heading: '90-Day Renewal Check', detail: '"Your current lease term concludes in 90 days. Please reply to let us know whether you plan to renew so our manager can prepare options."' },
        ],
      },
      {
        id: 'handover',
        label: 'Human Handover',
        summary: 'Strict boundaries on tenancy law & safety.',
        items: [
          { heading: 'Safety Escalations', detail: 'Gas, electrical hazard, or flooding reports trigger immediate phone escalation instructions.' },
        ],
      },
      {
        id: 'hosting',
        label: 'Hosting Notes',
        summary: 'Interactive browser simulation using fictional building records.',
        items: [
          { heading: 'Deployment Ready', detail: 'Clean React architecture adaptable to your existing property management software.' },
        ],
      },
    ],
  },
  {
    slug: 'automated-real-estate-social-media-publishing-system',
    orderNumber: '09',
    title: 'Automated Real Estate Social Media Publishing System',
    fictionalBrand: 'Cadence Social Desk',
    subtitle: 'Unified Instagram, Facebook, TikTok, and YouTube content calendar with approval queue.',
    industry: 'Real Estate',
    realEstateGroup: 'Media & Social',
    categories: ['Real Estate', 'Media & Social'],
    featuredOnHome: false,
    label: 'Concept build',
    accentHex: '#4338CA',
    surfaceMode: 'light',
    overview:
      'A practical publishing workspace that transforms one property brief into channel-specific drafts across Instagram, Facebook, TikTok, and YouTube — keeping a mandatory human review step before anything goes live.',
    operationalProblem:
      'Agents rarely have time to rewrite the same listing post into four platform formats every week, leaving company social channels inconsistent or silent.',
    systemSolution:
      'Interactive multi-channel calendar and caption adaptation workspace where teams review queued posts, switch platform previews, and approve items before scheduling.',
    deliverables: [
      'Weekly multi-platform publishing calendar',
      'Channel-specific caption adaptation preview',
      'Draft / Needs Review / Approved workflow toggle',
      'Consistent property CTA & tracking format',
    ],
    humanHandoverNote:
      'Every post passes through a mandatory human approval click to verify pricing accuracy, listing availability, and fair-housing compliance before publication.',
    demoType: 'social-publishing',
    artifacts: [
      {
        id: 'workflow',
        label: 'Flow Blueprint',
        summary: 'One listing update generating coordinated multi-channel drafts.',
        items: [
          { heading: '01. Source Update', detail: 'New listing, open house, or price update entered once.' },
          { heading: '02. Format Adaptation', detail: 'Drafts tailored for IG Reels, FB Post, TikTok Script, and YT Shorts.' },
          { heading: '03. Human Review', detail: 'Agent verifies accuracy and approves exact publish date.' },
          { heading: '04. Queue Dispatch', detail: 'Approved items move cleanly to authorized scheduling connectors.' },
        ],
      },
      {
        id: 'schema',
        label: 'Data Schema',
        summary: 'Content queue item specification.',
        items: [
          {
            heading: 'Scheduled Content Item',
            detail: 'Platform-aware publishing record.',
            code: `{
  "postId": "CS-218",
  "channel": "Instagram",
  "format": "Carousel",
  "propertyRef": "AC-2041",
  "approvalState": "Approved",
  "scheduledDay": "Wednesday"
}`,
          },
        ],
      },
      {
        id: 'templates',
        label: 'Message Templates',
        summary: 'Consistent enquiry prompt copy.',
        items: [
          { heading: 'DM / Link Call-to-Action', detail: '"Reply TOUR or visit the listing page to request floor plans and upcoming viewing times."' },
        ],
      },
      {
        id: 'handover',
        label: 'Human Handover',
        summary: 'Compliance & accuracy sign-off.',
        items: [
          { heading: 'Zero Auto-Publish Without Review', detail: 'System intentionally blocks unreviewed drafts from publishing.' },
        ],
      },
      {
        id: 'hosting',
        label: 'Hosting Notes',
        summary: 'Clean static editorial tool; connects to authorized platform APIs.',
        items: [
          { heading: 'Channel Compliance', detail: 'Uses only official publishing permissions when connected to live accounts.' },
        ],
      },
    ],
  },
  {
    slug: 'luxury-property-promotional-video',
    orderNumber: '10',
    title: 'Luxury Property Promotional Video',
    fictionalBrand: 'The Glasshouse Film',
    subtitle: 'Interactive cinematic storyboard player, synced voiceover script, and widescreen/vertical framing preview.',
    industry: 'Real Estate',
    realEstateGroup: 'Media & Social',
    categories: ['Real Estate', 'Media & Social'],
    featuredOnHome: true,
    label: 'Concept build',
    accentHex: '#0B1117',
    surfaceMode: 'dark',
    imageKey: 'aerialEstate',
    overview:
      'An interactive promotional film concept demonstrating how one architectural shoot is structured into a cohesive 60-second showcase — complete with scene timeline, voiceover pacing, and 16:9 / 9:16 social framing.',
    operationalProblem:
      'Many listing videos run too long without a narrative arc, burying the strongest architectural rooms and failing to adapt cleanly for vertical mobile feeds.',
    systemSolution:
      'A playable storyboard sequence pairing curated twilight and interior frames with timed captions, camera movement cues, and a clean aspect-ratio switcher for YouTube vs. Reels/TikTok delivery.',
    deliverables: [
      'Interactive 4-scene storyboard player',
      'Synced voiceover script & shot cues',
      '16:9 widescreen & 9:16 vertical preview toggle',
      'Direct viewing CTA end-card',
    ],
    humanHandoverNote:
      'Final shoot direction, drone flight clearances, licensed audio, and seller media approval are managed by human production teams.',
    demoType: 'promo-video',
    artifacts: [
      {
        id: 'workflow',
        label: 'Flow Blueprint',
        summary: 'Repeatable film structure for high-value residential listings.',
        items: [
          { heading: '00:00–00:12 Hook', detail: 'Twilight exterior establishing frame capturing scale and setting.' },
          { heading: '00:12–00:28 Flow', detail: 'Interior living space revealing natural light and material finish.' },
          { heading: '00:28–00:44 Context', detail: 'Harbourfront / hillside connection highlighting lifestyle location.' },
          { heading: '00:44–00:60 Action', detail: 'Clean end-card directing viewers to book a private appointment.' },
        ],
      },
      {
        id: 'schema',
        label: 'Data Schema',
        summary: 'Timeline scene cue sheet.',
        items: [
          {
            heading: 'Storyboard Cue',
            detail: 'Reusable JSON template for consistent listing films.',
            code: `{
  "scene": 1,
  "timecode": "00:00 - 00:15",
  "framing": "Wide Dusk Establishing",
  "aspectRatios": ["16:9", "9:16"],
  "onScreenText": "West Ridge Residence"
}`,
          },
        ],
      },
      {
        id: 'templates',
        label: 'Message Templates',
        summary: 'YouTube & Reels description structure.',
        items: [
          { heading: 'Video Description Block', detail: 'Concise property specs, location overview, direct enquiry URL, and agency contact details.' },
        ],
      },
      {
        id: 'handover',
        label: 'Human Handover',
        summary: 'Seller sign-off & aviation compliance.',
        items: [
          { heading: 'Owner Approval', detail: 'Private interior shots are never published without explicit seller clearance.' },
        ],
      },
      {
        id: 'hosting',
        label: 'Hosting Notes',
        summary: 'Lightweight interactive storyboard; zero heavy streaming cost.',
        items: [
          { heading: 'Video Delivery', detail: 'Live finished MP4/HLS files can be served via Cloudflare Stream or YouTube embeds.' },
        ],
      },
    ],
  },
  {
    slug: 'real-estate-developer-project-launch-website',
    orderNumber: '11',
    title: 'Real Estate Developer Project Launch Website',
    fictionalBrand: 'Solstice Wharf Residences',
    subtitle: 'Phased off-plan development site with interactive unit matrix, floor inspector, and VIP launch registration.',
    industry: 'Real Estate',
    realEstateGroup: 'Websites & Launches',
    categories: ['Real Estate', 'Websites'],
    featuredOnHome: true,
    label: 'Concept build',
    accentHex: '#1E3A8A',
    surfaceMode: 'dark',
    imageKey: 'developerWaterfront',
    overview:
      'A high-conversion development launch microsite designed to organize multi-phase apartment releases, display clear unit availability, and capture qualified buyer registrations before show-suite opening.',
    operationalProblem:
      'Static PDF price lists quickly go out of date during a launch, causing sales suites to waste time fielding enquiries on already-reserved apartments.',
    systemSolution:
      'An interactive level-by-unit availability matrix where prospective buyers inspect aspect, internal area, terrace size, and guide price before registering for a private launch appointment.',
    deliverables: [
      'Interactive phased building unit matrix',
      'Unit specification & floor aspect inspector',
      'VIP launch registration simulation',
      'Clear Available / Reserved / Coming Soon states',
    ],
    humanHandoverNote:
      'Reservation fees, stage-payment schedules, and sales contract execution are handled exclusively inside the developer sales suite with legal representation.',
    demoType: 'developer-launch',
    artifacts: [
      {
        id: 'workflow',
        label: 'Flow Blueprint',
        summary: 'Coordinating off-plan release waves with sales suite follow-up.',
        items: [
          { heading: '01. Phase Overview', detail: 'Prospects inspect waterfront building layout and released floors.' },
          { heading: '02. Unit Selection', detail: 'Clicking any available apartment surfaces aspect, terrace area, and guide price.' },
          { heading: '03. Launch Registration', detail: 'Buyer submits contact info with target unit type and buying position.' },
        ],
      },
      {
        id: 'schema',
        label: 'Data Schema',
        summary: 'Unit availability matrix structure.',
        items: [
          {
            heading: 'Development Unit',
            detail: 'Clean single-source table keeping launch status transparent.',
            code: `{
  "unit": "B-0402",
  "floor": 4,
  "beds": 2,
  "internalSqM": 88,
  "terraceSqM": 16,
  "aspect": "South-West Harbour",
  "status": "Available"
}`,
          },
        ],
      },
      {
        id: 'templates',
        label: 'Message Templates',
        summary: 'Pre-launch brochure release email.',
        items: [
          { heading: 'VIP Preview Confirmation', detail: '"You are registered for the Solstice Wharf Phase 1 release preview. A sales advisor will share floor plans for your preferred unit type."' },
        ],
      },
      {
        id: 'handover',
        label: 'Human Handover',
        summary: 'Legal & financial boundaries for off-plan sales.',
        items: [
          { heading: 'Deposits & Contracts', detail: 'Never collect reservation funds inside an unverified form; direct to solicitor-approved escrow.' },
        ],
      },
      {
        id: 'hosting',
        label: 'Hosting Notes',
        summary: 'Resilient static launch site built to handle traffic spikes.',
        items: [
          { heading: 'CDN Performance', detail: 'Deployed on Cloudflare Pages edge network for rapid global loading.' },
        ],
      },
    ],
  },
  {
    slug: 'property-investor-lead-qualification-system',
    orderNumber: '12',
    title: 'Property Investor Lead Qualification System',
    fictionalBrand: 'YieldScope Intake',
    subtitle: 'Structured capital-profile questionnaire, acquisition brief generator, and advisor routing console.',
    industry: 'Real Estate',
    realEstateGroup: 'Matching & Booking',
    categories: ['Real Estate', 'Automation & AI', 'CRM & Operations'],
    featuredOnHome: false,
    label: 'Concept build',
    accentHex: '#0F172A',
    surfaceMode: 'light',
    overview:
      'A disciplined intake workflow for investment brokerages and buyer agents who need clear acquisition criteria before dedicating senior research time to sourcing opportunities.',
    operationalProblem:
      'Vague enquiries such as "send me good deals" fill team inboxes without revealing budget range, holding horizon, asset preference, or readiness to transact.',
    systemSolution:
      'A calm multi-step investor intake producing a clean, print-ready Acquisition Brief with explicit routing flags — reserving tax, legal, and financing advice strictly for qualified human specialists.',
    deliverables: [
      'Interactive investor criteria questionnaire',
      'Live structured acquisition brief generator',
      'Copyable brief summary for advisor CRM',
      'Automatic sensitive-topic handover flagging',
    ],
    humanHandoverNote:
      'Tax structuring, cross-border compliance, financing guarantees, and projected yield advice are NEVER provided by automation and trigger mandatory human advisor handover.',
    demoType: 'investor-qualification',
    artifacts: [
      {
        id: 'workflow',
        label: 'Flow Blueprint',
        summary: 'Converting broad interest into an actionable acquisition brief.',
        items: [
          { heading: '01. Asset & Region', detail: 'Captures focus (Residential Buy-to-Let, Multi-Family, Mixed-Use, Commercial).' },
          { heading: '02. Capital Band', detail: 'Records intended allocation range and purchase structure (Cash / Finance).' },
          { heading: '03. Readiness Check', detail: 'Flags timeframe and whether solicitor or tax advisor is already engaged.' },
          { heading: '04. Advisor Briefing', detail: 'Outputs structured dossier ready for direct senior agent follow-up.' },
        ],
      },
      {
        id: 'schema',
        label: 'Data Schema',
        summary: 'Structured acquisition mandate.',
        items: [
          {
            heading: 'Investor Brief',
            detail: 'Clean CRM intake payload.',
            code: `{
  "mandateType": "Multi-Family Residential",
  "allocationBand": "$1.5M - $3.0M",
  "fundingStructure": "Partial Finance",
  "horizon": "5-10 Years",
  "requiresHumanAdvisorReview": true
}`,
          },
        ],
      },
      {
        id: 'templates',
        label: 'Message Templates',
        summary: 'Advisor intro email following brief submission.',
        items: [
          { heading: 'Mandate Review Confirmation', detail: '"Thank you for sharing your acquisition criteria. A senior investment specialist will review your brief and arrange an introductory call."' },
        ],
      },
      {
        id: 'handover',
        label: 'Human Handover',
        summary: 'Regulatory & financial clarity.',
        items: [
          { heading: 'No Financial Advice', detail: 'The intake tool strictly collects criteria; it never forecasts returns or recommends tax structures.' },
        ],
      },
      {
        id: 'hosting',
        label: 'Hosting Notes',
        summary: 'Pure client-side form logic with zero third-party AI keys.',
        items: [
          { heading: 'Data Privacy', detail: 'No sensitive financial account details or IDs are collected on the public intake screen.' },
        ],
      },
    ],
  },

  // =========================================================================
  // 3 SUPPORTING CROSS-INDUSTRY CONCEPTS
  // =========================================================================
  {
    slug: 'boutique-hotel-guest-enquiry-concierge',
    orderNumber: '13',
    title: 'Guest Enquiry & Pre-Arrival Concierge',
    fictionalBrand: 'Linden House Suites',
    subtitle: 'Direct stay FAQ assistant and pre-arrival request router for independent hospitality teams.',
    industry: 'Hospitality',
    categories: ['Other Industries', 'Automation & AI'],
    featuredOnHome: false,
    label: 'Concept build',
    accentHex: '#334155',
    surfaceMode: 'light',
    overview:
      'A practical hospitality concierge concept handling check-in times, parking, breakfast notes, and late-arrival requests cleanly while routing custom group bookings to front-desk managers.',
    operationalProblem:
      'Small hotel desks answer the same arrival questions daily while trying to check guests in personally.',
    systemSolution:
      'Clear interactive guest request selector paired with instant structured answers and direct front-desk escalation for bespoke stays.',
    deliverables: ['Pre-arrival request widget', 'Direct FAQ guidance', 'Front-desk escalation note'],
    humanHandoverNote: 'Refund requests, billing adjustments, and accessibility accommodations always transfer directly to the duty manager.',
    demoType: 'hospitality-concierge',
    artifacts: [
      {
        id: 'workflow',
        label: 'Flow Blueprint',
        summary: 'Routine stay guidance vs. human desk escalation.',
        items: [
          { heading: 'Standard Info', detail: 'Instant answers for check-in, parking, and Wi-Fi guidance.' },
          { heading: 'Bespoke Requests', detail: 'Group bookings and special occasions routed straight to the hotel manager.' },
        ],
      },
      {
        id: 'hosting',
        label: 'Hosting Notes',
        summary: 'Embeddable lightweight widget compatible with static hotel websites.',
        items: [{ heading: 'Independent Hosting', detail: 'Runs directly inside Cloudflare Pages with zero recurring platform fees.' }],
      },
    ],
  },
  {
    slug: 'trades-quote-intake-and-dispatch',
    orderNumber: '14',
    title: 'Quote Intake & Job Dispatch Board',
    fictionalBrand: 'Ridgeline Heating & Electric',
    subtitle: 'Structured repair request intake and technician scheduling triage for local service businesses.',
    industry: 'Home Services',
    categories: ['Other Industries', 'CRM & Operations'],
    featuredOnHome: false,
    label: 'Concept build',
    accentHex: '#1E3A8A',
    surfaceMode: 'light',
    overview:
      'A clean job intake and triage board designed for trades businesses to capture job urgency, postcode, and work type before dispatching technicians.',
    operationalProblem:
      'Missed calls on job sites mean homeowners quickly move on to the next contractor.',
    systemSolution:
      'Structured web intake with interactive dispatch status toggling and automated acknowledgement message drafts.',
    deliverables: ['Urgency-sorted quote board', 'Status workflow controls', 'SMS acknowledgement copy'],
    humanHandoverNote: 'Gas/electrical safety emergencies trigger an immediate emergency phone call instruction instead of a web queue.',
    demoType: 'trades-dispatch',
    artifacts: [
      {
        id: 'workflow',
        label: 'Flow Blueprint',
        summary: 'From missed call or web enquiry to scheduled engineer visit.',
        items: [
          { heading: 'Intake Capture', detail: 'Collects issue type, suburb, and preferred visit day.' },
          { heading: 'Dispatch Triage', detail: 'Office assigns available engineer and triggers confirmation.' },
        ],
      },
      {
        id: 'hosting',
        label: 'Hosting Notes',
        summary: 'Self-contained frontend prototype ready to connect to job software.',
        items: [{ heading: 'Low Maintenance', detail: 'No mandatory monthly builder lock-in.' }],
      },
    ],
  },
  {
    slug: 'showroom-catalogue-and-consultation-booking',
    orderNumber: '15',
    title: 'Showroom Catalogue & Consultation Flow',
    fictionalBrand: 'Keller Architectural Surfaces',
    subtitle: 'Clean sample ordering and showroom consultation booking experience for specialty retailers.',
    industry: 'Local Retail',
    categories: ['Other Industries', 'Websites'],
    featuredOnHome: false,
    label: 'Concept build',
    accentHex: '#475569',
    surfaceMode: 'light',
    overview:
      'A restrained catalogue showcase helping trade buyers and homeowners browse surface finishes, assemble a sample tray, and book an in-person consultation.',
    operationalProblem:
      'Outdated PDF brochures make it hard for showroom visitors to prepare finishes before arriving.',
    systemSolution:
      'Interactive sample tray selector feeding directly into a consultation request summary.',
    deliverables: ['Filterable finish catalogue', 'Sample tray builder', 'Consultation summary output'],
    humanHandoverNote: 'Custom trade pricing, freight schedules, and lead-time guarantees are confirmed personally by showroom consultants.',
    demoType: 'retail-catalog',
    artifacts: [
      {
        id: 'workflow',
        label: 'Flow Blueprint',
        summary: 'Preparing visitors before they step inside the showroom.',
        items: [
          { heading: 'Browse & Pin', detail: 'Customer picks finishes they want to inspect in daylight.' },
          { heading: 'Consultation Prep', detail: 'Tray list is sent to the showroom desk ahead of the visit.' },
        ],
      },
      {
        id: 'hosting',
        label: 'Hosting Notes',
        summary: 'Static catalogue ready for GitHub and Cloudflare Pages.',
        items: [{ heading: 'Zero Vendor Lock-In', detail: 'Simple structured data file updates finishes effortlessly.' }],
      },
    ],
  },
];

export const REAL_ESTATE_CONCEPTS = PORTFOLIO_CONCEPTS.filter(
  (c) => c.industry === 'Real Estate'
);

export const FEATURED_HOME_CONCEPTS = PORTFOLIO_CONCEPTS.filter(
  (c) => c.featuredOnHome
);
