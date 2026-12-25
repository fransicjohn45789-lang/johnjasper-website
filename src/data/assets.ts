export const ASSETS = {
  heroBusinessAutomation: '/src/assets/images/hero_business_automation_1798150926002.jpg',
  automationDashboard: '/src/assets/images/automation_dashboard_clean_1798228595364.jpg',
  shopifyMerchandise: '/src/assets/images/shopify_studio_merchandise_1798150926257.jpg',
  clinicReception: '/src/assets/images/modern_clinic_reception_1798150926761.jpg',
  heroRealEstate: '/src/assets/images/hero_real_estate_architecture_1798146879884.jpg',
  commercialTower: '/src/assets/images/commercial_office_tower_1798146879228.jpg',
  luxuryInterior: '/src/assets/images/luxury_interior_living_1798146880522.jpg',
  developerWaterfront: '/src/assets/images/developer_waterfront_launch_1798146881917.jpg',
  aerialEstate: '/src/assets/images/aerial_estate_twilight_1798146880780.jpg',
  rentalApartments: '/src/assets/images/modern_rental_apartments_1798146881817.jpg',
} as const;

export const TECHNICAL_SCREENSHOTS = {
  whatsappMultimodal: {
    src: '/assets/portfolio/n8n-whatsapp-multimodal-support-agent.png',
    alt: 'n8n workflow editor showing WhatsApp AI Multimodal Support Agent with text, image, and voice processing branches',
    caption: 'WhatsApp AI Multimodal Support Agent (n8n workflow editor). Private host endpoint redacted before publication.',
    width: 2205,
    height: 972,
    redactionNote: 'Private Render host URL in the top browser bar has been redacted.',
  },
  seoContentPipeline: {
    src: '/assets/portfolio/n8n-seo-content-generation-pipeline.png',
    alt: 'n8n workflow editor showing the SEO Content Generation Pipeline across seven grouped automation modules',
    caption: 'SEO Content Generation Pipeline (n8n workflow editor): ICP Generator, Keyword Research, Longtail Keyword, Subtopic Ideas, Blog Data Collection, Blog Content Strategy, and Blog Writing.',
    width: 1080,
    height: 527,
  },
  aiAppointmentBooking: {
    src: '/assets/portfolio/n8n-ai-appointment-booking-agent.png',
    alt: 'n8n workflow editor showing AI Appointment Booking Agent connected to OpenAI Chat Model, Think tool, Google Docs, Google Sheets, and Google Calendar',
    caption: 'AI Appointment Booking and Patient Intake Agent (n8n workflow editor).',
    width: 1036,
    height: 463,
  },
  aiReceptionistClean: {
    src: '/assets/portfolio/n8n-ai-receptionist-workflow.png',
    alt: 'Clean n8n workflow screenshot showing AI Receptionist routing Webhook enquiries through Postgres memory, AI Agent, OpenAI Chat Model, JavaScript processing, and Telegram notification',
    caption: 'AI Receptionist workflow (direct full-canvas screenshot). Primary technical evidence view.',
    width: 1651,
    height: 741,
  },
  aiReceptionistLaptop: {
    src: '/assets/portfolio/n8n-ai-receptionist-laptop-view.png',
    alt: 'Secondary laptop capture showing the same AI Receptionist n8n workflow with private browser URL and tabs redacted',
    caption: 'AI Receptionist workflow (secondary laptop capture). Same workflow shown above; browser tabs and private workflow URL redacted.',
    width: 1080,
    height: 810,
    redactionNote: 'Browser tab titles and private workflow tunnel URL have been redacted.',
  },
} as const;

export const VIDEO_ASSETS = {
  jarvisDemo: {
    src: '/assets/videos/jarvis-ai-assistant-demo.mp4',
    poster: '/assets/videos/jarvis-ai-assistant-poster.jpg',
    width: 854,
    height: 480,
    durationLabel: '4:01',
    durationSeconds: 242,
    orientation: 'landscape' as const,
    alt: 'JARVIS AI Assistant desktop voice interaction screen recording',
  },
  robotDemo: {
    src: '/assets/videos/interactive-ai-robot-demo.mp4',
    poster: '/assets/videos/interactive-ai-robot-poster.jpg',
    width: 480,
    height: 854,
    durationLabel: '0:51',
    durationSeconds: 52,
    orientation: 'portrait' as const,
    alt: 'Interactive countertop AI robot demonstrating multilingual cafe ordering',
  },
} as const;

export const SERVICE_EMAIL = 'johnjasperservice@gmail.com';
export const WEB_EMAIL = 'johnjasperweb@gmail.com';
export const CONTACT_EMAIL = SERVICE_EMAIL;

export const BRAND_NAME = 'JOHN JASPER';
export const BRAND_SERVICE_LINE =
  'AI Automation • Websites • Shopify • AI Video';
export const SITE_URL = 'https://johnjasper.pages.dev';
