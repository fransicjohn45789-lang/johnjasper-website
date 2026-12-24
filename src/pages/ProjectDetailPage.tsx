import { useState } from 'react';
import { ArrowLeft, ArrowRight, ShieldAlert } from 'lucide-react';
import type { PageRoute, PortfolioConcept } from '../types/site';
import { PORTFOLIO_CONCEPTS } from '../data/portfolioData';
import { CONTACT_EMAIL } from '../data/assets';
import {
  AiReceptionistDemo,
  CommercialPlatformDemo,
  CrmDashboardDemo,
  LuxuryResidentialDemo,
  PropertyMatcherDemo,
  WhatsappHubDemo,
} from '../components/concepts/ConceptPreviewA';
import {
  DeveloperLaunchDemo,
  InvestorQualificationDemo,
  PromoVideoDemo,
  RentalManagementDemo,
  SocialPublishingDemo,
  ViewingSchedulerDemo,
} from '../components/concepts/ConceptPreviewB';
import {
  HospitalityConciergeDemo,
  RetailCatalogDemo,
  TradesDispatchDemo,
} from '../components/concepts/CrossIndustryPreview';

interface ProjectDetailPageProps {
  concept: PortfolioConcept;
  onNavigate: (route: PageRoute) => void;
  onOpenProject: (slug: string) => void;
}

export function ProjectDetailPage({
  concept,
  onNavigate,
  onOpenProject,
}: ProjectDetailPageProps) {
  const [activeArtifactId, setActiveArtifactId] = useState(
    concept.artifacts[0]?.id || 'workflow'
  );

  const currentIndex = PORTFOLIO_CONCEPTS.findIndex((c) => c.slug === concept.slug);
  const prevConcept =
    currentIndex > 0
      ? PORTFOLIO_CONCEPTS[currentIndex - 1]
      : PORTFOLIO_CONCEPTS[PORTFOLIO_CONCEPTS.length - 1];
  const nextConcept =
    currentIndex < PORTFOLIO_CONCEPTS.length - 1
      ? PORTFOLIO_CONCEPTS[currentIndex + 1]
      : PORTFOLIO_CONCEPTS[0];

  const activeArtifact =
    concept.artifacts.find((a) => a.id === activeArtifactId) || concept.artifacts[0];

  const renderInteractiveDemo = () => {
    switch (concept.demoType) {
      case 'luxury-residential':
        return <LuxuryResidentialDemo />;
      case 'commercial-platform':
        return <CommercialPlatformDemo />;
      case 'ai-receptionist':
        return <AiReceptionistDemo />;
      case 'whatsapp-hub':
        return <WhatsappHubDemo />;
      case 'crm-dashboard':
        return <CrmDashboardDemo />;
      case 'property-matcher':
        return <PropertyMatcherDemo />;
      case 'viewing-scheduler':
        return <ViewingSchedulerDemo />;
      case 'rental-management':
        return <RentalManagementDemo />;
      case 'social-publishing':
        return <SocialPublishingDemo />;
      case 'promo-video':
        return <PromoVideoDemo />;
      case 'developer-launch':
        return <DeveloperLaunchDemo />;
      case 'investor-qualification':
        return <InvestorQualificationDemo />;
      case 'hospitality-concierge':
        return <HospitalityConciergeDemo />;
      case 'trades-dispatch':
        return <TradesDispatchDemo />;
      case 'retail-catalog':
        return <RetailCatalogDemo />;
    }
  };

  return (
    <div className="animate-settle">
      {/* Header Band */}
      <section className="bg-white border-b border-[#E2E8F0]">
        <div className="max-w-[1280px] mx-auto px-5 sm:px-8 py-12 lg:py-16 space-y-6">
          <button
            type="button"
            onClick={() =>
              onNavigate(concept.industry === 'Real Estate' ? 'real-estate' : 'portfolio')
            }
            className="inline-flex items-center gap-1.5 text-[13px] font-medium text-[#475569] hover:text-[#0F172A] cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4" />
            {concept.industry === 'Real Estate'
              ? 'Back to Real Estate Solutions'
              : 'Back to Portfolio'}
          </button>

          <div className="max-w-3xl space-y-4">
            <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-[13px] text-[#475569]">
              <span className="font-mono-tech">{concept.orderNumber}</span>
              <span aria-hidden="true">·</span>
              <span>{concept.industry}</span>
              <span aria-hidden="true">·</span>
              <span className="font-medium text-[#1E3A8A]">{concept.label}</span>
              <span aria-hidden="true">·</span>
              <span>{concept.fictionalBrand}</span>
            </div>

            <h1 className="text-[clamp(2rem,3.4vw,3rem)] font-bold tracking-tight text-[#0F172A] leading-[1.1]">
              {concept.title}
            </h1>

            <p className="text-[16px] sm:text-[17px] text-[#475569] leading-relaxed">
              {concept.overview}
            </p>
          </div>
        </div>
      </section>

      {/* Interactive Demonstration Stage */}
      <section className="bg-[#F8FAFC] border-b border-[#E2E8F0]">
        <div className="max-w-[1280px] mx-auto px-5 sm:px-8 py-12 lg:py-16 space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <h2 className="text-[18px] font-semibold text-[#0F172A]">
              Interactive Concept Preview
            </h2>
            <span className="text-[12px] text-[#64748B]">
              Fictional data · Runs locally in your browser
            </span>
          </div>

          {renderInteractiveDemo()}
        </div>
      </section>

      {/* Problem, Solution, Deliverables & Handover */}
      <section className="bg-white border-b border-[#E2E8F0]">
        <div className="max-w-[1280px] mx-auto px-5 sm:px-8 py-14 lg:py-16 grid grid-cols-1 lg:grid-cols-12 gap-10">
          <div className="lg:col-span-7 space-y-8">
            <div className="space-y-2">
              <h2 className="text-[20px] font-semibold text-[#0F172A]">Operational Challenge</h2>
              <p className="text-[15px] text-[#475569] leading-relaxed">
                {concept.operationalProblem}
              </p>
            </div>
            <div className="space-y-2">
              <h2 className="text-[20px] font-semibold text-[#0F172A]">System Design</h2>
              <p className="text-[15px] text-[#475569] leading-relaxed">
                {concept.systemSolution}
              </p>
            </div>
            <div className="p-5 bg-[#FEFCE8] border border-[#CA8A04]/40 rounded-lg space-y-2">
              <div className="flex items-center gap-2 text-[13px] font-semibold text-[#854D0E]">
                <ShieldAlert className="w-4 h-4 shrink-0" />
                <span>Human Handover Boundary</span>
              </div>
              <p className="text-[14px] text-[#334155] leading-relaxed">
                {concept.humanHandoverNote}
              </p>
            </div>
          </div>

          <div className="lg:col-span-5 space-y-6">
            <div className="p-6 bg-[#F8FAFC] border border-[#E2E8F0] rounded-xl space-y-4">
              <h3 className="text-[15px] font-semibold text-[#0F172A]">Included Deliverables</h3>
              <ul className="space-y-2.5 text-[14px] text-[#334155]">
                {concept.deliverables.map((item) => (
                  <li key={item} className="pb-2.5 border-b border-[#E2E8F0] last:border-b-0 last:pb-0">
                    {item}
                  </li>
                ))}
              </ul>
            </div>

            <div className="text-[13px] text-[#64748B] leading-relaxed">
              <strong className="text-[#0F172A]">Honesty notice:</strong> This is an independent
              concept build created by JOHN JASPER using fictional property and company details. It
              does not represent a commissioned client deployment or verified financial outcome.
            </div>
          </div>
        </div>
      </section>

      {/* Original Supporting Artifacts */}
      {concept.artifacts.length > 0 && (
        <section className="bg-[#F8FAFC] border-b border-[#E2E8F0]">
          <div className="max-w-[1280px] mx-auto px-5 sm:px-8 py-14 lg:py-16 space-y-6">
            <div className="space-y-2">
              <h2 className="text-[22px] font-semibold text-[#0F172A]">
                Supporting Artifacts &amp; Technical Notes
              </h2>
              <p className="text-[14px] text-[#475569]">
                Inspect the workflow blueprint, sample data structure, templates, and deployment
                notes behind this concept.
              </p>
            </div>

            <div className="flex flex-wrap gap-2">
              {concept.artifacts.map((art) => (
                <button
                  key={art.id}
                  type="button"
                  onClick={() => setActiveArtifactId(art.id)}
                  className={`px-3.5 py-2 text-[13px] font-medium rounded-md cursor-pointer transition-colors ${
                    activeArtifact.id === art.id
                      ? 'bg-[#0F172A] text-white'
                      : 'bg-white border border-[#E2E8F0] text-[#475569] hover:text-[#0F172A]'
                  }`}
                >
                  {art.label}
                </button>
              ))}
            </div>

            <div className="bg-white border border-[#E2E8F0] rounded-xl p-6 space-y-5">
              <p className="text-[14px] text-[#475569]">{activeArtifact.summary}</p>
              <div className="space-y-4">
                {activeArtifact.items.map((item) => (
                  <div
                    key={item.heading}
                    className="pt-4 border-t border-[#E2E8F0] first:pt-0 first:border-t-0 space-y-2"
                  >
                    <h3 className="text-[15px] font-semibold text-[#0F172A]">{item.heading}</h3>
                    <p className="text-[14px] text-[#475569] leading-relaxed">{item.detail}</p>
                    {item.code && (
                      <pre className="mt-2 p-4 rounded-lg bg-[#0B1117] text-slate-100 font-mono-tech text-[12px] overflow-x-auto thin-scroll">
                        {item.code}
                      </pre>
                    )}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>
      )}

      {/* Next / Prev + CTA */}
      <section className="bg-white">
        <div className="max-w-[1280px] mx-auto px-5 sm:px-8 py-14 space-y-10">
          <div className="bg-[#0B1117] text-white rounded-xl p-8 flex flex-col md:flex-row md:items-center md:justify-between gap-6">
            <div className="space-y-2 max-w-xl">
              <h2 className="text-[22px] font-bold">
                Want a tailored version of {concept.title.toLowerCase()}?
              </h2>
              <p className="text-[14px] text-slate-300">
                Email{' '}
                <a
                  href={`mailto:${CONTACT_EMAIL}`}
                  className="underline underline-offset-4 text-white"
                >
                  {CONTACT_EMAIL}
                </a>{' '}
                or send a quick brief to discuss scope and integrations.
              </p>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('contact')}
              className="inline-flex items-center gap-2 px-5 py-3 bg-white text-[#0B1117] text-[14px] font-semibold rounded-md hover:bg-blue-100 transition-colors cursor-pointer self-start md:self-auto whitespace-nowrap"
            >
              Discuss This Concept
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>

          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 pt-6 border-t border-[#E2E8F0]">
            <button
              type="button"
              onClick={() => onOpenProject(prevConcept.slug)}
              className="text-left group cursor-pointer"
            >
              <span className="text-[12px] text-[#64748B] block">Previous concept</span>
              <span className="text-[15px] font-semibold text-[#0F172A] group-hover:text-[#1E3A8A] inline-flex items-center gap-1.5 mt-0.5">
                <ArrowLeft className="w-4 h-4" />
                {prevConcept.title}
              </span>
            </button>

            <button
              type="button"
              onClick={() => onOpenProject(nextConcept.slug)}
              className="text-left sm:text-right group cursor-pointer"
            >
              <span className="text-[12px] text-[#64748B] block">Next concept</span>
              <span className="text-[15px] font-semibold text-[#0F172A] group-hover:text-[#1E3A8A] inline-flex items-center gap-1.5 mt-0.5">
                {nextConcept.title}
                <ArrowRight className="w-4 h-4" />
              </span>
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
