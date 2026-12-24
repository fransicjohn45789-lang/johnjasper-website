import { useState } from 'react';
import { ArrowRight, ChevronDown, Mail } from 'lucide-react';
import type { PageRoute } from '../types/site';
import {
  ASSETS,
  BRAND_SERVICE_LINE,
  SERVICE_EMAIL,
  WEB_EMAIL,
} from '../data/assets';
import { SERVICES_LIST } from '../data/servicesData';
import { INDUSTRIES } from '../data/industriesData';
import { FEATURED_HOME_CONCEPTS, PORTFOLIO_CONCEPTS } from '../data/portfolioData';
import { ImageWithFallback } from '../components/ImageWithFallback';
import { BusinessAutomationFlow } from '../components/BusinessAutomationFlow';
import { ConceptCard } from '../components/ConceptCard';

interface HomePageProps {
  onNavigate: (route: PageRoute) => void;
  onOpenService: (slug: string) => void;
  onOpenProject: (slug: string) => void;
}

const PROBLEMS = [
  {
    index: '01',
    title: 'Slow replies cost real enquiries',
    detail:
      'Prospective customers move on when messages sit unanswered between appointments, store hours, or team meetings.',
  },
  {
    index: '02',
    title: 'Manual copy-paste slows your team down',
    detail:
      'Re-typing web forms into spreadsheets, emails, calendars, and CRM records creates errors and wasted hours every week.',
  },
  {
    index: '03',
    title: 'Disconnected websites and follow-up',
    detail:
      'Even a good-looking website or Shopify store loses momentum when enquiries, reminders, and post-purchase messages are not connected.',
  },
  {
    index: '04',
    title: 'Inconsistent content and visibility',
    detail:
      'Teams struggle to turn real business updates, listings, or products into steady content across TikTok, Instagram, Facebook, and YouTube.',
  },
];

const DELIVERY_STEPS = [
  { num: '01', title: 'Discovery & Written Scope', detail: 'We review your current enquiry process, agree exact deliverables, and document clear boundaries before work starts.' },
  { num: '02', title: 'System Design & Build', detail: 'Websites, Shopify stores, AI assistants, and automation workflows are built around the tools your team actually uses.' },
  { num: '03', title: 'Testing & Safety Checks', detail: 'Every form, routing path, reminder, email link, and human handover boundary is tested thoroughly on sample scenarios.' },
  { num: '04', title: 'Handover & Documentation', detail: 'Delivered with plain-English operating notes, workflow diagrams, and agreed ongoing support terms.' },
];

const FAQS = [
  {
    q: 'Are the portfolio projects real client websites?',
    a: 'No. Every portfolio demonstration shown on this site is an independent concept build created using fictional business names and sample data. We never invent client testimonials, sales figures, or completed client claims.',
  },
  {
    q: 'How do I start a project enquiry?',
    a: 'Send a short overview of your business and what you want to improve by email. Use johnjasperservice@gmail.com for AI automation, receptionists, CRM, workflows, and real estate systems, or johnjasperweb@gmail.com for websites, Shopify stores, and author publicity.',
  },
  {
    q: 'Do you offer free consultations or guaranteed results?',
    a: 'No. We do not offer free work, free consultations, or guaranteed revenue, press, or ranking outcomes. Projects begin with an honest written scope covering realistic deliverables and responsibilities.',
  },
  {
    q: 'What happens with sensitive customer conversations?',
    a: 'Automation handles repetitive intake, scheduling, and verified information. Price negotiations, legal contracts, clinical or veterinary questions, refunds, and financial discussions always hand over directly to your human team.',
  },
  {
    q: 'Is Author Publicity one of your main services?',
    a: 'Our primary focus is AI automation, workflows, websites, Shopify stores, and video systems. Author publicity is offered separately as a secondary service for independent and published authors.',
  },
];

export function HomePage({ onNavigate, onOpenService, onOpenProject }: HomePageProps) {
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const coreServices = SERVICES_LIST.filter((s) => !s.secondary);
  const secondaryService = SERVICES_LIST.find((s) => s.secondary);

  return (
    <div className="animate-settle">
      {/* 1. PROFESSIONAL HERO */}
      <section className="bg-[#FAF9F6] border-b border-[#E5E3DC]">
        <div className="max-w-[1280px] mx-auto px-5 sm:px-8 py-14 lg:py-20">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
            <div className="lg:col-span-6 flex flex-col justify-center space-y-6">
              <div className="text-[13px] font-medium text-[#14532D]">
                {BRAND_SERVICE_LINE}
              </div>

              <h1 className="text-[clamp(2.2rem,3.8vw,3.5rem)] font-bold leading-[1.08] tracking-tight text-[#171A18]">
                Less manual work. Faster replies. More business opportunities.
              </h1>

              <p className="text-[16px] sm:text-[17px] leading-relaxed text-[#4A524C] max-w-[54ch]">
                We build AI agents, automated workflows, connected websites and ecommerce systems
                that help businesses save time and manage customer enquiries more effectively.
              </p>

              <div className="flex flex-wrap items-center gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => onNavigate('contact')}
                  className="inline-flex items-center gap-2 px-5 py-3 text-[14px] font-semibold bg-[#14532D] text-white hover:bg-[#0F3D25] rounded-md transition-colors cursor-pointer whitespace-nowrap"
                >
                  Discuss Your Project
                  <ArrowRight className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={() => onNavigate('portfolio')}
                  className="inline-flex items-center px-5 py-3 text-[14px] font-medium text-[#171A18] bg-white border border-[#D4DFD8] hover:border-[#14532D] rounded-md transition-colors cursor-pointer whitespace-nowrap"
                >
                  Explore Our Work
                </button>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="h-full min-h-[300px] aspect-[16/10] lg:aspect-auto rounded-xl overflow-hidden bg-[#171A18]">
                <ImageWithFallback
                  src={ASSETS.heroBusinessAutomation}
                  alt="Calm modern studio workspace displaying connected dark green business automation workflows and customer systems"
                  fallbackTitle="Connected Business Systems"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. COMMON BUSINESS PROBLEMS */}
      <section className="bg-white border-b border-[#E5E3DC]">
        <div className="max-w-[1280px] mx-auto px-5 sm:px-8 py-16 lg:py-20 space-y-10">
          <div className="max-w-2xl space-y-2.5">
            <div className="text-[13px] font-medium text-[#14532D]">Common Business Problems</div>
            <h2 className="text-[clamp(1.65rem,2.6vw,2.25rem)] font-bold tracking-tight text-[#171A18]">
              Where practical automation and clearer websites actually help
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {PROBLEMS.map((p) => (
              <div key={p.index} className="space-y-2.5 pt-5 border-t border-[#E5E3DC]">
                <div className="font-mono-tech text-[12px] text-[#14532D]">{p.index}</div>
                <h3 className="text-[17px] font-semibold text-[#171A18] leading-snug">{p.title}</h3>
                <p className="text-[14px] text-[#4A524C] leading-relaxed">{p.detail}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 3. CORE SERVICES */}
      <section className="bg-[#FAF9F6] border-b border-[#E5E3DC]">
        <div className="max-w-[1280px] mx-auto px-5 sm:px-8 py-16 lg:py-20 space-y-10">
          <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4">
            <div className="max-w-2xl space-y-2.5">
              <div className="text-[13px] font-medium text-[#14532D]">Core Services</div>
              <h2 className="text-[clamp(1.65rem,2.6vw,2.25rem)] font-bold tracking-tight text-[#171A18]">
                Connected websites, automation, ecommerce, and media systems
              </h2>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('services')}
              className="text-[14px] font-medium text-[#14532D] underline underline-offset-4 hover:text-[#171A18] cursor-pointer self-start md:self-auto whitespace-nowrap"
            >
              View all 11 service pages
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4">
            {coreServices.map((svc) => (
              <button
                key={svc.slug}
                type="button"
                onClick={() =>
                  svc.dedicatedRoute ? onNavigate(svc.dedicatedRoute) : onOpenService(svc.slug)
                }
                className="group text-left bg-white border border-[#E5E3DC] rounded-xl p-5 flex flex-col justify-between gap-4 hover:border-[#14532D] transition-colors cursor-pointer"
              >
                <div className="space-y-2">
                  <div className="font-mono-tech text-[11px] text-[#68706A]">{svc.index}</div>
                  <h3 className="text-[15px] font-semibold text-[#171A18] leading-snug group-hover:text-[#14532D]">
                    {svc.title}
                  </h3>
                </div>
                <span className="text-[12px] font-medium text-[#14532D] inline-flex items-center gap-1">
                  Explore
                  <ArrowRight className="w-3.5 h-3.5" />
                </span>
              </button>
            ))}
          </div>

          {secondaryService && (
            <div className="pt-4 border-t border-[#E5E3DC] flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
              <div className="text-[14px] text-[#4A524C]">
                <strong className="text-[#171A18]">Separate secondary service:</strong> Author
                Publicity — structured book launch pages, press kits, and honest media outreach
                planning.
              </div>
              <button
                type="button"
                onClick={() => onOpenService(secondaryService.slug)}
                className="text-[13px] font-medium text-[#14532D] underline underline-offset-4 hover:text-[#171A18] cursor-pointer self-start sm:self-auto whitespace-nowrap"
              >
                View Author Publicity
              </button>
            </div>
          )}
        </div>
      </section>

      {/* 4. CONNECTED BUSINESS AUTOMATION EXPLANATION */}
      <section className="bg-white border-b border-[#E5E3DC]">
        <div className="max-w-[1280px] mx-auto px-5 sm:px-8 py-16 lg:py-20 space-y-8">
          <div className="max-w-2xl space-y-2.5">
            <div className="text-[13px] font-medium text-[#14532D]">
              Connected Business Automation
            </div>
            <h2 className="text-[clamp(1.65rem,2.6vw,2.25rem)] font-bold tracking-tight text-[#171A18]">
              How enquiries, websites, stores, and human handover fit together
            </h2>
            <p className="text-[15px] text-[#4A524C] leading-relaxed">
              Switch business types below to trace how routine capture stays organized while
              sensitive conversations always transfer cleanly to real people.
            </p>
          </div>

          <BusinessAutomationFlow />
        </div>
      </section>

      {/* 5. INDUSTRIES (ALL 11 BALANCED) */}
      <section className="bg-[#FAF9F6] border-b border-[#E5E3DC]">
        <div className="max-w-[1280px] mx-auto px-5 sm:px-8 py-16 lg:py-20 space-y-10">
          <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4">
            <div className="max-w-2xl space-y-2.5">
              <div className="text-[13px] font-medium text-[#14532D]">Industries</div>
              <h2 className="text-[clamp(1.65rem,2.6vw,2.25rem)] font-bold tracking-tight text-[#171A18]">
                Practical systems shaped for 11 distinct business sectors
              </h2>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('industries')}
              className="text-[14px] font-medium text-[#14532D] underline underline-offset-4 cursor-pointer self-start md:self-auto"
            >
              View industry details
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {INDUSTRIES.map((industry) => (
              <div
                key={industry.id}
                className="bg-white border border-[#E5E3DC] rounded-xl p-5 flex flex-col justify-between gap-3"
              >
                <div className="space-y-1.5">
                  <h3 className="text-[16px] font-semibold text-[#171A18]">{industry.title}</h3>
                  <p className="text-[13px] text-[#4A524C] leading-relaxed">{industry.summary}</p>
                </div>
                {industry.route ? (
                  <button
                    type="button"
                    onClick={() => onNavigate(industry.route!)}
                    className="text-[13px] font-medium text-[#14532D] underline underline-offset-4 self-start cursor-pointer"
                  >
                    Open dedicated Real Estate page
                  </button>
                ) : (
                  <button
                    type="button"
                    onClick={() => onNavigate('portfolio')}
                    className="text-[13px] font-medium text-[#4A524C] hover:text-[#14532D] underline underline-offset-4 self-start cursor-pointer"
                  >
                    See related concept builds
                  </button>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 6. FEATURED PORTFOLIO (BALANCED SELECTION) */}
      <section className="bg-white border-b border-[#E5E3DC]">
        <div className="max-w-[1280px] mx-auto px-5 sm:px-8 py-16 lg:py-20 space-y-10">
          <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4">
            <div className="max-w-2xl space-y-2.5">
              <div className="text-[13px] font-medium text-[#14532D]">
                Featured Concept Portfolio · {PORTFOLIO_CONCEPTS.length} Published Builds
              </div>
              <h2 className="text-[clamp(1.65rem,2.6vw,2.25rem)] font-bold tracking-tight text-[#171A18]">
                Balanced demonstrations across automation, Shopify, websites, real estate, and AI
              </h2>
              <p className="text-[14px] text-[#4A524C]">
                Every item is an independent concept build using fictional business identities and
                sample data.
              </p>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('portfolio')}
              className="inline-flex items-center gap-1.5 text-[14px] font-semibold text-[#14532D] underline underline-offset-4 hover:text-[#171A18] cursor-pointer self-start md:self-auto whitespace-nowrap"
            >
              Browse all {PORTFOLIO_CONCEPTS.length} concepts
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {FEATURED_HOME_CONCEPTS.map((concept) => (
              <ConceptCard key={concept.slug} concept={concept} onOpen={onOpenProject} />
            ))}
          </div>
        </div>
      </section>

      {/* 7. PROJECT DELIVERY PROCESS */}
      <section className="bg-[#FAF9F6] border-b border-[#E5E3DC]">
        <div className="max-w-[1280px] mx-auto px-5 sm:px-8 py-16 lg:py-20 space-y-10">
          <div className="max-w-2xl space-y-2.5">
            <div className="text-[13px] font-medium text-[#14532D]">Project Delivery Process</div>
            <h2 className="text-[clamp(1.65rem,2.6vw,2.25rem)] font-bold tracking-tight text-[#171A18]">
              Clear written scope from start to handover
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {DELIVERY_STEPS.map((step) => (
              <div key={step.num} className="space-y-2.5 pt-5 border-t border-[#14532D]">
                <div className="font-mono-tech text-[12px] text-[#14532D]">{step.num}</div>
                <h3 className="text-[17px] font-semibold text-[#171A18]">{step.title}</h3>
                <p className="text-[14px] text-[#4A524C] leading-relaxed">{step.detail}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 8. TRUST AND ACCOUNTABILITY */}
      <section className="bg-[#171A18] text-[#FAF9F6]">
        <div className="max-w-[1280px] mx-auto px-5 sm:px-8 py-16 lg:py-20 space-y-10">
          <div className="max-w-2xl space-y-2.5">
            <div className="text-[13px] font-medium text-emerald-300">
              Trust &amp; Accountability
            </div>
            <h2 className="text-[clamp(1.65rem,2.6vw,2.25rem)] font-bold tracking-tight text-white">
              Straightforward standards without hype or fabricated claims
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="space-y-2 pt-5 border-t border-white/15">
              <h3 className="text-[17px] font-semibold text-white">Honest representation</h3>
              <p className="text-[14px] text-white/75 leading-relaxed">
                We do not publish invented testimonials, fake client logos, fabricated sales
                results, or misleading location claims. Concept builds are always labelled clearly.
              </p>
            </div>
            <div className="space-y-2 pt-5 border-t border-white/15">
              <h3 className="text-[17px] font-semibold text-white">Written scope &amp; testing</h3>
              <p className="text-[14px] text-white/75 leading-relaxed">
                Deliverables, testing steps, human handover boundaries, and agreed support terms
                are confirmed in writing before project build begins.
              </p>
            </div>
            <div className="space-y-2 pt-5 border-t border-white/15">
              <h3 className="text-[17px] font-semibold text-white">No guaranteed outcomes</h3>
              <p className="text-[14px] text-white/75 leading-relaxed">
                No automated tool guarantees revenue, rankings, or press placements. We build
                reliable systems that improve consistency, clarity, and response speed.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 9. FREQUENTLY ASKED QUESTIONS */}
      <section className="bg-white border-b border-[#E5E3DC]">
        <div className="max-w-[1280px] mx-auto px-5 sm:px-8 py-16 lg:py-20 grid grid-cols-1 lg:grid-cols-12 gap-10">
          <div className="lg:col-span-4 space-y-2.5">
            <div className="text-[13px] font-medium text-[#14532D]">FAQ</div>
            <h2 className="text-[clamp(1.65rem,2.4vw,2.1rem)] font-bold tracking-tight text-[#171A18]">
              Frequently asked questions
            </h2>
          </div>

          <div className="lg:col-span-8 divide-y divide-[#E5E3DC] border-y border-[#E5E3DC]">
            {FAQS.map((faq, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div key={faq.q}>
                  <button
                    type="button"
                    onClick={() => setOpenFaq(isOpen ? null : idx)}
                    className="w-full py-5 flex items-center justify-between gap-4 text-left cursor-pointer"
                    aria-expanded={isOpen}
                  >
                    <span className="text-[16px] font-semibold text-[#171A18]">{faq.q}</span>
                    <ChevronDown
                      className={`w-4 h-4 shrink-0 text-[#4A524C] transition-transform ${
                        isOpen ? 'rotate-180' : ''
                      }`}
                    />
                  </button>
                  {isOpen && (
                    <p className="pb-5 text-[14px] text-[#4A524C] leading-relaxed max-w-2xl">
                      {faq.a}
                    </p>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 10. EMAIL ENQUIRY SECTION */}
      <section className="bg-[#FAF9F6]">
        <div className="max-w-[1280px] mx-auto px-5 sm:px-8 py-16 lg:py-20">
          <div className="bg-white border border-[#E5E3DC] rounded-xl p-8 sm:p-12 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-7 space-y-4">
              <div className="text-[13px] font-medium text-[#14532D]">Email Enquiries</div>
              <h2 className="text-[clamp(1.6rem,2.5vw,2.2rem)] font-bold tracking-tight text-[#171A18]">
                Tell us what manual work or website problem you want to fix
              </h2>
              <p className="text-[15px] text-[#4A524C] leading-relaxed max-w-xl">
                Send your enquiry directly to the relevant inbox below, or prepare a structured
                project brief on our contact page.
              </p>
              <div className="flex flex-col sm:flex-row sm:flex-wrap gap-4 pt-2 text-[14px]">
                <a
                  href={`mailto:${SERVICE_EMAIL}?subject=Automation%20%26%20Systems%20Enquiry`}
                  className="inline-flex items-center gap-2 font-semibold text-[#14532D] underline underline-offset-4 hover:text-[#171A18]"
                >
                  <Mail className="w-4 h-4 shrink-0" />
                  {SERVICE_EMAIL}
                </a>
                <a
                  href={`mailto:${WEB_EMAIL}?subject=Website%20%26%20Shopify%20Enquiry`}
                  className="inline-flex items-center gap-2 font-semibold text-[#14532D] underline underline-offset-4 hover:text-[#171A18]"
                >
                  <Mail className="w-4 h-4 shrink-0" />
                  {WEB_EMAIL}
                </a>
              </div>
            </div>

            <div className="lg:col-span-5 flex lg:justify-end">
              <button
                type="button"
                onClick={() => onNavigate('contact')}
                className="inline-flex items-center gap-2 px-6 py-3.5 text-[14px] font-semibold bg-[#14532D] text-white hover:bg-[#0F3D25] rounded-md transition-colors cursor-pointer whitespace-nowrap"
              >
                Discuss Your Project
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
