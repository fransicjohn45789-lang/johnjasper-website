import { ArrowLeft, ArrowRight, Mail, ShieldAlert } from 'lucide-react';
import type { PageRoute, ServicePageData } from '../types/site';
import { PORTFOLIO_CONCEPTS } from '../data/portfolioData';
import { SERVICE_EMAIL, WEB_EMAIL } from '../data/assets';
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
  const relatedConcepts = PORTFOLIO_CONCEPTS.filter(
    (c) => c.primaryCategory === service.relatedCategory
  ).slice(0, 6);

  return (
    <div className="animate-settle">
      <section className="bg-white border-b border-[#E5E3DC]">
        <div className="max-w-[1280px] mx-auto px-5 sm:px-8 py-12 lg:py-16 space-y-6">
          <button
            type="button"
            onClick={() => onNavigate('services')}
            className="inline-flex items-center gap-1.5 text-[13px] font-medium text-[#4A524C] hover:text-[#14532D] cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4" />
            All Services
          </button>

          <div className="max-w-3xl space-y-4">
            <div className="text-[13px] font-medium text-[#14532D]">
              Service {service.index}
              {service.secondary ? ' · Separate Secondary Service' : ''}
            </div>
            <h1 className="text-[clamp(2rem,3.4vw,3.1rem)] font-bold tracking-tight text-[#171A18] leading-[1.1]">
              {service.title}
            </h1>
            <p className="text-[18px] font-medium text-[#262B27] leading-snug">
              {service.headline}
            </p>
            <p className="text-[15px] text-[#4A524C] leading-relaxed">
              {service.summary}
            </p>

            <div className="flex flex-wrap items-center gap-4 pt-2">
              <button
                type="button"
                onClick={() => onNavigate('contact')}
                className="inline-flex items-center gap-2 px-5 py-3 text-[14px] font-semibold bg-[#14532D] text-white hover:bg-[#0F3D25] rounded-md transition-colors cursor-pointer"
              >
                Discuss Your Project
                <ArrowRight className="w-4 h-4" />
              </button>
              <a
                href={`mailto:${email}?subject=${encodeURIComponent(`Enquiry — ${service.title}`)}`}
                className="inline-flex items-center gap-2 text-[14px] font-medium text-[#171A18] underline underline-offset-4 hover:text-[#14532D]"
              >
                <Mail className="w-4 h-4 shrink-0" />
                {email}
              </a>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-[#FAF9F6] border-b border-[#E5E3DC]">
        <div className="max-w-[1280px] mx-auto px-5 sm:px-8 py-14 lg:py-16 grid grid-cols-1 lg:grid-cols-12 gap-10">
          <div className="lg:col-span-5 space-y-4">
            <h2 className="text-[20px] font-semibold text-[#171A18]">
              Business problems this solves
            </h2>
            <ul className="space-y-3 text-[14px] text-[#4A524C] leading-relaxed">
              {service.problemsSolved.map((p) => (
                <li key={p} className="pb-3 border-b border-[#E5E3DC]">
                  {p}
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-7 space-y-4">
            <h2 className="text-[20px] font-semibold text-[#171A18]">What we build</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {service.whatWeBuild.map((item) => (
                <div
                  key={item.name}
                  className="bg-white border border-[#E5E3DC] rounded-xl p-5 space-y-1.5"
                >
                  <div className="text-[15px] font-semibold text-[#171A18]">{item.name}</div>
                  <p className="text-[13px] text-[#4A524C] leading-relaxed">{item.detail}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="bg-white border-b border-[#E5E3DC]">
        <div className="max-w-[1280px] mx-auto px-5 sm:px-8 py-14 grid grid-cols-1 lg:grid-cols-12 gap-10">
          <div className="lg:col-span-6 space-y-3">
            <h2 className="text-[18px] font-semibold text-[#171A18]">
              Supported platforms &amp; integrations
            </h2>
            <p className="text-[13px] text-[#68706A]">
              Platforms listed below are supported client workflow integrations — not ways to
              contact John Jasper directly. All project enquiries are handled by email.
            </p>
            <div className="flex flex-wrap gap-x-4 gap-y-2 pt-2 text-[14px] text-[#171A18]">
              {service.integrations.map((intg) => (
                <span key={intg}>· {intg}</span>
              ))}
            </div>
          </div>

          <div className="lg:col-span-6 p-6 bg-[#FEFCE8] border border-[#CA8A04]/40 rounded-xl space-y-3">
            <div className="flex items-center gap-2 text-[13px] font-semibold text-[#854D0E]">
              <ShieldAlert className="w-4 h-4 shrink-0" />
              <span>Human handover &amp; honesty boundaries</span>
            </div>
            <ul className="space-y-2 text-[14px] text-[#262B27] leading-relaxed">
              {service.handoverRules.map((rule) => (
                <li key={rule}>· {rule}</li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {relatedConcepts.length > 0 && (
        <section className="bg-[#FAF9F6] border-b border-[#E5E3DC]">
          <div className="max-w-[1280px] mx-auto px-5 sm:px-8 py-14 lg:py-16 space-y-8">
            <div className="flex flex-wrap items-end justify-between gap-4">
              <div>
                <h2 className="text-[22px] font-bold text-[#171A18]">
                  Related Concept Builds
                </h2>
                <p className="text-[14px] text-[#4A524C] mt-1">
                  Independent demonstrations using fictional business data.
                </p>
              </div>
              <button
                type="button"
                onClick={() => onNavigate('portfolio')}
                className="text-[13px] font-medium text-[#14532D] underline underline-offset-4 cursor-pointer"
              >
                Explore all 50 concepts
              </button>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {relatedConcepts.map((c) => (
                <ConceptCard key={c.slug} concept={c} onOpen={onOpenProject} />
              ))}
            </div>
          </div>
        </section>
      )}
    </div>
  );
}
