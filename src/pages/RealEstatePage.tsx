import { useState } from 'react';
import { ArrowRight, Mail } from 'lucide-react';
import type { PageRoute, RealEstateSubCategory } from '../types/site';
import { ASSETS, CONTACT_EMAIL } from '../data/assets';
import {
  REAL_ESTATE_HANDOVER_RULES,
  REAL_ESTATE_SERVICE_PILLARS,
} from '../data/realEstateServices';
import { REAL_ESTATE_CONCEPTS } from '../data/portfolioData';
import { ImageWithFallback } from '../components/ImageWithFallback';
import { ConnectedSystemSim } from '../components/ConnectedSystemSim';
import { ConceptCard } from '../components/ConceptCard';

interface RealEstatePageProps {
  onNavigate: (route: PageRoute) => void;
  onOpenProject: (slug: string) => void;
}

const SUB_FILTERS: RealEstateSubCategory[] = [
  'All',
  'Websites & Launches',
  'Enquiry & Messaging',
  'CRM & Management',
  'Matching & Booking',
  'Media & Social',
];

export function RealEstatePage({ onNavigate, onOpenProject }: RealEstatePageProps) {
  const [subFilter, setSubFilter] = useState<RealEstateSubCategory>('All');

  const filteredConcepts =
    subFilter === 'All'
      ? REAL_ESTATE_CONCEPTS
      : REAL_ESTATE_CONCEPTS.filter((c) => c.realEstateGroup === subFilter);

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="animate-settle">
      {/* HERO SPLIT */}
      <section className="bg-white border-b border-[#E2E8F0]">
        <div className="max-w-[1280px] mx-auto px-5 sm:px-8 py-14 lg:py-20">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
            <div className="lg:col-span-6 flex flex-col justify-center space-y-6">
              <div className="text-[13px] font-medium text-[#1E3A8A]">
                Real Estate AI, Automation &amp; Website Solutions
              </div>

              <h1 className="text-[clamp(2.1rem,3.6vw,3.4rem)] font-bold leading-[1.08] tracking-tight text-[#0F172A]">
                Spend less time chasing leads and more time closing property deals.
              </h1>

              <p className="text-[16px] sm:text-[17px] leading-relaxed text-[#475569] max-w-[58ch]">
                We help real estate businesses manage property enquiries, automate customer follow
                up, showcase properties and connect their sales operations through practical AI and
                automation.
              </p>

              <div className="flex flex-wrap items-center gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => onNavigate('contact')}
                  className="inline-flex items-center gap-2 px-5 py-3 text-[14px] font-semibold text-white bg-[#0F172A] hover:bg-[#1E3A8A] rounded-md transition-colors cursor-pointer whitespace-nowrap"
                >
                  Discuss Your Real Estate Project
                  <ArrowRight className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={() => scrollToSection('real-estate-system')}
                  className="inline-flex items-center px-5 py-3 text-[14px] font-medium text-[#0F172A] border border-[#CBD5E1] hover:border-[#0F172A] rounded-md transition-colors cursor-pointer whitespace-nowrap"
                >
                  Try Connected System
                </button>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="h-full min-h-[300px] aspect-[16/10] lg:aspect-auto rounded-xl overflow-hidden bg-[#0B1117]">
                <ImageWithFallback
                  src={ASSETS.heroRealEstate}
                  alt="Contemporary glass and limestone residence illuminated at dusk"
                  fallbackTitle="Real Estate Solutions"
                />
              </div>
            </div>
          </div>

          {/* Grounded scope strip below split */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 mt-12 pt-8 border-t border-[#E2E8F0]">
            <div>
              <div className="font-mono-tech text-[22px] font-semibold text-[#0F172A] tabular-nums">
                21
              </div>
              <div className="text-[13px] text-[#475569] mt-0.5">
                Practical real estate services
              </div>
            </div>
            <div>
              <div className="font-mono-tech text-[22px] font-semibold text-[#0F172A] tabular-nums">
                12
              </div>
              <div className="text-[13px] text-[#475569] mt-0.5">
                Interactive concept builds
              </div>
            </div>
            <div>
              <div className="font-mono-tech text-[22px] font-semibold text-[#0F172A] tabular-nums">
                8
              </div>
              <div className="text-[13px] text-[#475569] mt-0.5">
                Connected enquiry-to-CRM stages
              </div>
            </div>
            <div>
              <div className="text-[18px] font-semibold text-[#0F172A] leading-tight pt-0.5">
                Human handover
              </div>
              <div className="text-[13px] text-[#475569] mt-0.5">
                Offers, contracts &amp; financial talks
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CONNECTED REAL ESTATE SYSTEM (INTERACTIVE) */}
      <section id="real-estate-system" className="bg-[#F8FAFC] border-b border-[#E2E8F0]">
        <div className="max-w-[1280px] mx-auto px-5 sm:px-8 py-16 lg:py-20 space-y-8">
          <div className="max-w-2xl space-y-3">
            <div className="text-[13px] font-medium text-[#1E3A8A]">
              Connected Real Estate System
            </div>
            <h2 className="text-[clamp(1.65rem,2.6vw,2.25rem)] font-bold tracking-tight text-[#0F172A]">
              See how social discovery, enquiry capture, CRM, and human handover fit together
            </h2>
            <p className="text-[15px] text-[#475569] leading-relaxed">
              Step through the interactive workflow below or switch buyer scenarios to watch how
              automated follow-up supports your team while reserving sensitive negotiations for real
              people.
            </p>
          </div>

          <ConnectedSystemSim />
        </div>
      </section>

      {/* ALL 21 REAL ESTATE SERVICES */}
      <section id="real-estate-services" className="bg-white border-b border-[#E2E8F0]">
        <div className="max-w-[1280px] mx-auto px-5 sm:px-8 py-16 lg:py-20 space-y-12">
          <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6">
            <div className="max-w-2xl space-y-3">
              <div className="text-[13px] font-medium text-[#1E3A8A]">Real Estate Services</div>
              <h2 className="text-[clamp(1.65rem,2.6vw,2.25rem)] font-bold tracking-tight text-[#0F172A]">
                Practical websites, automation, and content workflows built around daily property work
              </h2>
            </div>
            <p className="text-[14px] text-[#64748B] max-w-sm">
              Every service is scoped honestly around your existing tools, authorized integrations,
              and team workflow.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-x-12 gap-y-12">
            {REAL_ESTATE_SERVICE_PILLARS.map((pillar) => (
              <div key={pillar.index} className="space-y-5">
                <div className="pb-4 border-b border-[#0F172A]">
                  <div className="font-mono-tech text-[12px] text-[#64748B] mb-1">
                    {pillar.index}
                  </div>
                  <h3 className="text-[20px] font-semibold text-[#0F172A]">{pillar.title}</h3>
                  <p className="text-[14px] text-[#475569] mt-1.5 leading-relaxed">
                    {pillar.description}
                  </p>
                </div>

                <ul className="divide-y divide-[#E2E8F0]">
                  {pillar.services.map((svc) => (
                    <li key={svc.name} className="py-3.5 space-y-1">
                      <div className="text-[15px] font-medium text-[#0F172A]">{svc.name}</div>
                      <div className="text-[13px] text-[#475569] leading-relaxed">
                        {svc.outcome}
                      </div>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          {/* Explicit Human Handover Boundaries */}
          <div className="pt-8 border-t border-[#E2E8F0]">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
              <div className="lg:col-span-4 space-y-2">
                <h3 className="text-[19px] font-semibold text-[#0F172A]">
                  Where automation stops
                </h3>
                <p className="text-[14px] text-[#475569] leading-relaxed">
                  Trust closes property transactions. Every system we design includes explicit
                  human handover boundaries for sensitive discussions.
                </p>
              </div>
              <div className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-2 gap-6">
                {REAL_ESTATE_HANDOVER_RULES.map((rule) => (
                  <div key={rule.topic} className="space-y-1.5 pb-4 border-b border-[#E2E8F0]">
                    <div className="text-[14px] font-semibold text-[#0F172A]">{rule.topic}</div>
                    <p className="text-[13px] text-[#475569] leading-relaxed">{rule.action}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ALL 12 REAL ESTATE PORTFOLIO CONCEPTS */}
      <section id="real-estate-portfolio" className="bg-[#F8FAFC] border-b border-[#E2E8F0]">
        <div className="max-w-[1280px] mx-auto px-5 sm:px-8 py-16 lg:py-20 space-y-10">
          <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6">
            <div className="max-w-2xl space-y-3">
              <div className="text-[13px] font-medium text-[#1E3A8A]">
                Real Estate Portfolio · 12 Concept Builds
              </div>
              <h2 className="text-[clamp(1.65rem,2.6vw,2.25rem)] font-bold tracking-tight text-[#0F172A]">
                Original interactive demonstrations built with fictional property data
              </h2>
              <p className="text-[14px] text-[#475569] leading-relaxed">
                Every concept below opens a detailed project page with a working interactive
                preview and supporting artifacts. All items are independent concept builds — not
                client case studies or verified revenue claims.
              </p>
            </div>
          </div>

          {/* Interactive Filter Controls */}
          <div className="flex flex-wrap items-center gap-2">
            {SUB_FILTERS.map((cat) => {
              const active = subFilter === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setSubFilter(cat)}
                  className={`px-3.5 py-2 text-[13px] font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    active
                      ? 'bg-[#0F172A] text-white'
                      : 'bg-white text-[#475569] border border-[#E2E8F0] hover:text-[#0F172A]'
                  }`}
                >
                  {cat}
                </button>
              );
            })}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredConcepts.map((concept) => (
              <ConceptCard
                key={concept.slug}
                concept={concept}
                onOpen={onOpenProject}
              />
            ))}
          </div>
        </div>
      </section>

      {/* EXACT CLOSING SECTION */}
      <section className="bg-[#0B1117] text-white">
        <div className="max-w-[1280px] mx-auto px-5 sm:px-8 py-20 lg:py-24">
          <div className="max-w-3xl space-y-6">
            <h2 className="text-[clamp(1.8rem,3.1vw,2.85rem)] font-bold leading-[1.12] tracking-tight text-white">
              How many property enquiries are you losing because your team cannot respond quickly
              enough?
            </h2>

            <p className="text-[16px] sm:text-[17px] leading-relaxed text-slate-300 max-w-2xl">
              Let us discuss how your website, property listings, customer conversations and follow
              up processes could work together.
            </p>

            <div className="flex flex-wrap items-center gap-5 pt-3">
              <button
                type="button"
                onClick={() => onNavigate('contact')}
                className="inline-flex items-center gap-2 px-6 py-3.5 text-[14px] font-semibold bg-white text-[#0B1117] hover:bg-blue-100 rounded-md transition-colors cursor-pointer whitespace-nowrap"
              >
                Discuss Your Real Estate Project
                <ArrowRight className="w-4 h-4" />
              </button>

              <a
                href={`mailto:${CONTACT_EMAIL}?subject=Real%20Estate%20Project%20Enquiry`}
                className="inline-flex items-center gap-2 text-[14px] font-medium text-slate-200 hover:text-white underline underline-offset-4 decoration-white/30 hover:decoration-white transition-colors"
              >
                <Mail className="w-4 h-4 shrink-0" />
                {CONTACT_EMAIL}
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
