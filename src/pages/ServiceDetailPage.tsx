import { ArrowLeft, ArrowRight, Check, ShieldCheck } from 'lucide-react';
import type { PageRoute, ServicePageData } from '../types/site';
import { SERVICE_EMAIL, WEB_EMAIL } from '../data/assets';
import { PORTFOLIO_CONCEPTS } from '../data/portfolioData';
import { ConceptCard } from '../components/ConceptCard';

interface ServiceDetailPageProps {
  service: ServicePageData;
  onNavigate: (route: PageRoute) => void;
  onOpenProject: (slug: string) => void;
}

export function ServiceDetailPage({
  service,
  onNavigate,
  onOpenProject,
}: ServiceDetailPageProps) {
  const email = service.contactEmail === 'web' ? WEB_EMAIL : SERVICE_EMAIL;

  const featuredProjects = service.featuredProjectSlugs
    ? service.featuredProjectSlugs
        .map((slug) => PORTFOLIO_CONCEPTS.find((c) => c.slug === slug))
        .filter((c): c is NonNullable<typeof c> => Boolean(c))
    : PORTFOLIO_CONCEPTS.filter((c) => c.primaryCategory === service.relatedCategory).slice(0, 3);

  return (
    <div className="animate-settle bg-[#FAFAF7]">
      <div className="border-b border-[#E2E5E1] bg-white">
        <div className="max-w-[1160px] mx-auto px-5 sm:px-8 py-5 flex items-center justify-between gap-4">
          <button
            type="button"
            onClick={() => onNavigate('services')}
            className="inline-flex items-center gap-2 text-[13px] font-medium text-[#4A544E] hover:text-[#154B35] cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4" />
            All Services
          </button>
          <span className="text-[12px] font-mono-tech font-semibold text-[#154B35]">
            Service {service.index}
          </span>
        </div>
      </div>

      <section className="max-w-[1160px] mx-auto px-5 sm:px-8 pt-12 pb-12 space-y-6">
        <div className="max-w-3xl space-y-4">
          <div className="text-[12px] font-semibold uppercase tracking-[0.06em] text-[#154B35]">
            {service.title}
          </div>
          <h1 className="text-[32px] sm:text-[42px] font-extrabold tracking-[-0.025em] leading-[1.12] text-[#202723]">
            {service.headline}
          </h1>
          <p className="text-[17px] text-[#4A544E] leading-relaxed">
            {service.summary}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <button
            type="button"
            onClick={() => onNavigate('contact')}
            className="inline-flex items-center gap-2 px-5 py-2.5 bg-[#154B35] hover:bg-[#103C2B] text-[#FAFAF7] text-[14px] font-semibold rounded-md transition-colors cursor-pointer"
          >
            Start a Project
            <ArrowRight className="w-4 h-4" />
          </button>
          <a
            href={`mailto:${email}`}
            className="inline-flex items-center gap-2 px-4 py-2.5 bg-white hover:bg-[#EDF3EF] text-[#202723] border border-[#E2E5E1] text-[13.5px] font-medium rounded-md transition-colors break-all"
          >
            Email {email}
          </a>
        </div>
      </section>

      <section className="max-w-[1160px] mx-auto px-5 sm:px-8 pb-14 grid grid-cols-1 md:grid-cols-12 gap-8">
        <div className="md:col-span-5 bg-white border border-[#E2E5E1] rounded-xl p-6 space-y-4">
          <h2 className="text-[18px] font-bold text-[#202723]">Business problems we solve</h2>
          <ul className="space-y-3">
            {service.problemsSolved.map((problem) => (
              <li key={problem} className="text-[14px] text-[#4A544E] leading-relaxed flex gap-2.5">
                <span className="w-1.5 h-1.5 rounded-full bg-[#154B35] shrink-0 mt-2" />
                <span>{problem}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="md:col-span-7 bg-white border border-[#E2E5E1] rounded-xl p-6 space-y-4">
          <h2 className="text-[18px] font-bold text-[#202723]">What we build</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {service.whatWeBuild.map((item) => (
              <div key={item.name} className="p-4 rounded-lg bg-[#FAFAF7] border border-[#E2E5E1] space-y-1.5">
                <h3 className="text-[14px] font-bold text-[#202723]">{item.name}</h3>
                <p className="text-[13px] text-[#4A544E] leading-relaxed">{item.detail}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="max-w-[1160px] mx-auto px-5 sm:px-8 pb-14 grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="bg-white border border-[#E2E5E1] rounded-xl p-6 space-y-3">
          <h2 className="text-[17px] font-bold text-[#202723]">Relevant platforms &amp; integrations</h2>
          <ul className="space-y-2">
            {service.integrations.map((tool) => (
              <li key={tool} className="flex items-center gap-2 text-[14px] text-[#4A544E]">
                <Check className="w-4 h-4 text-[#154B35] shrink-0" />
                <span>{tool}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="bg-[#EDF3EF] border border-[#D4E2D9] rounded-xl p-6 space-y-3">
          <div className="flex items-center gap-2 text-[16px] font-bold text-[#103C2B]">
            <ShieldCheck className="w-4 h-4 text-[#154B35]" />
            Human oversight &amp; honest boundaries
          </div>
          <ul className="space-y-2.5">
            {service.handoverRules.map((rule) => (
              <li key={rule} className="text-[14px] text-[#4A544E] leading-relaxed">
                • {rule}
              </li>
            ))}
          </ul>
        </div>
      </section>

      {featuredProjects.length > 0 && (
        <section className="max-w-[1160px] mx-auto px-5 sm:px-8 pb-20 space-y-6">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <h2 className="text-[24px] font-bold text-[#202723]">Related portfolio examples</h2>
            <button
              type="button"
              onClick={() => onNavigate('portfolio')}
              className="text-[13.5px] font-semibold text-[#154B35] hover:underline cursor-pointer"
            >
              View full portfolio
            </button>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {featuredProjects.map((project) => (
              <ConceptCard key={project.slug} concept={project} onOpen={onOpenProject} />
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
