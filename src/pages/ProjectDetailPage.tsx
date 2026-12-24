import { useState } from 'react';
import { ArrowLeft, ArrowRight, Mail, ShieldAlert } from 'lucide-react';
import type { PageRoute, PortfolioConcept } from '../types/site';
import { PORTFOLIO_CONCEPTS } from '../data/portfolioData';
import { SERVICE_EMAIL, WEB_EMAIL } from '../data/assets';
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
  AgentDeskDemo,
  AuthorCampaignDemo,
  ShopifyStorefrontDemo,
  SocialCalendarDemo,
  VideoStoryboardDemo,
  WebsiteShowcaseDemo,
  WorkflowMapperDemo,
} from '../components/concepts/CategoryInteractiveDemos';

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

  const contactEmail =
    concept.primaryCategory === 'Website Development' ||
    concept.primaryCategory === 'Shopify & Ecommerce' ||
    concept.primaryCategory === 'Author Publicity'
      ? WEB_EMAIL
      : SERVICE_EMAIL;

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
      case 'agent-desk':
        return <AgentDeskDemo concept={concept} />;
      case 'workflow-mapper':
        return <WorkflowMapperDemo concept={concept} />;
      case 'website-showcase':
        return <WebsiteShowcaseDemo concept={concept} />;
      case 'shopify-storefront':
        return <ShopifyStorefrontDemo concept={concept} />;
      case 'social-calendar':
        return <SocialCalendarDemo concept={concept} />;
      case 'video-storyboard':
        return <VideoStoryboardDemo concept={concept} />;
      case 'author-campaign':
        return <AuthorCampaignDemo concept={concept} />;
    }
  };

  return (
    <div className="animate-settle">
      <section className="bg-white border-b border-[#E5E3DC]">
        <div className="max-w-[1280px] mx-auto px-5 sm:px-8 py-12 lg:py-16 space-y-6">
          <button
            type="button"
            onClick={() =>
              onNavigate(concept.primaryCategory === 'Real Estate' ? 'real-estate' : 'portfolio')
            }
            className="inline-flex items-center gap-1.5 text-[13px] font-medium text-[#4A524C] hover:text-[#14532D] cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4" />
            {concept.primaryCategory === 'Real Estate'
              ? 'Back to Real Estate Solutions'
              : 'Back to Portfolio'}
          </button>

          <div className="max-w-3xl space-y-4">
            <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-[13px] text-[#4A524C]">
              <span className="font-mono-tech">{concept.orderNumber}</span>
              <span aria-hidden="true">·</span>
              <span>{concept.primaryCategory}</span>
              <span aria-hidden="true">·</span>
              <span>{concept.industry}</span>
              <span aria-hidden="true">·</span>
              <span className="font-medium text-[#14532D]">{concept.label}</span>
            </div>

            <h1 className="text-[clamp(2rem,3.4vw,3rem)] font-bold tracking-tight text-[#171A18] leading-[1.1]">
              {concept.title}
            </h1>

            <p className="text-[16px] sm:text-[17px] text-[#4A524C] leading-relaxed">
              {concept.overview}
            </p>
          </div>
        </div>
      </section>

      <section className="bg-[#FAF9F6] border-b border-[#E5E3DC]">
        <div className="max-w-[1280px] mx-auto px-5 sm:px-8 py-12 lg:py-16 space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <h2 className="text-[18px] font-semibold text-[#171A18]">
              Interactive Concept Preview — {concept.fictionalBrand}
            </h2>
            <span className="text-[12px] text-[#68706A]">
              Fictional sample data · Independent demonstration
            </span>
          </div>

          {renderInteractiveDemo()}
        </div>
      </section>

      <section className="bg-white border-b border-[#E5E3DC]">
        <div className="max-w-[1280px] mx-auto px-5 sm:px-8 py-14 lg:py-16 grid grid-cols-1 lg:grid-cols-12 gap-10">
          <div className="lg:col-span-7 space-y-8">
            <div className="space-y-2">
              <h2 className="text-[20px] font-semibold text-[#171A18]">Operational Problem</h2>
              <p className="text-[15px] text-[#4A524C] leading-relaxed">
                {concept.operationalProblem}
              </p>
            </div>
            <div className="space-y-2">
              <h2 className="text-[20px] font-semibold text-[#171A18]">System Approach</h2>
              <p className="text-[15px] text-[#4A524C] leading-relaxed">
                {concept.systemSolution}
              </p>
            </div>
            <div className="p-5 bg-[#FEFCE8] border border-[#CA8A04]/40 rounded-lg space-y-2">
              <div className="flex items-center gap-2 text-[13px] font-semibold text-[#854D0E]">
                <ShieldAlert className="w-4 h-4 shrink-0" />
                <span>Human Handover Boundary</span>
              </div>
              <p className="text-[14px] text-[#262B27] leading-relaxed">
                {concept.humanHandoverNote}
              </p>
            </div>
          </div>

          <div className="lg:col-span-5 space-y-6">
            <div className="p-6 bg-[#FAF9F6] border border-[#E5E3DC] rounded-xl space-y-4">
              <h3 className="text-[15px] font-semibold text-[#171A18]">Included Deliverables</h3>
              <ul className="space-y-2.5 text-[14px] text-[#262B27]">
                {concept.deliverables.map((item) => (
                  <li key={item} className="pb-2.5 border-b border-[#E5E3DC] last:border-b-0 last:pb-0">
                    {item}
                  </li>
                ))}
              </ul>
            </div>

            <p className="text-[13px] text-[#68706A] leading-relaxed">
              <strong className="text-[#171A18]">Concept notice:</strong> Independent build using
              fictional business data. Not a commissioned client project or verified sales claim.
            </p>
          </div>
        </div>
      </section>

      {concept.artifacts.length > 0 && (
        <section className="bg-[#FAF9F6] border-b border-[#E5E3DC]">
          <div className="max-w-[1280px] mx-auto px-5 sm:px-8 py-14 lg:py-16 space-y-6">
            <div className="space-y-2">
              <h2 className="text-[22px] font-semibold text-[#171A18]">
                Supporting Artifacts &amp; Workflow Notes
              </h2>
              <p className="text-[14px] text-[#4A524C]">
                Review the blueprint, sample data shape, message wording, and handover rules behind
                this concept.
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
                      ? 'bg-[#14532D] text-white'
                      : 'bg-white border border-[#E5E3DC] text-[#4A524C] hover:text-[#171A18]'
                  }`}
                >
                  {art.label}
                </button>
              ))}
            </div>

            <div className="bg-white border border-[#E5E3DC] rounded-xl p-6 space-y-5">
              <p className="text-[14px] text-[#4A524C]">{activeArtifact.summary}</p>
              <div className="space-y-4">
                {activeArtifact.items.map((item) => (
                  <div
                    key={item.heading}
                    className="pt-4 border-t border-[#E5E3DC] first:pt-0 first:border-t-0 space-y-2"
                  >
                    <h3 className="text-[15px] font-semibold text-[#171A18]">{item.heading}</h3>
                    <p className="text-[14px] text-[#4A524C] leading-relaxed">{item.detail}</p>
                    {item.code && (
                      <pre className="mt-2 p-4 rounded-lg bg-[#171A18] text-white/90 font-mono-tech text-[12px] overflow-x-auto thin-scroll">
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

      <section className="bg-white">
        <div className="max-w-[1280px] mx-auto px-5 sm:px-8 py-14 space-y-10">
          <div className="bg-[#171A18] text-white rounded-xl p-8 flex flex-col md:flex-row md:items-center md:justify-between gap-6">
            <div className="space-y-2 max-w-xl">
              <h2 className="text-[22px] font-bold">
                Discuss a tailored version of {concept.title.toLowerCase()}
              </h2>
              <p className="text-[14px] text-white/75 flex flex-wrap items-center gap-2">
                <span>Direct email:</span>
                <a
                  href={`mailto:${contactEmail}?subject=${encodeURIComponent(`Concept Enquiry — ${concept.title}`)}`}
                  className="inline-flex items-center gap-1.5 underline underline-offset-4 text-white"
                >
                  <Mail className="w-3.5 h-3.5" />
                  {contactEmail}
                </a>
              </p>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('contact')}
              className="inline-flex items-center gap-2 px-5 py-3 bg-[#14532D] text-white text-[14px] font-semibold rounded-md hover:bg-[#166534] transition-colors cursor-pointer self-start md:self-auto whitespace-nowrap"
            >
              Discuss Your Project
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>

          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 pt-6 border-t border-[#E5E3DC]">
            <button
              type="button"
              onClick={() => onOpenProject(prevConcept.slug)}
              className="text-left group cursor-pointer"
            >
              <span className="text-[12px] text-[#68706A] block">Previous concept</span>
              <span className="text-[15px] font-semibold text-[#171A18] group-hover:text-[#14532D] inline-flex items-center gap-1.5 mt-0.5">
                <ArrowLeft className="w-4 h-4" />
                {prevConcept.title}
              </span>
            </button>

            <button
              type="button"
              onClick={() => onOpenProject(nextConcept.slug)}
              className="text-left sm:text-right group cursor-pointer"
            >
              <span className="text-[12px] text-[#68706A] block">Next concept</span>
              <span className="text-[15px] font-semibold text-[#171A18] group-hover:text-[#14532D] inline-flex items-center gap-1.5 mt-0.5">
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
