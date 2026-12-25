import type { PortfolioConcept } from '../types/site';
import { TECHNICAL_SCREENSHOTS, VIDEO_ASSETS } from './assets';

export const TECHNICAL_EVIDENCE_PROJECTS: PortfolioConcept[] = [
  {
    slug: 'whatsapp-ai-multimodal-support-agent',
    orderNumber: 'E-01',
    title: 'WhatsApp AI Multimodal Support Agent',
    fictionalBrand: 'n8n Workflow Evidence',
    subtitle: 'Intelligent customer communication through text, voice and image processing.',
    industry: 'Customer Support & Ecommerce',
    industryTags: ['Ecommerce', 'Dental', 'Veterinary', 'Medical', 'Real Estate', 'Hospitality', 'Restaurants', 'Local Services'],
    primaryCategory: 'AI and Automation',
    categories: ['AI and Automation'],
    isRealEvidence: true,
    featuredOnHome: true,
    label: 'Technical demonstration',
    accentHex: '#154B35',
    surfaceMode: 'dark',
    evidenceImages: [TECHNICAL_SCREENSHOTS.whatsappMultimodal],
    overview:
      'A connected WhatsApp automation workflow designed to receive customer enquiries in different formats, process their content through AI models, retrieve conversation context and prepare automated text or audio responses.',
    operationalProblem:
      'Businesses receiving high volumes of WhatsApp messages rarely get plain text only. Customers send voice notes while commuting, photos or receipts needing inspection, and rapid follow-up questions that break single-channel auto-responders.',
    architectureSummary:
      'Built inside n8n with a WhatsApp incoming webhook trigger, message filter, SQL database queries (Postgres node icon visible), conditional branching nodes for text, image, and audio payloads, HTTP requests for media retrieval and WhatsApp Graph API delivery, Google Gemini AI analysis and text-to-speech nodes, memory load/save helpers, and an audio conversion command step before uploading OGG audio back to WhatsApp.',
    systemSolution:
      'Routes every incoming message format down its dedicated processing lane, pulls prior conversation memory, prepares an appropriate text or voice reply, delivers it through WhatsApp, and updates conversation state.',
    systemOutput:
      'Automated WhatsApp text replies, image-inspection follow-ups (including receipt conditional handling), and generated OGG voice note replies sent via the WhatsApp integration endpoints.',
    workflowStages: [
      {
        stage: 'Stage 1',
        title: 'Incoming WhatsApp messages',
        detail: 'The workflow receives incoming WhatsApp messages through the WhatsApp Incoming webhook trigger and begins processing the relevant customer enquiry.',
      },
      {
        stage: 'Stage 2',
        title: 'Message filtering',
        detail: 'The Filter node and conditional routing nodes inspect the incoming payload and determine the appropriate processing route.',
      },
      {
        stage: 'Stage 3',
        title: 'Conversation information',
        detail: 'SQL database operations (Execute a SQL query) and Load Memory components retrieve relevant conversation information before generating a response.',
      },
      {
        stage: 'Stage 4',
        title: 'Text message processing',
        detail: 'Text enquiries take the Only Text Messages branch into Load Memory and Message a model to prepare a context-aware text reply.',
      },
      {
        stage: 'Stage 5',
        title: 'Image processing',
        detail: 'Image messages are fetched through chained HTTP Request nodes, paired with Load Image Memory, and inspected by Analyze an image. An If Receipt conditional branch routes receipt-specific SQL updates and replies.',
      },
      {
        stage: 'Stage 6',
        title: 'Voice message processing',
        detail: 'Audio messages enter the If Audio branch, fetch the audio URL, download the file, load audio memory, run Analyze audio, and pass context into Message a model1.',
      },
      {
        stage: 'Stage 7',
        title: 'Audio response generation',
        detail: 'Generated text passes through Gemini TTS (Google Generative Language POST request), Prepare Audio File, Execute Command conversion, Load OGG Audio, and Upload Audio to WhatsApp.',
      },
      {
        stage: 'Stage 8',
        title: 'WhatsApp response',
        detail: 'Text, image-follow-up, or audio replies are returned through WhatsApp HTTP POST requests (graph.facebook endpoint pattern visible in node subtitles).',
      },
      {
        stage: 'Stage 9',
        title: 'Conversation memory',
        detail: 'Save Memory and follow-up SQL query nodes support storing and updating conversation state after responses are dispatched.',
      },
    ],
    technologies: [
      'n8n',
      'WhatsApp integrations',
      'Google Gemini AI components',
      'SQL database operations (Postgres)',
      'HTTP requests',
      'Conditional routing',
      'Conversation memory',
      'Image analysis',
      'Audio analysis',
      'Text to speech generation',
    ],
    businessApplications: [
      'Customer support',
      'Ecommerce enquiries',
      'Appointment requests',
      'Product information',
      'Service enquiries',
      'Automated customer communication',
      'Multimodal business assistants',
    ],
    intendedBenefits: [
      'Allows customers to message naturally by text, voice note, or image instead of strict menu digits.',
      'Keeps context across turns using memory and SQL lookups rather than treating every reply in isolation.',
      'Reduces repetitive sorting of incoming media types before staff step in on exceptions.',
    ],
    deliverables: [
      'Multimodal message intake and type routing',
      'Image analysis with receipt conditional check',
      'Voice note transcription, reply drafting, and OGG TTS response flow',
      'SQL and memory read/write structure',
    ],
    humanHandoverNote:
      'Production deployments should include explicit escalation branches so billing disputes, medical questions, refunds, and sensitive customer issues hand over immediately to a human team member.',
    ownershipNotice:
      'This screenshot shows an n8n workflow architecture design. It does not prove live production testing or execution history, and the private Render host URL in the browser header has been redacted.',
    uncertainItems: [
      'Exact SQL table schemas and prompt instructions inside the AI nodes are not visible in the screenshot.',
      'Specific conversion binary executed by the Execute Command node cannot be confirmed from the canvas alone (likely audio transcoding to OGG for WhatsApp).',
      'Execution tab results are not shown; no production uptime or accuracy claims are made.',
    ],
    artifacts: [
      {
        id: 'workflow',
        label: 'Observed Canvas Flow',
        summary: 'Verified node paths visible in the supplied 2205 × 972 px screenshot.',
        items: [
          { heading: 'Text Path', detail: 'WhatsApp Incoming → Filter → Execute a SQL query → If1 → Only Text Messages → Load Memory → Message a model → Send WhatsApp Reply → Save Memory → Execute a SQL query1.' },
          { heading: 'Image Path', detail: 'If → HTTP Request → HTTP Request1 → Load Image Memory → Analyze an image → If Receipt → Execute a SQL query2 → Send WhatsApp Reply2.' },
          { heading: 'Audio Path', detail: 'If Audio → Get Audio URL → If2 → Download Audio → Load audio Memory1 → Analyze audio → Message a model1 → Gemini TTS → Prepare Audio File → Execute Command → Load OGG Audio → Upload Audio to WhatsApp → Send WhatsApp Audio.' },
        ],
      },
      {
        id: 'handover',
        label: 'Limits & Verification',
        summary: 'Honest scope notes on what can and cannot be verified from this image.',
        items: [
          { heading: 'Redacted Detail', detail: 'Private host subdomain shown under the screenshot title was redacted before publishing.' },
          { heading: 'Unverified Production Status', detail: 'No execution logs or live client metrics were supplied; presented strictly as a technical demonstration.' },
        ],
      },
    ],
    demoType: 'technical-screenshot',
  },
  {
    slug: 'seo-content-generation-pipeline-n8n',
    orderNumber: 'E-02',
    title: 'SEO Content Generation Pipeline (n8n)',
    fictionalBrand: 'n8n Workflow Evidence',
    subtitle: 'Seven connected research, keyword expansion, content planning, and article drafting sub-workflows.',
    industry: 'Marketing Agencies & Content Operations',
    industryTags: ['Marketing Agencies', 'Professional Services', 'Ecommerce', 'Shopify', 'Founders'],
    primaryCategory: 'AI and Automation',
    categories: ['AI and Automation'],
    isRealEvidence: true,
    featuredOnHome: true,
    label: 'Technical demonstration',
    accentHex: '#154B35',
    surfaceMode: 'dark',
    evidenceImages: [TECHNICAL_SCREENSHOTS.seoContentPipeline],
    overview:
      'A multi-stage n8n automation canvas organizing SEO research and long-form article production into connected modular pipelines, from company ICP profiling through competitor seed keywords, long-tail expansion, subtopic extraction, content strategy, and sectioned article writing.',
    operationalProblem:
      'Manual SEO research requires jumping between company briefs, keyword spreadsheets, search suggestions, outline docs, and drafting tools. Without structured status tracking, research stalls or duplicates work across team members.',
    architectureSummary:
      'Built in n8n as grouped modular stages using webhook/record triggers, record lookup and status-update nodes, external HTTP POST keyword API calls, Split Out and Aggregate array utilities, JavaScript/code extraction nodes, Gemini chat/LLM nodes, Perplexity research nodes, structured Output Parsers, Loop Over Items iteration, and image generation branches.',
    systemSolution:
      'Breaks complex editorial production into trackable stages guarded by status checks (in progress, ready, complete) so research outputs persist cleanly into database records between steps.',
    systemOutput:
      'Structured ICP records, stored seed and long-tail keyword lists, subtopic ideas, section-level research plans, generated article content, and updated article records with accompanying image generation output.',
    workflowStages: [
      {
        stage: 'Module 1',
        title: 'ICP Generator',
        detail: 'Receive Company → Get Company → Check Research Status / Mark Research In Progress → ICP Research (connected to Gemini model, Perplexity, and Output Parser) → Update ICP Record.',
      },
      {
        stage: 'Module 2',
        title: 'Keyword Research',
        detail: 'Receive URL → Get Competitor Record → Check Seed Keyword Status / Mark Seed Keyword In Progress → Set URL → Get Keywords (HTTP POST) → Extract Seed Keywords → Store Seed Keywords → Update Seed Keyword Status.',
      },
      {
        stage: 'Module 3',
        title: 'Longtail Keyword',
        detail: 'Receive Seed Keyword → Get Keyword Record → Check Longtail Status / Mark Longtail In Progress → Set Seed KW → four parallel expansion branches (Get Related Keyword, Get Keyword Ideas, Get Auto Complete, Get Keyword Data) with Split Out/Aggregate steps → Store Longtail Keywords → Update Longtail Keyword Status.',
      },
      {
        stage: 'Module 4',
        title: 'Subtopic Ideas',
        detail: 'Receive Longtail Keyword → Get LT Keyword → Check LT Status / Mark ST In Progress → Get Subtopics → Extracts Ideas → Set Subtopic → Aggregate → Store ST.',
      },
      {
        stage: 'Module 5',
        title: 'Blog Data Collection',
        detail: 'Receive Subtopic → Get Subtopic1 → If Ready / Mark Article Progress → Get ICP Inputs → Get Style Inputs → Standardize Inputs.',
      },
      {
        stage: 'Module 6',
        title: 'Blog Content Strategy',
        detail: 'Content Planner (with Gemini model and Output Parser2) → Split Out Sections → Research Agent (with Gemini model, Perplexity, and Output Parser1) → Merge.',
      },
      {
        stage: 'Module 7',
        title: 'Blog Writing',
        detail: 'Loop Over Items branches into Image Generation (with Output Parser4, Mark Article Complete, Update Blog, Delete Article Data) and Get Latest Article → Basic LLM Chain (with Output Parser3) → Article Updated.',
      },
    ],
    technologies: [
      'n8n',
      'Google Gemini AI models',
      'Perplexity research integration',
      'Structured Output Parsers',
      'HTTP POST keyword API calls',
      'Split Out / Aggregate data utilities',
      'Database record CRUD & status flags',
      'Image generation node',
    ],
    businessApplications: [
      'Marketing agencies managing structured SEO pipelines',
      'Content operations teams separating research from writing',
      'SaaS and ecommerce brands building repeatable editorial briefs',
      'Founders organizing keyword and topic discovery into trackable records',
    ],
    intendedBenefits: [
      'Status flags prevent duplicate research runs on the same company, URL, or keyword.',
      'Modular sub-flows allow teams to review ICPs and outlines before committing to drafting.',
      'Separating research from writing keeps tone and brand-style inputs standardized.',
    ],
    deliverables: [
      'Modular research-to-draft workflow blueprint',
      'Status-guarded record updates across each stage',
      'Keyword expansion and aggregation logic',
      'Content planner, section research, and drafting pipeline',
    ],
    humanHandoverNote:
      'All AI-drafted articles, factual claims, keyword priorities, and generated images require human editorial review before publishing. Search rankings or traffic results are never guaranteed.',
    ownershipNotice:
      'Presented strictly as a technical demonstration based on the supplied n8n workflow screenshot. No execution logs or live client ranking outcomes are claimed.',
    uncertainItems: [
      'Tiny HTTP endpoint URLs inside the Keyword Research and Longtail Keyword nodes are partially illegible at the supplied 1080 × 527 px resolution and are not named here.',
      'Exact database provider icon labels (record read/create/update) and exact Gemini minor version digits inside the lower-resolution blog writing block should be confirmed if deploying to production.',
    ],
    artifacts: [
      {
        id: 'workflow',
        label: 'Modular Sub-Flows',
        summary: 'All seven visual groups shown on the supplied n8n canvas.',
        items: [
          { heading: 'Research Stages', detail: 'ICP Generator, Keyword Research, Longtail Keyword (4 parallel branches), and Subtopic Ideas.' },
          { heading: 'Editorial Stages', detail: 'Blog Data Collection, Blog Content Strategy (planner + research agent), and Blog Writing (loop with text + image branches).' },
        ],
      },
      {
        id: 'handover',
        label: 'Editorial Controls',
        summary: 'Human oversight built into real-world deployments.',
        items: [
          { heading: 'Fact & Brand Verification', detail: 'Editors review AI-researched sections and generated media before any CMS publish step.' },
          { heading: 'Evidence Transparency', detail: 'No ranking, traffic, or viral guarantees are implied by this technical pipeline.' },
        ],
      },
    ],
    demoType: 'technical-screenshot',
  },
  {
    slug: 'ai-appointment-booking-patient-intake-agent',
    orderNumber: 'E-03',
    title: 'AI Appointment Booking and Patient Intake Agent (n8n)',
    fictionalBrand: 'n8n Workflow Evidence',
    subtitle: 'Tool-calling AI receptionist connecting Google Calendar, Google Docs, and Google Sheets.',
    industry: 'Dental, Medical & Veterinary Clinics',
    industryTags: ['Dental', 'Medical', 'Veterinary', 'Beauty & Wellness', 'Local Services'],
    primaryCategory: 'AI and Automation',
    categories: ['AI and Automation'],
    isRealEvidence: true,
    featuredOnHome: true,
    label: 'Technical demonstration',
    accentHex: '#154B35',
    surfaceMode: 'dark',
    evidenceImages: [TECHNICAL_SCREENSHOTS.aiAppointmentBooking],
    overview:
      'A focused tool-calling AI agent workflow built in n8n to handle inbound appointment and intake requests. It reads verified service documents, checks urgency criteria, looks up existing CRM sheet rows, inspects calendar availability, creates bookings, and logs patient details before returning a structured webhook response.',
    operationalProblem:
      'Clinic reception teams juggle repeated questions about available services, existing patient records, appointment slots, and urgent requests across phone, web, and spreadsheets.',
    architectureSummary:
      'An n8n Webhook (POST) triggers an AI Agent powered by an OpenAI Chat Model and a Think reasoning tool. Connected Google Workspace tools include two Google Docs lookups (services_offered, lead_urgency_checker), two Google Sheets operations (crm_lookup, log patient details), and three Google Calendar tools (get_availability, get_appointment, create_appointment), returning through Respond to Webhook.',
    systemSolution:
      'Centralizes service lookup, urgency checking, calendar reading/booking, and contact logging behind one structured AI Agent endpoint that responds cleanly to the calling channel.',
    systemOutput:
      'Structured booking confirmation or intake response returned via Respond to Webhook, accompanied by updated Google Calendar events and Google Sheets patient log records.',
    workflowStages: [
      {
        stage: 'Stage 1',
        title: 'Webhook intake',
        detail: 'Receives an inbound POST payload containing the patient or caller enquiry details.',
      },
      {
        stage: 'Stage 2',
        title: 'AI Agent & reasoning',
        detail: 'Processes the request using the connected OpenAI Chat Model and Think tool to decide which lookups or actions are required.',
      },
      {
        stage: 'Stage 3',
        title: 'Service & urgency rules lookup',
        detail: 'Reads Google Docs documents named services_offered and lead_urgency_checker so responses stay grounded in defined rules.',
      },
      {
        stage: 'Stage 4',
        title: 'CRM lookup & calendar checks',
        detail: 'Reads crm_lookup in Google Sheets and queries Google Calendar via get_availability and get_appointment (getAll events).',
      },
      {
        stage: 'Stage 5',
        title: 'Booking & record logging',
        detail: 'Creates a calendar slot with create_appointment (create: event) and writes intake details using log patient details (appendOrUpdate: sheet).',
      },
      {
        stage: 'Stage 6',
        title: 'Respond to Webhook',
        detail: 'Returns the assistant reply or confirmation back to the connected frontend, voice platform, or messaging tool.',
      },
    ],
    technologies: [
      'n8n',
      'Webhook / Respond to Webhook',
      'AI Agent node',
      'OpenAI Chat Model',
      'Think tool',
      'Google Docs (services_offered, lead_urgency_checker)',
      'Google Sheets (crm_lookup, log patient details)',
      'Google Calendar (get_availability, get_appointment, create_appointment)',
    ],
    businessApplications: [
      'Dental practices managing routine bookings and patient intake',
      'Medical clinics automating non-clinical administrative scheduling',
      'Veterinary clinics checking urgent vs. routine booking paths',
      'Beauty, wellness, and local service businesses booking calendar slots',
    ],
    intendedBenefits: [
      'Keeps service definitions editable inside a familiar Google Doc rather than hardcoding prompts.',
      'Prevents double-booking by reading calendar availability before creating events.',
      'Logs structured intake records consistently into a shared spreadsheet.',
    ],
    deliverables: [
      'Tool-calling booking agent structure',
      'Service and urgency reference document pattern',
      'Google Sheets CRM lookup and upsert integration',
      'Google Calendar availability and booking flow',
    ],
    humanHandoverNote:
      'In real healthcare settings, urgency checking is strictly administrative routing — never automated clinical diagnosis or triage advice. Emergency cases must always direct patients immediately to human staff or local emergency care, and privacy compliance must be configured before live patient data is processed.',
    ownershipNotice:
      'Presented strictly as a technical demonstration from the supplied n8n screenshot. No real patient data or live clinic deployment is represented.',
    uncertainItems: [
      'Memory slot on the AI Agent node has no visible attached sub-node in this snapshot; multi-turn session memory would be attached when deployed.',
      'Exact prompt text and urgency rules inside the Google Docs files are external to the screenshot.',
    ],
    artifacts: [
      {
        id: 'workflow',
        label: 'Connected Tools',
        summary: 'Exact visible sub-nodes attached to the AI Agent.',
        items: [
          { heading: 'Model & Reasoning', detail: 'OpenAI Chat Model and Think tool.' },
          { heading: 'Knowledge Docs', detail: 'Google Docs: services_offered (get: document) and lead_urgency_checker (get: document).' },
          { heading: 'Data & Calendar', detail: 'Google Sheets: crm_lookup (read: sheet) and log patient details (appendOrUpdate: sheet). Google Calendar: get_availability, get_appointment, create_appointment.' },
        ],
      },
      {
        id: 'handover',
        label: 'Safety Boundary',
        summary: 'Required safeguards for clinic deployments.',
        items: [
          { heading: 'No Clinical Advice', detail: 'Assistants handle scheduling and admin details only; medical concerns route directly to clinicians.' },
          { heading: 'Data Privacy Note', detail: 'Production clinics must verify healthcare privacy compliance for any calendar or spreadsheet storage.' },
        ],
      },
    ],
    demoType: 'technical-screenshot',
  },
  {
    slug: 'ai-receptionist-postgres-memory-telegram',
    orderNumber: 'E-04',
    title: 'AI Receptionist with Postgres Memory and Telegram Routing (n8n)',
    fictionalBrand: 'n8n Workflow Evidence (2 Views)',
    subtitle: 'Stateful enquiry receptionist identifying known contacts, storing 20-message history in Postgres, and routing updates to Telegram.',
    industry: 'Multi-Industry Front Desk & Operations',
    industryTags: ['Real Estate', 'Professional Services', 'Local Services', 'Hospitality', 'Ecommerce'],
    primaryCategory: 'AI and Automation',
    categories: ['AI and Automation'],
    isRealEvidence: true,
    featuredOnHome: true,
    label: 'Technical demonstration',
    accentHex: '#154B35',
    surfaceMode: 'dark',
    evidenceImages: [
      TECHNICAL_SCREENSHOTS.aiReceptionistClean,
      TECHNICAL_SCREENSHOTS.aiReceptionistLaptop,
    ],
    overview:
      'A stateful AI receptionist workflow captured in two supplied views (one clean full-canvas screenshot and one secondary laptop capture). It normalizes incoming webhook messages, checks whether a contact already exists in Postgres, saves every turn, retrieves the previous 20 messages for context, drafts a reply via OpenAI, updates contact records, and notifies a team channel via Telegram before responding.',
    operationalProblem:
      'Stateless chat automations forget who contacted the business before, ask returning prospects to repeat themselves, and fail to keep internal teams notified when a contact record changes.',
    architectureSummary:
      'Webhook (POST) → Simplify it (Edit Fields) → Checking existing (Postgres executeQuery) → If #1 branches into Known person vs. Unknown person (+ Execute a SQL query) → Insert in conversation (Postgres) → If → Retrieve the previous 20 conversation (Postgres executeQuery) → AI Agent (OpenAI Chat Model) → Code in JavaScript → Insert in conversation #2 (Postgres) → If #2 → Update the contact (Postgres update) → If #3 → Send a text message (Telegram sendMessage) → Respond to Webhook.',
    systemSolution:
      'Combines contact recognition, persistent SQL conversation logging, rolling 20-message context retrieval, conditional contact updates, and internal Telegram alerts inside a single n8n pipeline.',
    systemOutput:
      'Persistent Postgres conversation rows, updated contact records when conditions trigger, optional internal Telegram notification messages, and a structured reply sent via Respond to Webhook.',
    workflowStages: [
      {
        stage: 'Stage 1',
        title: 'Webhook intake & normalization',
        detail: 'Webhook (POST) passes the incoming message into Simplify it (manual Edit Fields node) to standardize key values.',
      },
      {
        stage: 'Stage 2',
        title: 'Contact existence check',
        detail: 'Checking existing (Postgres executeQuery) looks up the sender, then If #1 routes Known person directly or Unknown person through an SQL insert/query step.',
      },
      {
        stage: 'Stage 3',
        title: 'Log inbound message',
        detail: 'Insert in conversation writes the incoming turn to Postgres, then a conditional If node decides whether to proceed to AI reply generation.',
      },
      {
        stage: 'Stage 4',
        title: 'Retrieve conversation history',
        detail: 'Retrieve the previous 20 conversation pulls recent context rows from Postgres before calling the AI Agent.',
      },
      {
        stage: 'Stage 5',
        title: 'AI Agent & response parsing',
        detail: 'AI Agent (with OpenAI Chat Model) generates the reply, followed by Code in JavaScript to format or inspect the structured output.',
      },
      {
        stage: 'Stage 6',
        title: 'Save reply & update contact',
        detail: 'Insert in conversation #2 stores the outgoing message. If #2 triggers Update the contact in Postgres when new profile details are present.',
      },
      {
        stage: 'Stage 7',
        title: 'Telegram alert & webhook response',
        detail: 'If #3 conditionally triggers Send a text message (Telegram) for team visibility, and Respond to Webhook returns the final response.',
      },
    ],
    technologies: [
      'n8n',
      'Webhook / Respond to Webhook',
      'PostgreSQL (executeQuery, insert, update)',
      'AI Agent with OpenAI Chat Model',
      'JavaScript Code node',
      'Conditional If branching',
      'Telegram Bot notification (sendMessage)',
    ],
    businessApplications: [
      'Real estate agencies logging returning buyers and alerting agents',
      'Service firms maintaining continuous client enquiry history',
      'Front-desk operations pairing automated replies with instant staff Telegram alerts',
      'Businesses separating customer conversation storage from short-lived browser memory',
    ],
    intendedBenefits: [
      'Returning contacts receive context-aware replies without repeating prior details.',
      'Staff receive concise Telegram alerts only when conditional criteria are met.',
      'Rolling SQL history gives teams an auditable record of enquiries.',
    ],
    deliverables: [
      'Grouped primary canvas screenshot and secondary capture documentation',
      'Known vs. unknown contact branching architecture',
      'Rolling 20-message SQL history retrieval pattern',
      'Conditional Telegram handover alert structure',
    ],
    humanHandoverNote:
      'Team members monitor the Telegram alert route to step in on warm leads, complex requests, or edge cases identified by the conditional logic.',
    ownershipNotice:
      'Both supplied screenshots depicting this exact AI Receptionist workflow are grouped here as one project (no duplication). The secondary laptop capture has its browser tabs and private tunnel URL redacted before publication.',
    uncertainItems: [
      'Exact SQL schema definitions, branching rules inside If / If #2 / If #3, and JavaScript parsing logic are internal to the nodes and not visible in the screenshots.',
      'System prompt instructions inside the AI Agent are not shown; execution history is not included.',
    ],
    artifacts: [
      {
        id: 'workflow',
        label: 'Grouped Screenshots',
        summary: 'Why two uploaded files are presented as one project.',
        items: [
          { heading: 'Primary View', detail: 'n8n-ai-receptionist-workflow.png (1651 × 741 px): Clean direct canvas screenshot showing every node clearly.' },
          { heading: 'Secondary Capture', detail: 'n8n-ai-receptionist-laptop-view.png (1080 × 810 px): Laptop screen photo of the identical workflow; private URL and browser tabs redacted.' },
        ],
      },
      {
        id: 'handover',
        label: 'Redaction & Limits',
        summary: 'Security hygiene applied before publishing.',
        items: [
          { heading: 'Removed Tunnel URL', detail: 'Private ngrok workflow URL and unrelated browser tab titles on the laptop photo were masked.' },
          { heading: 'Status', detail: 'Presented honestly as a technical demonstration with no fabricated production test metrics.' },
        ],
      },
    ],
    demoType: 'technical-screenshot',
  },
  {
    slug: 'jarvis-ai-assistant-voice-interaction',
    orderNumber: 'E-05',
    title: 'JARVIS AI Assistant and Intelligent Voice Interaction',
    fictionalBrand: 'Interactive Voice Assistant Reference',
    subtitle: 'Desktop voice and text assistant demonstrating wake-word interaction, local app/file control, Spotify playback, memory lookup, and webcam face registration.',
    industry: 'AI Assistants & Voice Interaction',
    industryTags: ['Founders', 'Professional Services', 'Ecommerce', 'Local Services'],
    primaryCategory: 'AI and Automation',
    categories: ['AI and Automation', 'AI Video'],
    isRealEvidence: true,
    isPlayableVideo: true,
    featuredOnHome: true,
    label: 'Educational technical reference',
    accentHex: '#154B35',
    surfaceMode: 'dark',
    videoAsset: VIDEO_ASSETS.jarvisDemo,
    overview:
      'A landscape screen recording (4:01) demonstrating an interactive browser-based AI assistant ("SYSTEM ONLINE // JARVIS") paired with a local desktop backend. The video shows voice and text commands executing desktop tasks, media playback, memory recall, terminal inspection, and multi-pose webcam person registration.',
    operationalProblem:
      'Many teams hear about voice assistants without seeing how wake words, speech-to-text, tool execution, visual feedback states, local memory, and response latency behave together in a real desktop interface.',
    architectureSummary:
      'Browser UI running locally showing an animated glowing particle sphere transitioning between standby, listening, thinking, and responding states, paired with Continuous Speaking and Monitoring toggles, text command input, and a Register Person button. Background editor/console views briefly show local Python backend services, Whisper speech-to-text logging, Ollama generation indicator, Chroma data directory, tool-call dispatch, and vision/webcam files.',
    systemSolution:
      'Illustrates how natural-language voice commands can route through structured backend tools to manipulate folders, launch desktop apps, run terminal commands, query stored memory, and recognize registered people.',
    systemOutput:
      'Live spoken responses with visible UI state changes, executed local desktop actions (folder creation, VS Code launch, Spotify song playback, Discord launch, git status output), and stored webcam face embeddings.',
    workflowStages: [
      {
        stage: 'Action 1',
        title: 'Desktop folder creation & Explorer launch',
        detail: 'Voice command creates "new folder" on the Windows Desktop and opens File Explorer to confirm.',
      },
      {
        stage: 'Action 2',
        title: 'Project folder creation & VS Code launch',
        detail: 'Creates/opens the Desktop project folder "Viera" in VS Code (showing backend/frontend files).',
      },
      {
        stage: 'Action 3',
        title: 'Media playback via Spotify',
        detail: 'Plays the requested song ("For a Reason" by Karan Aujla) inside the Spotify desktop app and speaks confirmation.',
      },
      {
        stage: 'Action 4',
        title: 'Person identification & memory lookup',
        detail: 'Answers "Who is in front of you?" using stored webcam embeddings and answers a stored personal memory query by voice.',
      },
      {
        stage: 'Action 5',
        title: 'Desktop app launch & terminal command',
        detail: 'Opens Discord via an openApp tool call, then executes "git status" in the Viera folder and honestly reports that it is not a git repository.',
      },
      {
        stage: 'Action 6',
        title: 'Multi-pose webcam person registration',
        detail: 'Prompts center, left, right, up, and down poses to register a face profile; DevTools console logs Whisper STT text, stored embeddings count, and TTS first-audio latency.',
      },
    ],
    technologies: [
      'Browser voice/text interface',
      'Local Python backend',
      'Whisper speech-to-text (visible in console logs)',
      'Ollama local generation (visible in terminal status)',
      'Tool-calling desktop execution (files, apps, terminal)',
      'Text-to-speech playback',
      'Webcam face embedding registration',
    ],
    businessApplications: [
      'Intelligent personal assistants',
      'Custom business AI assistants',
      'Voice controlled systems',
      'Automated task management',
      'Interactive AI dashboards',
      'Connected business tools',
      'Intelligent workflow automation',
    ],
    intendedBenefits: [
      'Shows realistic voice-to-tool flow including honest error reporting (e.g. non-git directory).',
      'Demonstrates clear UI feedback states (standby, listening, thinking, responding) that reduce user uncertainty.',
      'Provides a concrete reference point when scoping custom business assistants and voice interfaces.',
    ],
    deliverables: [
      'Playable 4:01 landscape MP4 video (854 × 480 px)',
      'Accurate demonstration breakdown grounded strictly in the recording',
      'Clear ownership and privacy review notice',
    ],
    humanHandoverNote:
      'Production business assistants must restrict tool permissions carefully, obtain explicit consent before storing biometric/face data or personal memories, and include human confirmation before destructive file or system operations.',
    ownershipNotice:
      'Educational technical reference only — NOT presented as a completed JOHN JASPER client project. The recording shows a third-party creator desktop (including local usernames, personal bio notes, music playback, Discord, and face registration). Confirm republication rights and complete privacy review before public marketing use.',
    uncertainItems: [
      'Specific Whisper model size, Ollama model name, TTS voice provider, and face-embedding algorithm are not explicitly confirmed inside the video frames.',
      'Do not assume commercial licensing rights without confirming directly with the original video owner.',
    ],
    artifacts: [
      {
        id: 'workflow',
        label: 'Observed Video Details',
        summary: 'Verified format and strictly observed capabilities.',
        items: [
          { heading: 'Media Format', detail: 'jarvis-ai-assistant-demo.mp4 · 854 × 480 px (landscape 16:9) · 30 fps · 4:01 duration · H.264/AAC.' },
          { heading: 'Observed Tools', detail: 'Folder creation, File Explorer, VS Code, Spotify, Discord launch, git status, memory recall, webcam face registration.' },
        ],
      },
      {
        id: 'handover',
        label: 'Permission & Privacy Flag',
        summary: 'Items requiring confirmation before public launch.',
        items: [
          { heading: 'Third-Party Content', detail: 'Confirm creator ownership and written permission to publish this demonstration publicly.' },
          { heading: 'Personal Details Visible', detail: 'Local folder paths, personal university/bio note, music track, and name/face registration appear in the screen recording.' },
        ],
      },
    ],
    demoType: 'video-demo',
  },
  {
    slug: 'interactive-ai-assistant-robotics-demo',
    orderNumber: 'E-06',
    title: 'Interactive AI Assistant and Robotics Demonstration',
    fictionalBrand: 'Interactive Countertop Robot Reference',
    subtitle: 'Portrait demonstration of a countertop conversational robot taking multilingual English and Hindi cafe orders.',
    industry: 'Hospitality, Restaurants & Interactive Customer Experience',
    industryTags: ['Restaurants', 'Hospitality', 'Ecommerce', 'Local Services'],
    primaryCategory: 'AI and Automation',
    categories: ['AI and Automation', 'AI Video'],
    isRealEvidence: true,
    isPlayableVideo: true,
    featuredOnHome: true,
    label: 'Educational technical reference',
    accentHex: '#154B35',
    surfaceMode: 'dark',
    videoAsset: VIDEO_ASSETS.robotDemo,
    overview:
      'A portrait video (0:51) showing a physical dark grey countertop robot housing with an orange rectangular bezel and animated dot-matrix display face greeting guests at "Demo Cafe Koramangala" and completing a spoken food order across English and Hindi.',
    operationalProblem:
      'Restaurants, cafes, hotels, and reception desks often serve multilingual walk-in customers during rush periods when staff are busy preparing orders or assisting other guests.',
    architectureSummary:
      'Physical desktop/countertop robot enclosure with an animated dot-matrix screen face responding to spoken input with conversational voice output and interactive menu context. Internal hardware specifications, microcontrollers, sensors, and cloud/local AI models are not disclosed in the video.',
    systemSolution:
      'Demonstrates natural spoken greeting, menu option pricing, item addition, polite upselling, and seamless mid-conversation switching between English and Hindi while preserving the active order summary.',
    systemOutput:
      'Spoken multilingual order confirmation (1 Paneer Tikka Sandwich, 170 rupees) paired with animated facial expression feedback on the dot-matrix display.',
    workflowStages: [
      {
        stage: 'Step 1',
        title: 'Storefront greeting',
        detail: 'Greets the visitor as "Demo Cafe Koramangala", introducing filter coffee, sandwiches, and desserts.',
      },
      {
        stage: 'Step 2',
        title: 'Menu options & pricing',
        detail: 'When the visitor asks for a sandwich, lists "Veg Grilled Sandwich for 130 rupees" and "Paneer Tikka Sandwich for 170 rupees".',
      },
      {
        stage: 'Step 3',
        title: 'Order capture & upsell prompt',
        detail: 'Confirms adding 1 Paneer Tikka Sandwich (170 rupees) and asks whether the guest would like coffee with it.',
      },
      {
        stage: 'Step 4',
        title: 'Mid-conversation language switch',
        detail: 'Visitor asks in Hindi ("Kya tum Hindi mein baat kar sakte ho?"). Robot switches smoothly into Hindi ("Ji haan, bilkul...").',
      },
      {
        stage: 'Step 5',
        title: 'Context-preserving summary',
        detail: 'Repeats the existing order total in Hindi (1 Paneer Tikka Sandwich, 170 rupees) and suggests filter coffee again.',
      },
    ],
    technologies: [
      'Conversational voice interaction',
      'Multilingual speech handling (English & Hindi)',
      'Order state context retention',
      'Animated dot-matrix facial display',
      'Physical countertop enclosure',
    ],
    businessApplications: [
      'Cafe and restaurant interactive ordering kiosks',
      'Hotel lobby and hospitality greeting assistants',
      'Multilingual customer enquiry counters',
      'Retail product recommendation experiences',
    ],
    intendedBenefits: [
      'Shows how voice ordering preserves cart context even when a guest switches languages mid-sentence.',
      'Friendly visual face cues communicate active attention without requiring complex touchscreen menus.',
      'Illustrates the conversational software layer JOHN JASPER focuses on alongside custom business workflows.',
    ],
    deliverables: [
      'Playable 0:51 portrait MP4 video (480 × 854 px)',
      'Honest interaction breakdown matching the exact audio',
      'Clear ownership and hardware-scope disclosure',
    ],
    humanHandoverNote:
      'In live hospitality environments, payment confirmation, allergen guidance, dietary safety, and complaint resolution always remain with trained staff.',
    ownershipNotice:
      'Educational technical reference only — NOT presented as a completed JOHN JASPER hardware build or client project. Confirm republication rights with the original creator before public marketing use.',
    uncertainItems: [
      'Hardware internals (compute board, microphone, speaker, display driver, power supply, enclosure material) are not shown or claimed.',
      'Backend AI model, POS integration, and pricing/availability of the physical robot unit are not disclosed in the video.',
    ],
    artifacts: [
      {
        id: 'workflow',
        label: 'Observed Video Details',
        summary: 'Verified format and strictly observed interaction.',
        items: [
          { heading: 'Media Format', detail: 'interactive-ai-robot-demo.mp4 · 480 × 854 px (portrait 9:16) · 30 fps · 0:51 duration · H.264/AAC.' },
          { heading: 'Observed Interaction', detail: 'Demo Cafe Koramangala greeting → Veg/Paneer sandwich pricing → add 1 Paneer Tikka (170 rupees) → English-to-Hindi switch preserving order summary.' },
        ],
      },
      {
        id: 'handover',
        label: 'Scope & Permission Flag',
        summary: 'Honest boundaries for prospective clients.',
        items: [
          { heading: 'No Invented Hardware Specs', detail: 'No processor, battery, sensor, or pricing figures are fabricated.' },
          { heading: 'Ownership Review', detail: 'Confirm creator permission before publishing on live commercial marketing pages.' },
        ],
      },
    ],
    demoType: 'video-demo',
  },
];
