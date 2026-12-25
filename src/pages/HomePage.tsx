import { useState } from 'react';
import {
  ArrowRight,
  Check,
  ChevronDown,
  Copy,
  Mail,
  MessageSquare,
  PhoneCall,
  Share2,
  ShieldCheck,
  ShoppingBag,
  Workflow,
  Globe,
  Bot,
} from 'lucide-react';
import type { PageRoute } from '../types/site';
import {
  ASSETS,
  BRAND_NAME,
  BRAND_SERVICE_LINE,
  SERVICE_EMAIL,
  SITE_URL,
  WEB_EMAIL,
} from '../data/assets';
import {
  ADDITIONAL_HOME_CONCEPTS,
  PLAYABLE_VIDEO_PROJECTS,
  PORTFOLIO_CONCEPTS,
  TECHNICAL_SCREENSHOT_PROJECTS,
} from '../data/portfolioData';
import { INDUSTRIES } from '../data/industriesData';
import { ConceptCard } from '../components/ConceptCard';
import { NativeVideoPlayer } from '../components/NativeVideoPlayer';
import { ImageWithFallback } from '../components/ImageWithFallback';

interface HomePageProps {
  onNavigate: (route: PageRoute) => void;
  onOpenService: (slug: string) => void;
  onOpenProject: (slug: string) => void;
}

const PROBLEMS = [
  {
    title: 'Slow replies to everyday enquiries',
    detail: 'Prospective customers reach out across WhatsApp, email, web forms, and phone lines while your team is busy serving existing clients.',
  },
  {
    title: 'Manual copy and paste across tools',
    detail: 'Staff lose hours copying contact details, booking requests, and order updates between spreadsheets, calendars, and CRM records.',
  },
  {
    title: 'Disconnected websites and follow ups',
    detail: 'Outdated pages hide key information and send enquiries into unmonitored inboxes without clear reminders or handover.',
  },
  {
    title: 'Inconsistent content and customer updates',
    detail: 'Weekly updates stall because adapting posts, booking reminders, and post-purchase messages manually takes too much time.',
  },
];

const DELIVERY_STEPS = [
  { step: '01', title: 'Understand the business', detail: 'Clarify your goals, main customer enquiry channels, and the repetitive work slowing your team down.' },
  { step: '02', title: 'Map the existing system', detail: 'Document current tools, spreadsheets, forms, calendars, and exact moments where human judgment is required.' },
  { step: '03', title: 'Agree on project requirements and paid phases', detail: 'Confirm written scope, deliverables, milestones, and fees before build work begins.' },
  { step: '04', title: 'Build the solution', detail: 'Configure workflows, websites, Shopify improvements, or assistants using approved integrations.' },
  { step: '05', title: 'Test the solution', detail: 'Check edge cases, error paths, mobile layouts, and human handover rules on representative test data.' },
  { step: '06', title: 'Deliver documentation', detail: 'Provide clear plain-English notes showing how everything connects and how staff manage daily tasks.' },
  { step: '07', title: 'Provide agreed support', detail: 'Stay available for updates, adjustments, or troubleshooting under the support scope agreed at handover.' },
];

const FAQS = [
  {
    q: 'What services are available?',
    a: 'We build WhatsApp automation, AI receptionists and voice agents, custom AI agents, n8n workflow automation, CRM and email follow-up systems, social media automation, business websites, Shopify stores and ecommerce automation, AI video concepts, and dedicated real estate solutions.',
  },
  {
    q: 'How does WhatsApp automation work?',
    a: 'Using authorized WhatsApp Business integrations, incoming customer messages enter an automated workflow that filters the request, checks conversation memory or database records, prepares an approved response, updates your CRM or calendar, and hands complex issues directly to your team.',
  },
  {
    q: 'Can AI assistants process voice notes and images?',
    a: 'Yes. As illustrated in our WhatsApp AI Multimodal Support Agent n8n workflow screenshot, incoming voice notes can be transcribed and answered by text or generated audio, and attached images such as product photos or receipts can be inspected via vision analysis with conditional routing.',
  },
  {
    q: 'Can you build AI receptionists?',
    a: 'Yes. We design call, web, and messaging reception workflows that greet visitors, answer approved common questions, capture enquiry details, check calendar availability, and escalate urgent or sensitive requests straight to human staff.',
  },
  {
    q: 'Can you repair existing n8n workflows?',
    a: 'Yes. We review existing n8n pipelines to locate broken nodes, credential issues, fragile branching, missing error handling, and lost context, then document clean fixes.',
  },
  {
    q: 'Can you automate social media posting?',
    a: 'Yes. We build multi-platform draft adaptation, scheduling, and approval workflows for TikTok, Instagram, Facebook, YouTube, LinkedIn, and X using approved integrations. We do not guarantee viral content, unrestricted automated posting, or guaranteed engagement.',
  },
  {
    q: 'Can you connect websites to CRM systems?',
    a: 'Yes. Forms, booking requests, and website chat assistants can be linked directly to CRM pipelines, email acknowledgements, spreadsheets, databases, and internal team alerts.',
  },
  {
    q: 'Can you automate Shopify stores?',
    a: 'Yes. Alongside Shopify store development, redesigns, and migrations, we automate order notifications, low-stock alerts, post-purchase email marketing, WhatsApp ecommerce updates, and routine order-status support.',
  },
  {
    q: 'Do you provide real estate automation?',
    a: 'Yes. Real estate is a dedicated industry section covering property listing websites, AI receptionists, WhatsApp viewing booking, CRM pipelines, property matching, rental management, and property marketing workflows.',
  },
  {
    q: 'Can you create AI video advertisements?',
    a: 'Yes. We structure and plan short-form promotional advertisements, product demos, explainers, and spokesperson concepts sized cleanly for websites, YouTube, TikTok, Instagram Reels, and Facebook. Only real, playable MP4 video files are published in our portfolio.',
  },
  {
    q: 'What do the portfolio demonstrations represent?',
    a: 'Every item is labeled honestly. Uploaded n8n screenshots are technical architecture demonstrations (with private host URLs redacted). The two playable MP4 videos are educational technical references flagged for ownership confirmation prior to public marketing use, appearing under both AI and Automation and AI Video. Remaining items are original interactive concept builds.',
  },
  {
    q: 'How are projects priced?',
    a: 'Projects are quoted clearly in writing based on workflow complexity, number of connected tools, and page scope. Work proceeds in agreed paid phases. We do not offer free mockups, free reviews, or free project builds.',
  },
  {
    q: 'Who owns the completed systems?',
    a: 'Upon completion and full payment of agreed phases, clients retain ownership and control of the custom websites, workflows, and documentation delivered for their own accounts.',
  },
  {
    q: 'What happens when AI cannot answer a customer?',
    a: 'Every workflow includes explicit boundary rules. Complaints, refunds, clinical questions, legal discussions, pricing negotiations, or out-of-scope enquiries halt automated replies and notify a human team member.',
  },
  {
    q: 'Is support available after delivery?',
    a: 'Yes. Ongoing adjustments, troubleshooting, and agreed maintenance support can be arranged following documented handover.',
  },
];

export function HomePage({ onNavigate, onOpenService, onOpenProject }: HomePageProps) {
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const [copiedEmail, setCopiedEmail] = useState<'service' | 'web' | null>(null);

  const handleCopy = async (email: string, key: 'service' | 'web') => {
    try {
      await navigator.clipboard.writeText(email);
      setCopiedEmail(key);
      window.setTimeout(() => setCopiedEmail(null), 2000);
    } catch {
      // Clipboard unavailable in restricted contexts.
    }
  };

  return (
    <div className="animate-settle bg-[#FAFAF7] text-[#202723]">
      {/* 2. MAIN HERO */}
      <section className="max-w-[1280px] mx-auto px-5 sm:px-8 pt-12 pb-16 lg:pt-20 lg:pb-24">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-6 space-y-6">
            <p className="text-[12.5px] font-semibold tracking-[0.06em] uppercase text-[#154B35]">
              {BRAND_SERVICE_LINE}
            </p>
            <h1 className="text-[36px] sm:text-[48px] font-extrabold tracking-[-0.03em] leading-[1.08] text-[#202723]">
              We build intelligent systems that make your business work better.
            </h1>
            <p className="text-[17px] leading-relaxed text-[#4A544E] max-w-xl">
              From WhatsApp automation and AI receptionists to connected websites, Shopify stores
              and automated marketing systems, we build practical solutions around your business
              needs.
            </p>
            <div className="flex flex-wrap items-center gap-3 pt-2">
              <button
                type="button"
                onClick={() => onNavigate('contact')}
                className="inline-flex items-center gap-2 px-6 py-3 bg-[#154B35] hover:bg-[#103C2B] text-[#FAFAF7] text-[14.5px] font-semibold rounded-md transition-colors cursor-pointer"
              >
                Discuss Your Project
                <ArrowRight className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={() => onNavigate('portfolio')}
                className="inline-flex items-center gap-2 px-6 py-3 bg-white hover:bg-[#EDF3EF] text-[#202723] border border-[#E2E5E1] text-[14.5px] font-semibold rounded-md transition-colors cursor-pointer"
              >
                View Portfolio
              </button>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="rounded-2xl overflow-hidden border border-[#E2E5E1] bg-white shadow-sm aspect-[16/10]">
              <ImageWithFallback
                src={ASSETS.heroBusinessAutomation}
                alt="Connected business automation workspace combining customer enquiries, workflows, and AI assistants"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* 3. SERVICE STRIP */}
      <section className="bg-[#154B35] text-[#FAFAF7] border-y border-[#103C2B]">
        <div className="max-w-[1280px] mx-auto px-5 sm:px-8 py-5 flex flex-wrap items-center justify-between gap-4">
          <span className="text-[13px] font-semibold tracking-[0.04em] text-[#EDF3EF]">
            {BRAND_SERVICE_LINE}
          </span>
          <div className="flex flex-wrap items-center gap-5 text-[13px] font-medium">
            <button type="button" onClick={() => onOpenService('whatsapp-automation')} className="hover:underline underline-offset-4 cursor-pointer">
              WhatsApp Automation
            </button>
            <button type="button" onClick={() => onOpenService('ai-receptionists-voice-agents')} className="hover:underline underline-offset-4 cursor-pointer">
              AI Receptionists
            </button>
            <button type="button" onClick={() => onOpenService('website-development')} className="hover:underline underline-offset-4 cursor-pointer">
              Websites
            </button>
            <button type="button" onClick={() => onOpenService('shopify-ecommerce-automation')} className="hover:underline underline-offset-4 cursor-pointer">
              Shopify
            </button>
            <button type="button" onClick={() => onNavigate('real-estate')} className="hover:underline underline-offset-4 cursor-pointer">
              Real Estate
            </button>
          </div>
        </div>
      </section>

      {/* 4. BUSINESS PROBLEMS WE SOLVE */}
      <section className="max-w-[1280px] mx-auto px-5 sm:px-8 py-20">
        <div className="max-w-2xl space-y-3 mb-10">
          <div className="text-[12px] font-semibold uppercase tracking-[0.06em] text-[#154B35]">
            Business Problems We Solve
          </div>
          <h2 className="text-[30px] sm:text-[36px] font-bold tracking-[-0.02em] text-[#202723]">
            Replace repetitive manual chasing with calm, connected operations.
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {PROBLEMS.map((item, idx) => (
            <div
              key={item.title}
              className="bg-white border border-[#E2E5E1] rounded-xl p-6 space-y-3"
            >
              <div className="text-[12px] font-mono-tech font-semibold text-[#154B35]">
                0{idx + 1}
              </div>
              <h3 className="text-[17px] font-bold text-[#202723] leading-snug">
                {item.title}
              </h3>
              <p className="text-[14px] text-[#4A544E] leading-relaxed">{item.detail}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 5. FEATURED AUTOMATION SERVICES */}
      <section className="bg-[#EDF3EF] border-y border-[#D4E2D9]">
        <div className="max-w-[1280px] mx-auto px-5 sm:px-8 py-20 space-y-10">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div className="max-w-2xl space-y-2.5">
              <div className="text-[12px] font-semibold uppercase tracking-[0.06em] text-[#154B35]">
                Featured Automation Services
              </div>
              <h2 className="text-[30px] sm:text-[36px] font-bold tracking-[-0.02em] text-[#202723]">
                WhatsApp automation, AI agents, voice reception, and connected workflows.
              </h2>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('services')}
              className="inline-flex items-center gap-1.5 text-[14px] font-semibold text-[#154B35] hover:underline cursor-pointer"
            >
              View all services
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>

          <div className="bg-white border border-[#D4E2D9] rounded-2xl p-6 sm:p-8 lg:p-10 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
            <div className="lg:col-span-6 space-y-5">
              <h3 className="text-[26px] sm:text-[32px] font-bold tracking-[-0.02em] leading-[1.15] text-[#202723]">
                Intelligent Automation for Modern Businesses
              </h3>
              <p className="text-[15.5px] leading-relaxed text-[#4A544E] max-w-xl">
                Connect your business tools, automate repetitive tasks, manage customer enquiries
                and improve daily operations with intelligent systems built around your business
                needs.
              </p>
              <div className="pt-1">
                <button
                  type="button"
                  onClick={() => onNavigate('services')}
                  className="inline-flex items-center gap-2 px-5 py-3 bg-[#154B35] hover:bg-[#103C2B] text-[#FAFAF7] text-[14px] font-semibold rounded-md transition-colors cursor-pointer"
                >
                  Explore Automation Services
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="rounded-xl overflow-hidden border border-[#E2E5E1] bg-[#FAFAF7] aspect-[16/10]">
                <ImageWithFallback
                  src={ASSETS.automationDashboard}
                  alt="Business automation dashboard showing leads, invoices, analytics, WhatsApp automation, email automation, AI reply assistant, and workflow automation"
                  className="w-full h-full object-contain"
                />
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {/* Primary featured WhatsApp card */}
            <div className="md:col-span-2 lg:col-span-2 bg-[#103C2B] text-[#FAFAF7] rounded-2xl p-7 sm:p-8 flex flex-col justify-between gap-6">
              <div className="space-y-3">
                <div className="inline-flex items-center gap-2 text-[12px] font-semibold text-[#EDF3EF] uppercase tracking-[0.06em]">
                  <MessageSquare className="w-4 h-4" />
                  Primary Service
                </div>
                <h3 className="text-[26px] font-bold leading-tight">
                  WhatsApp Business Automation
                </h3>
                <p className="text-[15px] text-[#EDF3EF]/85 leading-relaxed max-w-2xl">
                  Help customers get clear answers fast across text messages, voice notes, and
                  attached images. Capture enquiries, qualify leads, book appointments, update your
                  CRM and SQL database, keep conversation memory, and hand sensitive chats straight
                  to your staff — built with approved integrations and consent-based communication.
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-1.5 pt-2 text-[13.5px] text-[#EDF3EF]/90">
                  {[
                    'Automated text, voice & image processing',
                    'Appointment booking & customer follow up',
                    'CRM, database & conversation memory',
                    'Human handover & WhatsApp ecommerce',
                  ].map((item) => (
                    <div key={item} className="flex items-center gap-2">
                      <Check className="w-4 h-4 shrink-0 text-[#A7CEB8]" />
                      <span>{item}</span>
                    </div>
                  ))}
                </div>
              </div>
              <div className="flex flex-wrap gap-3">
                <button
                  type="button"
                  onClick={() => onOpenService('whatsapp-automation')}
                  className="inline-flex items-center gap-2 px-5 py-2.5 bg-[#FAFAF7] text-[#103C2B] hover:bg-[#EDF3EF] text-[13.5px] font-bold rounded-md cursor-pointer transition-colors"
                >
                  Explore WhatsApp Automation
                  <ArrowRight className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={() => onOpenProject('whatsapp-ai-multimodal-support-agent')}
                  className="inline-flex items-center gap-2 px-5 py-2.5 border border-white/30 hover:bg-white/10 text-[#FAFAF7] text-[13.5px] font-semibold rounded-md cursor-pointer transition-colors"
                >
                  Inspect WhatsApp Workflow
                </button>
              </div>
            </div>

            <button
              type="button"
              onClick={() => onOpenService('ai-receptionists-voice-agents')}
              className="text-left bg-white border border-[#D4E2D9] hover:border-[#154B35] rounded-2xl p-6 flex flex-col justify-between gap-5 cursor-pointer transition-colors"
            >
              <div className="space-y-3">
                <PhoneCall className="w-5 h-5 text-[#154B35]" />
                <h3 className="text-[19px] font-bold text-[#202723]">
                  AI Receptionists &amp; Voice Agents
                </h3>
                <p className="text-[14px] text-[#4A544E] leading-relaxed">
                  Telephone assistants, missed-call recovery, call routing, customer qualification,
                  and appointment scheduling with safe escalation rules.
                </p>
              </div>
              <span className="inline-flex items-center gap-1 text-[13px] font-semibold text-[#154B35]">
                Explore Service <ArrowRight className="w-4 h-4" />
              </span>
            </button>

            <button
              type="button"
              onClick={() => onOpenService('ai-agents-intelligent-assistants')}
              className="text-left bg-white border border-[#D4E2D9] hover:border-[#154B35] rounded-2xl p-6 flex flex-col justify-between gap-5 cursor-pointer transition-colors"
            >
              <div className="space-y-3">
                <Bot className="w-5 h-5 text-[#154B35]" />
                <h3 className="text-[19px] font-bold text-[#202723]">
                  Custom AI Agents &amp; Assistants
                </h3>
                <p className="text-[14px] text-[#4A544E] leading-relaxed">
                  Knowledge-base assistants, multi-agent systems, persistent memory, MCP tool
                  integration, Jarvis-style interfaces, self-hosted assistants, OpenClaw, Hermes,
                  Gemini, ChatGPT, Claude Code, and Grok integrations plus troubleshooting.
                </p>
              </div>
              <span className="inline-flex items-center gap-1 text-[13px] font-semibold text-[#154B35]">
                Explore Service <ArrowRight className="w-4 h-4" />
              </span>
            </button>

            <button
              type="button"
              onClick={() => onOpenService('n8n-workflow-automation')}
              className="text-left bg-white border border-[#D4E2D9] hover:border-[#154B35] rounded-2xl p-6 flex flex-col justify-between gap-5 cursor-pointer transition-colors"
            >
              <div className="space-y-3">
                <Workflow className="w-5 h-5 text-[#154B35]" />
                <h3 className="text-[19px] font-bold text-[#202723]">
                  n8n, CRM &amp; Email Automation
                </h3>
                <p className="text-[14px] text-[#4A544E] leading-relaxed">
                  End-to-end n8n pipelines, lead routing, follow-up sequences, reporting digests,
                  and repair of existing workflows that stopped working reliably.
                </p>
              </div>
              <span className="inline-flex items-center gap-1 text-[13px] font-semibold text-[#154B35]">
                Explore Service <ArrowRight className="w-4 h-4" />
              </span>
            </button>

            <button
              type="button"
              onClick={() => onOpenService('social-media-automation')}
              className="text-left bg-white border border-[#D4E2D9] hover:border-[#154B35] rounded-2xl p-6 flex flex-col justify-between gap-5 cursor-pointer transition-colors"
            >
              <div className="space-y-3">
                <Share2 className="w-5 h-5 text-[#154B35]" />
                <h3 className="text-[19px] font-bold text-[#202723]">
                  Social Media Automation
                </h3>
                <p className="text-[14px] text-[#4A544E] leading-relaxed">
                  Scheduling, caption drafting, repurposing, video publishing, approval queues, and
                  reporting across TikTok, Instagram, Facebook, YouTube, LinkedIn, and X.
                </p>
              </div>
              <span className="inline-flex items-center gap-1 text-[13px] font-semibold text-[#154B35]">
                Explore Service <ArrowRight className="w-4 h-4" />
              </span>
            </button>
          </div>
        </div>
      </section>

      {/* 6. CONNECTED BUSINESS SYSTEMS */}
      <section className="max-w-[1280px] mx-auto px-5 sm:px-8 py-20 space-y-10">
        <div className="max-w-3xl space-y-3">
          <div className="text-[12px] font-semibold uppercase tracking-[0.06em] text-[#154B35]">
            Connected Business Systems
          </div>
          <h2 className="text-[30px] sm:text-[36px] font-bold tracking-[-0.02em] text-[#202723]">
            Bring every customer entry point into one organized workflow.
          </h2>
          <p className="text-[15.5px] text-[#4A544E] leading-relaxed">
            The examples below illustrate client business systems we connect. They are not personal
            contact methods for JOHN JASPER (project enquiries use email only).
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-11 gap-4 items-stretch">
          <div className="lg:col-span-4 bg-white border border-[#E2E5E1] rounded-2xl p-6 space-y-4">
            <h3 className="text-[13px] font-bold uppercase tracking-[0.06em] text-[#154B35]">
              Incoming Customer Channels
            </h3>
            <ul className="space-y-2.5 text-[14.5px] text-[#202723] font-medium">
              {[
                'Website enquiries',
                'WhatsApp messages',
                'Email enquiries',
                'Social media messages',
                'Telephone calls',
              ].map((channel) => (
                <li key={channel} className="px-3.5 py-2.5 rounded-lg bg-[#FAFAF7] border border-[#E2E5E1]">
                  {channel}
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-3 flex items-center justify-center py-2">
            <div className="w-full bg-[#154B35] text-[#FAFAF7] rounded-2xl p-6 text-center space-y-2">
              <Workflow className="w-6 h-6 mx-auto text-[#EDF3EF]" />
              <div className="text-[15px] font-bold">Routing &amp; Logic</div>
              <p className="text-[12.5px] text-[#EDF3EF]/85 leading-relaxed">
                Filters requests, pulls conversation memory, applies business rules, and tracks status.
              </p>
            </div>
          </div>

          <div className="lg:col-span-4 bg-white border border-[#E2E5E1] rounded-2xl p-6 space-y-4">
            <h3 className="text-[13px] font-bold uppercase tracking-[0.06em] text-[#154B35]">
              Connected Business Actions
            </h3>
            <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-2 text-[14px] text-[#202723]">
              {[
                'AI receptionists & AI agents',
                'CRM systems & databases',
                'Appointment booking calendars',
                'Automated customer follow up',
                'Business team notifications',
                'Human handover on exceptions',
              ].map((action) => (
                <li key={action} className="flex items-center gap-2 px-3 py-2 rounded-lg bg-[#EDF3EF] text-[#103C2B] font-medium">
                  <Check className="w-4 h-4 shrink-0 text-[#154B35]" />
                  <span>{action}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* 7. BRAND OVERVIEW */}
      <section className="bg-[#202723] text-[#FAFAF7]">
        <div className="max-w-[1280px] mx-auto px-5 sm:px-8 py-20">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            <div className="lg:col-span-5 space-y-4">
              <div className="text-[12px] font-semibold uppercase tracking-[0.06em] text-[#A7CEB8]">
                About {BRAND_NAME}
              </div>
              <h2 className="text-[30px] sm:text-[36px] font-bold tracking-[-0.02em] leading-[1.15]">
                Discover What JOHN JASPER Can Build for Your Business
              </h2>
              <div className="pt-2">
                <button
                  type="button"
                  onClick={() => onNavigate('contact')}
                  className="inline-flex items-center gap-2 px-5 py-2.5 bg-[#154B35] hover:bg-[#1C6045] text-[#FAFAF7] text-[13.5px] font-semibold rounded-md transition-colors cursor-pointer"
                >
                  Discuss Your Project
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>

            <div className="lg:col-span-7 bg-[#151A17] border border-white/10 rounded-2xl p-6 sm:p-8 space-y-3 text-[15px] leading-relaxed text-white/85">
              <p>Running a business should not mean spending every day answering repetitive questions, chasing enquiries and managing disconnected systems.</p>
              <p>At JOHN JASPER, we build intelligent solutions designed to make your business work better.</p>
              <p>From WhatsApp automation and AI receptionists to intelligent agents, automated customer follow up and connected business workflows, we bring your essential business tools together.</p>
              <p>We also build professional websites, Shopify stores and automated social media systems designed around your business goals.</p>
              <p>Whether you manage a clinic, real estate agency, ecommerce brand or growing company, we can develop a solution around your needs.</p>
              <p className="pt-2 font-semibold text-white">
                {BRAND_NAME}. Less repetitive work. Better communication. More time to focus on your business.
              </p>
              <div className="pt-3 border-t border-white/10 text-[12px] text-white/55">
                {BRAND_NAME} · {SITE_URL}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 8. TECHNICAL PORTFOLIO EVIDENCE + SEE INTELLIGENT SYSTEMS IN ACTION */}
      <section className="max-w-[1280px] mx-auto px-5 sm:px-8 py-20 space-y-16">
        {/* Part A: 4 genuine n8n workflow screenshot projects (from 5 uploaded PNGs) */}
        <div className="space-y-8">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div className="max-w-3xl space-y-2.5">
              <div className="text-[12px] font-semibold uppercase tracking-[0.06em] text-[#154B35]">
                Technical Portfolio Evidence
              </div>
              <h2 className="text-[30px] sm:text-[36px] font-bold tracking-[-0.02em] text-[#202723]">
                Explore the systems behind our solutions
              </h2>
              <p className="text-[15.5px] text-[#4A544E] leading-relaxed">
                Explore technical workflows, connected business systems and digital solutions
                designed to solve practical business challenges. Every screenshot below opens in a
                zoomable full-screen viewer with private endpoints redacted.
              </p>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('portfolio')}
              className="inline-flex items-center gap-1.5 text-[14px] font-semibold text-[#154B35] hover:underline cursor-pointer"
            >
              View all {PORTFOLIO_CONCEPTS.length} projects
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {TECHNICAL_SCREENSHOT_PROJECTS.map((project) => (
              <ConceptCard
                key={project.slug}
                concept={project}
                onOpen={onOpenProject}
              />
            ))}
          </div>
        </div>

        {/* Part B: 2 real playable MP4 video demonstrations */}
        <div className="pt-12 border-t border-[#E2E5E1] space-y-8">
          <div className="max-w-3xl space-y-2.5">
            <div className="text-[12px] font-semibold uppercase tracking-[0.06em] text-[#154B35]">
              Interactive Video Demonstrations
            </div>
            <h2 className="text-[28px] sm:text-[34px] font-bold tracking-[-0.02em] text-[#202723]">
              See Intelligent Systems in Action
            </h2>
            <p className="text-[15px] text-[#4A544E] leading-relaxed">
              Two real MP4 technical reference recordings demonstrating voice interaction, tool
              calling, and multilingual conversational ordering. Both videos load metadata only
              until you press play and preserve their original landscape and portrait aspect ratios.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {PLAYABLE_VIDEO_PROJECTS.map((videoProject) => {
              const isPortrait = videoProject.videoAsset?.orientation === 'portrait';
              return (
                <div
                  key={videoProject.slug}
                  className={`${isPortrait ? 'lg:col-span-5' : 'lg:col-span-7'} bg-white border border-[#E2E5E1] rounded-2xl p-5 sm:p-6 space-y-4`}
                >
                  {videoProject.videoAsset && (
                    <NativeVideoPlayer
                      asset={videoProject.videoAsset}
                      title={videoProject.title}
                      compact={isPortrait}
                      ownershipNote={videoProject.ownershipNotice}
                    />
                  )}
                  <div className="space-y-2 pt-1">
                    <div className="text-[11.5px] font-semibold uppercase tracking-[0.05em] text-[#154B35]">
                      {videoProject.label}
                    </div>
                    <h3 className="text-[19px] font-bold text-[#202723] leading-snug">
                      {videoProject.title}
                    </h3>
                    <p className="text-[13.5px] text-[#4A544E] leading-relaxed">
                      {videoProject.subtitle}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => onOpenProject(videoProject.slug)}
                    className="inline-flex items-center gap-1.5 text-[13.5px] font-semibold text-[#154B35] hover:underline cursor-pointer"
                  >
                    View Project
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 9. WEBSITE AND SHOPIFY SERVICES */}
      <section className="bg-white border-y border-[#E2E5E1]">
        <div className="max-w-[1280px] mx-auto px-5 sm:px-8 py-20 grid grid-cols-1 lg:grid-cols-2 gap-8">
          <div className="bg-[#FAFAF7] border border-[#E2E5E1] rounded-2xl p-8 flex flex-col justify-between gap-6">
            <div className="space-y-4">
              <Globe className="w-6 h-6 text-[#154B35]" />
              <h2 className="text-[26px] font-bold text-[#202723]">
                Website Development &amp; Redesign
              </h2>
              <p className="text-[15px] text-[#4A544E] leading-relaxed">
                Fast, readable websites built to earn trust and send enquiries straight into your
                CRM, booking calendar, or inbox.
              </p>
              <div className="grid grid-cols-2 gap-2 text-[13.5px] text-[#202723]">
                {[
                  'WordPress & Elementor',
                  'Wix & custom websites',
                  'Website redesigns',
                  'Landing & booking pages',
                  'Chatbot integration',
                  'CRM & maintenance',
                ].map((item) => (
                  <div key={item} className="flex items-center gap-2">
                    <Check className="w-4 h-4 text-[#154B35] shrink-0" />
                    <span>{item}</span>
                  </div>
                ))}
              </div>
            </div>
            <button
              type="button"
              onClick={() => onOpenService('website-development')}
              className="self-start inline-flex items-center gap-2 px-5 py-2.5 bg-[#154B35] hover:bg-[#103C2B] text-[#FAFAF7] text-[13.5px] font-semibold rounded-md cursor-pointer transition-colors"
            >
              Explore Website Services
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>

          <div className="bg-[#FAFAF7] border border-[#E2E5E1] rounded-2xl p-8 flex flex-col justify-between gap-6">
            <div className="space-y-4">
              <ShoppingBag className="w-6 h-6 text-[#154B35]" />
              <h2 className="text-[26px] font-bold text-[#202723]">
                Shopify Stores &amp; Ecommerce Automation
              </h2>
              <p className="text-[15px] text-[#4A544E] leading-relaxed">
                Clear storefronts paired with smooth order management, inventory alerts, email
                marketing, and consented WhatsApp customer updates.
              </p>
              <div className="grid grid-cols-2 gap-2 text-[13.5px] text-[#202723]">
                {[
                  'Shopify development',
                  'Redesign & migration',
                  'Product page polish',
                  'Order & stock automation',
                  'Email & support flows',
                  'WhatsApp & video ads',
                ].map((item) => (
                  <div key={item} className="flex items-center gap-2">
                    <Check className="w-4 h-4 text-[#154B35] shrink-0" />
                    <span>{item}</span>
                  </div>
                ))}
              </div>
            </div>
            <button
              type="button"
              onClick={() => onOpenService('shopify-ecommerce-automation')}
              className="self-start inline-flex items-center gap-2 px-5 py-2.5 bg-[#154B35] hover:bg-[#103C2B] text-[#FAFAF7] text-[13.5px] font-semibold rounded-md cursor-pointer transition-colors"
            >
              Explore Shopify Services
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </section>

      {/* 10. AI VIDEO SERVICES */}
      <section className="max-w-[1280px] mx-auto px-5 sm:px-8 py-20">
        <div className="bg-[#EDF3EF] border border-[#D4E2D9] rounded-2xl p-8 sm:p-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-7 space-y-3">
            <div className="text-[12px] font-semibold uppercase tracking-[0.06em] text-[#154B35]">
              AI Video Services
            </div>
            <h2 className="text-[28px] sm:text-[32px] font-bold text-[#202723]">
              Short-form advertisements &amp; explainers planned for 16:9 and 9:16 feeds.
            </h2>
            <p className="text-[15px] text-[#4A544E] leading-relaxed">
              We plan and produce clear short-form advertisements, product showcases, explainers,
              and captions sized cleanly for websites, YouTube, TikTok, Instagram Reels, and
              Facebook. Only real, playable MP4 video files appear in our portfolio — view the two
              playable demonstrations above or inside the AI Video category.
            </p>
          </div>
          <div className="lg:col-span-5 flex flex-wrap gap-3 lg:justify-end">
            <button
              type="button"
              onClick={() => onOpenService('ai-video-production')}
              className="inline-flex items-center gap-2 px-5 py-3 bg-[#154B35] hover:bg-[#103C2B] text-[#FAFAF7] text-[14px] font-semibold rounded-md cursor-pointer transition-colors"
            >
              Explore AI Video Services
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </section>

      {/* 11. INDUSTRIES */}
      <section className="bg-white border-y border-[#E2E5E1]">
        <div className="max-w-[1280px] mx-auto px-5 sm:px-8 py-20 space-y-10">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div className="max-w-2xl space-y-2.5">
              <div className="text-[12px] font-semibold uppercase tracking-[0.06em] text-[#154B35]">
                Industries We Serve
              </div>
              <h2 className="text-[30px] sm:text-[36px] font-bold tracking-[-0.02em] text-[#202723]">
                Built for practical teams across service, clinic, property, and retail sectors.
              </h2>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('industries')}
              className="inline-flex items-center gap-1.5 text-[14px] font-semibold text-[#154B35] hover:underline cursor-pointer"
            >
              See all {INDUSTRIES.length} industries
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {INDUSTRIES.map((ind) => (
              <button
                key={ind.id}
                type="button"
                onClick={() => (ind.route ? onNavigate(ind.route) : onNavigate('industries'))}
                className={`text-left rounded-xl p-5 border transition-colors cursor-pointer space-y-2 ${
                  ind.featured
                    ? 'bg-[#EDF3EF] border-[#154B35]/50 hover:border-[#154B35]'
                    : 'bg-[#FAFAF7] border-[#E2E5E1] hover:border-[#154B35]'
                }`}
              >
                <div className="text-[15.5px] font-bold text-[#202723]">{ind.title}</div>
                <p className="text-[13px] text-[#4A544E] leading-relaxed line-clamp-3">
                  {ind.summary}
                </p>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* 12. ADDITIONAL PORTFOLIO PROJECTS */}
      <section className="max-w-[1280px] mx-auto px-5 sm:px-8 py-20 space-y-8">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div className="max-w-2xl space-y-2">
            <div className="text-[12px] font-semibold uppercase tracking-[0.06em] text-[#154B35]">
              Additional Portfolio Projects
            </div>
            <h2 className="text-[28px] sm:text-[34px] font-bold text-[#202723]">
              Websites, Shopify stores, real estate builds, and operational concepts.
            </h2>
          </div>
          <button
            type="button"
            onClick={() => onNavigate('portfolio')}
            className="inline-flex items-center gap-1.5 text-[14px] font-semibold text-[#154B35] hover:underline cursor-pointer"
          >
            Browse all {PORTFOLIO_CONCEPTS.length} projects
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {ADDITIONAL_HOME_CONCEPTS.map((project) => (
            <ConceptCard key={project.slug} concept={project} onOpen={onOpenProject} />
          ))}
        </div>
      </section>

      {/* 13. PROJECT DELIVERY PROCESS */}
      <section className="bg-[#EDF3EF] border-y border-[#D4E2D9]">
        <div className="max-w-[1280px] mx-auto px-5 sm:px-8 py-20 space-y-10">
          <div className="max-w-2xl space-y-2.5">
            <div className="text-[12px] font-semibold uppercase tracking-[0.06em] text-[#154B35]">
              Project Delivery Process
            </div>
            <h2 className="text-[30px] sm:text-[36px] font-bold text-[#202723]">
              Clear paid phases from discovery through documented handover.
            </h2>
            <p className="text-[15px] text-[#4A544E]">
              Every engagement follows a written scope agreed upfront. We do not offer free
              reviews, free mockups, or unpaid project work.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {DELIVERY_STEPS.map((item) => (
              <div
                key={item.step}
                className="bg-white border border-[#D4E2D9] rounded-xl p-5 space-y-2"
              >
                <div className="text-[12px] font-mono-tech font-semibold text-[#154B35]">
                  Step {item.step}
                </div>
                <h3 className="text-[15.5px] font-bold text-[#202723]">{item.title}</h3>
                <p className="text-[13px] text-[#4A544E] leading-relaxed">{item.detail}</p>
              </div>
            ))}
            <div className="bg-[#154B35] text-[#FAFAF7] rounded-xl p-5 flex flex-col justify-between gap-3">
              <ShieldCheck className="w-5 h-5 text-[#EDF3EF]" />
              <div className="text-[14px] font-semibold leading-snug">
                No fake testimonials, no invented awards, and no guaranteed outcome claims.
              </div>
              <button
                type="button"
                onClick={() => onNavigate('contact')}
                className="self-start text-[13px] font-semibold underline underline-offset-4 hover:text-[#EDF3EF] cursor-pointer"
              >
                Start a Project
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* 14. FREQUENTLY ASKED QUESTIONS */}
      <section className="max-w-[920px] mx-auto px-5 sm:px-8 py-20 space-y-8">
        <div className="space-y-2.5 text-center">
          <div className="text-[12px] font-semibold uppercase tracking-[0.06em] text-[#154B35]">
            Frequently Asked Questions
          </div>
          <h2 className="text-[30px] sm:text-[36px] font-bold text-[#202723]">
            Honest answers before you get in touch.
          </h2>
        </div>

        <div className="divide-y divide-[#E2E5E1] border-y border-[#E2E5E1] bg-white rounded-2xl overflow-hidden">
          {FAQS.map((faq, idx) => {
            const expanded = openFaq === idx;
            return (
              <div key={faq.q}>
                <button
                  type="button"
                  onClick={() => setOpenFaq(expanded ? null : idx)}
                  aria-expanded={expanded}
                  className="w-full px-6 py-4 flex items-center justify-between gap-4 text-left hover:bg-[#FAFAF7] cursor-pointer transition-colors"
                >
                  <span className="text-[15px] font-semibold text-[#202723]">{faq.q}</span>
                  <ChevronDown
                    className={`w-4 h-4 text-[#154B35] shrink-0 transition-transform ${
                      expanded ? 'rotate-180' : ''
                    }`}
                  />
                </button>
                {expanded && (
                  <div className="px-6 pb-5 text-[14.5px] text-[#4A544E] leading-relaxed">
                    {faq.a}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </section>

      {/* 15. TALK THROUGH YOUR NEXT MOVE */}
      <section className="max-w-[1280px] mx-auto px-5 sm:px-8 pb-10">
        <div className="bg-[#154B35] text-[#FAFAF7] rounded-2xl p-8 sm:p-12 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-8">
          <div className="space-y-3 max-w-2xl">
            <h2 className="text-[28px] sm:text-[34px] font-bold tracking-[-0.02em]">
              Talk through your next move
            </h2>
            <p className="text-[15.5px] text-[#EDF3EF]/85 leading-relaxed">
              Share which enquiry channel, workflow, website, or Shopify task takes the most effort
              today. We will reply by email with practical next steps and paid phase options.
            </p>
          </div>
          <div className="flex flex-wrap gap-3 shrink-0">
            <button
              type="button"
              onClick={() => onNavigate('contact')}
              className="inline-flex items-center gap-2 px-6 py-3 bg-[#FAFAF7] text-[#103C2B] hover:bg-[#EDF3EF] text-[14px] font-bold rounded-md cursor-pointer transition-colors"
            >
              Talk Through Your Next Move
              <ArrowRight className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={() => onNavigate('contact')}
              className="inline-flex items-center gap-2 px-6 py-3 border border-white/30 hover:bg-white/10 text-[#FAFAF7] text-[14px] font-semibold rounded-md cursor-pointer transition-colors"
            >
              Map My Enquiry System
            </button>
          </div>
        </div>
      </section>

      {/* 16. CONTACT SECTION */}
      <section className="max-w-[1280px] mx-auto px-5 sm:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="bg-white border border-[#E2E5E1] rounded-2xl p-7 space-y-3">
            <div className="flex items-center gap-2 text-[12px] font-semibold uppercase tracking-[0.06em] text-[#154B35]">
              <Mail className="w-4 h-4" />
              AI Automation, Workflows &amp; Systems
            </div>
            <a
              href={`mailto:${SERVICE_EMAIL}`}
              className="block text-[19px] font-bold text-[#202723] underline underline-offset-4 decoration-[#154B35]/40 hover:text-[#154B35] break-all"
            >
              {SERVICE_EMAIL}
            </a>
            <p className="text-[14px] text-[#4A544E]">
              WhatsApp automation, AI receptionists, custom agents, n8n workflows, social
              automation, AI video, and real estate systems.
            </p>
            <button
              type="button"
              onClick={() => handleCopy(SERVICE_EMAIL, 'service')}
              className="inline-flex items-center gap-1.5 text-[13px] font-semibold text-[#154B35] hover:underline cursor-pointer pt-1"
            >
              {copiedEmail === 'service' ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
              {copiedEmail === 'service' ? 'Copied' : 'Copy email'}
            </button>
          </div>

          <div className="bg-white border border-[#E2E5E1] rounded-2xl p-7 space-y-3">
            <div className="flex items-center gap-2 text-[12px] font-semibold uppercase tracking-[0.06em] text-[#154B35]">
              <Mail className="w-4 h-4" />
              Websites &amp; Shopify
            </div>
            <a
              href={`mailto:${WEB_EMAIL}`}
              className="block text-[19px] font-bold text-[#202723] underline underline-offset-4 decoration-[#154B35]/40 hover:text-[#154B35] break-all"
            >
              {WEB_EMAIL}
            </a>
            <p className="text-[14px] text-[#4A544E]">
              WordPress, Elementor, Wix, custom website builds, redesigns, Shopify stores,
              migrations, and ecommerce automation.
            </p>
            <button
              type="button"
              onClick={() => handleCopy(WEB_EMAIL, 'web')}
              className="inline-flex items-center gap-1.5 text-[13px] font-semibold text-[#154B35] hover:underline cursor-pointer pt-1"
            >
              {copiedEmail === 'web' ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
              {copiedEmail === 'web' ? 'Copied' : 'Copy email'}
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
