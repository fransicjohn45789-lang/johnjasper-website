import { useState } from 'react';
import {
  AlertCircle,
  ArrowLeft,
  ArrowRight,
  Check,
  ShieldCheck,
} from 'lucide-react';
import type { PageRoute, PortfolioConcept } from '../types/site';
import { PORTFOLIO_CONCEPTS } from '../data/portfolioData';
import { TechnicalImageViewer } from '../components/TechnicalImageViewer';
import { NativeVideoPlayer } from '../components/NativeVideoPlayer';
import {
  LuxuryResidentialDemo,
  CommercialPlatformDemo,
  AiReceptionistDemo,
  WhatsappHubDemo,
  CrmDashboardDemo,
  PropertyMatcherDemo,
} from '../components/concepts/ConceptPreviewA';
import {
  ViewingSchedulerDemo,
  RentalManagementDemo,
  SocialPublishingDemo,
  PromoVideoDemo,
  DeveloperLaunchDemo,
  InvestorQualificationDemo,
} from '../components/concepts/ConceptPreviewB';
import {
  AgentDeskDemo,
  WorkflowMapperDemo,
  WebsiteShowcaseDemo,
  ShopifyStorefrontDemo,
  SocialCalendarDemo,
  VideoStoryboardDemo,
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
  const [activeArtifact, setActiveArtifact] = useState(concept.artifacts[0]?.id ?? 'workflow');

  const related = PORTFOLIO_CONCEPTS.filter(
    (c) =>
      c.slug !== concept.slug &&
      (c.primaryCategory === concept.primaryCategory ||
        (concept.isRealEstate && c.isRealEstate))
  ).slice(0, 3);

  const renderPrimaryMedia = () => {
    // 1. Real uploaded technical n8n workflow screenshots
    if (concept.evidenceImages && concept.evidenceImages.length > 0) {
      return (
        <TechnicalImageViewer
          images={concept.evidenceImages}
          projectTitle={concept.title}
        />
      );
    }

    // 2. Real playable MP4 video demonstration
    if (concept.videoAsset) {
      return (
        <NativeVideoPlayer
          asset={concept.videoAsset}
          title={concept.title}
          ownershipNote={concept.ownershipNotice}
        />
      );
    }

    // 3. Interactive concept demonstration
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
      default:
        return null;
    }
  };

  const currentArtifact =
    concept.artifacts.find((a) => a.id === activeArtifact) ?? concept.artifacts[0];

  return (
    <div className="animate-settle bg-[#FAFAF7]">
      {/* Breadcrumb header */}
      <div className="border-b border-[#E2E5E1] bg-white">
        <div className="max-w-[1160px] mx-auto px-5 sm:px-8 py-5 flex flex-wrap items-center justify-between gap-4">
          <button
            type="button"
            onClick={() => onNavigate('portfolio')}
            className="inline-flex items-center gap-2 text-[13px] font-medium text-[#4A544E] hover:text-[#154B35] cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4" />
            Back to Portfolio
          </button>

          <div className="flex flex-wrap items-center gap-2 text-[12px] text-[#647068]">
            <span className="font-mono-tech">{concept.orderNumber}</span>
            <span aria-hidden="true">·</span>
            <span>{concept.primaryCategory}</span>
            <span aria-hidden="true">·</span>
            <span className="font-semibold text-[#154B35]">{concept.label}</span>
          </div>
        </div>
      </div>

      {/* Main project header */}
      <section className="max-w-[1160px] mx-auto px-5 sm:px-8 pt-12 pb-10 space-y-5">
        <div className="max-w-3xl space-y-3">
          <div className="text-[12px] font-semibold uppercase tracking-[0.06em] text-[#154B35]">
            {concept.industry}
          </div>
          <h1 className="text-[32px] sm:text-[42px] font-extrabold tracking-[-0.025em] leading-[1.12] text-[#202723]">
            {concept.title}
          </h1>
          <p className="text-[18px] leading-relaxed text-[#4A544E]">
            {concept.subtitle}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3 pt-1">
          <button
            type="button"
            onClick={() => onNavigate('contact')}
            className="inline-flex items-center gap-2 px-5 py-2.5 bg-[#154B35] hover:bg-[#103C2B] text-[#FAFAF7] text-[14px] font-semibold rounded-md transition-colors cursor-pointer"
          >
            Discuss a Similar Project
            <ArrowRight className="w-4 h-4" />
          </button>

          {concept.isRealEstate && (
            <button
              type="button"
              onClick={() => onNavigate('real-estate')}
              className="inline-flex items-center gap-2 px-4 py-2.5 bg-white hover:bg-[#EDF3EF] text-[#202723] border border-[#E2E5E1] text-[14px] font-medium rounded-md transition-colors cursor-pointer"
            >
              View Real Estate Solutions
            </button>
          )}
        </div>
      </section>

      {/* Primary Technical Evidence / Video / Interactive Preview */}
      <section className="max-w-[1160px] mx-auto px-5 sm:px-8 pb-14 space-y-3">
        <h2 className="text-[14px] font-semibold uppercase tracking-[0.06em] text-[#647068]">
          {concept.evidenceImages
            ? 'Technical Evidence'
            : concept.videoAsset
              ? 'Video Demonstration'
              : 'Concept Preview'}
        </h2>
        {renderPrimaryMedia()}
      </section>

      {/* Structured Technical Documentation Sections */}
      <section className="max-w-[1160px] mx-auto px-5 sm:px-8 pb-16 space-y-12 border-t border-[#E2E5E1] pt-12">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="bg-white border border-[#E2E5E1] rounded-xl p-6 space-y-3">
            <h2 className="text-[18px] font-bold text-[#202723]">Project overview</h2>
            <p className="text-[15px] text-[#4A544E] leading-relaxed">{concept.overview}</p>
          </div>
          <div className="bg-white border border-[#E2E5E1] rounded-xl p-6 space-y-3">
            <h2 className="text-[18px] font-bold text-[#202723]">Business challenge</h2>
            <p className="text-[15px] text-[#4A544E] leading-relaxed">
              {concept.operationalProblem}
            </p>
          </div>
        </div>

        {/* System architecture */}
        <div className="bg-white border border-[#E2E5E1] rounded-xl p-6 sm:p-8 space-y-4">
          <h2 className="text-[20px] font-bold text-[#202723]">System architecture</h2>
          <p className="text-[15px] text-[#4A544E] leading-relaxed">
            {concept.architectureSummary || concept.systemSolution}
          </p>
          {concept.systemOutput && (
            <div className="pt-3 border-t border-[#E2E5E1] text-[14px] text-[#202723]">
              <strong className="font-semibold text-[#154B35]">Final system output: </strong>
              <span className="text-[#4A544E]">{concept.systemOutput}</span>
            </div>
          )}
        </div>

        {/* Step-by-step workflow stages */}
        {concept.workflowStages && concept.workflowStages.length > 0 && (
          <div className="space-y-5">
            <h2 className="text-[24px] font-bold text-[#202723]">How the system works</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {concept.workflowStages.map((step) => (
                <div
                  key={step.stage + step.title}
                  className="bg-white border border-[#E2E5E1] rounded-xl p-5 space-y-2"
                >
                  <div className="text-[11px] font-mono-tech font-semibold uppercase tracking-[0.06em] text-[#154B35]">
                    {step.stage}
                  </div>
                  <h3 className="text-[15px] font-bold text-[#202723] leading-snug">
                    {step.title}
                  </h3>
                  <p className="text-[13.5px] text-[#4A544E] leading-relaxed">
                    {step.detail}
                  </p>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Key features, technologies, applications, intended benefits */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="bg-white border border-[#E2E5E1] rounded-xl p-6 space-y-3">
            <h2 className="text-[18px] font-bold text-[#202723]">Key features &amp; deliverables</h2>
            <ul className="space-y-2">
              {concept.deliverables.map((d) => (
                <li key={d} className="flex items-start gap-2.5 text-[14px] text-[#4A544E]">
                  <Check className="w-4 h-4 text-[#154B35] shrink-0 mt-0.5" />
                  <span>{d}</span>
                </li>
              ))}
            </ul>
          </div>

          {concept.technologies && concept.technologies.length > 0 && (
            <div className="bg-white border border-[#E2E5E1] rounded-xl p-6 space-y-3">
              <h2 className="text-[18px] font-bold text-[#202723]">
                Technologies and integrations
              </h2>
              <ul className="space-y-2">
                {concept.technologies.map((tech) => (
                  <li key={tech} className="flex items-start gap-2.5 text-[14px] text-[#4A544E]">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#154B35] shrink-0 mt-2" />
                    <span>{tech}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {concept.businessApplications && concept.businessApplications.length > 0 && (
            <div className="bg-white border border-[#E2E5E1] rounded-xl p-6 space-y-3">
              <h2 className="text-[18px] font-bold text-[#202723]">Business applications</h2>
              <ul className="space-y-2">
                {concept.businessApplications.map((app) => (
                  <li key={app} className="flex items-start gap-2.5 text-[14px] text-[#4A544E]">
                    <Check className="w-4 h-4 text-[#154B35] shrink-0 mt-0.5" />
                    <span>{app}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {concept.intendedBenefits && concept.intendedBenefits.length > 0 && (
            <div className="bg-white border border-[#E2E5E1] rounded-xl p-6 space-y-3">
              <h2 className="text-[18px] font-bold text-[#202723]">Intended business benefits</h2>
              <ul className="space-y-2">
                {concept.intendedBenefits.map((benefit) => (
                  <li key={benefit} className="flex items-start gap-2.5 text-[14px] text-[#4A544E]">
                    <Check className="w-4 h-4 text-[#154B35] shrink-0 mt-0.5" />
                    <span>{benefit}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>

        {/* Project status, human handover & honest verification notes */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="bg-[#EDF3EF] border border-[#D4E2D9] rounded-xl p-6 space-y-3">
            <div className="flex items-center gap-2 text-[14px] font-bold text-[#103C2B]">
              <ShieldCheck className="w-4 h-4 text-[#154B35]" />
              Project status: {concept.label}
            </div>
            <p className="text-[14px] text-[#4A544E] leading-relaxed">
              {concept.ownershipNotice ||
                'Independent concept build prepared for illustration using fictional business details. It does not represent a client contract or guaranteed commercial result.'}
            </p>
            <p className="text-[13.5px] text-[#4A544E] leading-relaxed pt-2 border-t border-[#D4E2D9]">
              <strong className="text-[#202723]">Human handover: </strong>
              {concept.humanHandoverNote}
            </p>
          </div>

          {concept.uncertainItems && concept.uncertainItems.length > 0 && (
            <div className="bg-white border border-[#E2E5E1] rounded-xl p-6 space-y-3">
              <div className="flex items-center gap-2 text-[14px] font-bold text-[#202723]">
                <AlertCircle className="w-4 h-4 text-[#154B35]" />
                Items not verified from supplied media
              </div>
              <ul className="space-y-2 text-[13.5px] text-[#4A544E]">
                {concept.uncertainItems.map((item) => (
                  <li key={item} className="leading-relaxed">
                    • {item}
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>

        {/* Additional Blueprint / Artifact Tabs */}
        {concept.artifacts.length > 0 && currentArtifact && (
          <div className="bg-white border border-[#E2E5E1] rounded-xl overflow-hidden">
            <div className="flex flex-wrap border-b border-[#E2E5E1] bg-[#FAFAF7]">
              {concept.artifacts.map((art) => {
                const active = art.id === currentArtifact.id;
                return (
                  <button
                    key={art.id}
                    type="button"
                    onClick={() => setActiveArtifact(art.id)}
                    className={`px-5 py-3 text-[13px] font-semibold cursor-pointer transition-colors ${
                      active
                        ? 'bg-white text-[#154B35] border-b-2 border-[#154B35]'
                        : 'text-[#647068] hover:text-[#202723]'
                    }`}
                  >
                    {art.label}
                  </button>
                );
              })}
            </div>
            <div className="p-6 space-y-4">
              <p className="text-[14px] text-[#4A544E]">{currentArtifact.summary}</p>
              <div className="space-y-4">
                {currentArtifact.items.map((item) => (
                  <div key={item.heading} className="space-y-1.5">
                    <h3 className="text-[14px] font-bold text-[#202723]">{item.heading}</h3>
                    <p className="text-[14px] text-[#4A544E] leading-relaxed">{item.detail}</p>
                    {item.code && (
                      <pre className="mt-2 p-4 rounded-lg bg-[#202723] text-[#EDF3EF] text-[12px] font-mono-tech overflow-x-auto">
                        {item.code}
                      </pre>
                    )}
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* Bottom CTA */}
        <div className="bg-[#154B35] text-[#FAFAF7] rounded-2xl p-8 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-6">
          <div className="space-y-1.5 max-w-xl">
            <h2 className="text-[22px] font-bold">Need a similar system built around your business?</h2>
            <p className="text-[14px] text-[#EDF3EF]/85">
              Share your workflow, tools, and business goal by email and we will discuss practical scope and paid phases.
            </p>
          </div>
          <button
            type="button"
            onClick={() => onNavigate('contact')}
            className="inline-flex items-center justify-center gap-2 px-5 py-3 bg-[#FAFAF7] text-[#103C2B] hover:bg-[#EDF3EF] text-[14px] font-bold rounded-md transition-colors cursor-pointer shrink-0"
          >
            Discuss a Similar Project
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>

        {/* Related projects */}
        {related.length > 0 && (
          <div className="pt-4 space-y-5">
            <h2 className="text-[20px] font-bold text-[#202723]">More related projects</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
              {related.map((item) => (
                <button
                  key={item.slug}
                  type="button"
                  onClick={() => onOpenProject(item.slug)}
                  className="text-left bg-white border border-[#E2E5E1] hover:border-[#154B35] rounded-xl p-5 flex flex-col justify-between gap-3 cursor-pointer transition-colors"
                >
                  <div className="space-y-1.5">
                    <div className="text-[11px] font-medium text-[#154B35]">
                      {item.primaryCategory} · {item.label}
                    </div>
                    <h3 className="text-[15px] font-bold text-[#202723] leading-snug">
                      {item.title}
                    </h3>
                    <p className="text-[13px] text-[#4A544E] line-clamp-2">{item.subtitle}</p>
                  </div>
                  <div className="text-[13px] font-semibold text-[#154B35] inline-flex items-center gap-1">
                    View Project
                    <ArrowRight className="w-3.5 h-3.5" />
                  </div>
                </button>
              ))}
            </div>
          </div>
        )}
      </section>
    </div>
  );
}
