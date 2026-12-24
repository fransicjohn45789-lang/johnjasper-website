import { ArrowRight } from 'lucide-react';
import type { PageRoute } from '../types/site';
import { INDUSTRIES } from '../data/industriesData';
import { ASSETS } from '../data/assets';
import { ImageWithFallback } from '../components/ImageWithFallback';

interface IndustriesPageProps {
  onNavigate: (route: PageRoute) => void;
}

export function IndustriesPage({ onNavigate }: IndustriesPageProps) {
  return (
    <div className="animate-settle">
      <section className="bg-white border-b border-[#E2E8F0]">
        <div className="max-w-[1280px] mx-auto px-5 sm:px-8 py-14 lg:py-16 space-y-4">
          <div className="text-[13px] font-medium text-[#1E3A8A]">Industries</div>
          <h1 className="text-[clamp(2rem,3.4vw,3rem)] font-bold tracking-tight text-[#0F172A]">
            Tailored around how each industry handles enquiries
          </h1>
          <p className="text-[16px] text-[#475569] leading-relaxed max-w-2xl">
            Real estate is our primary focus practice, backed by reusable web, enquiry capture, and
            automation systems adaptable for other service businesses.
          </p>
        </div>
      </section>

      <section className="bg-[#F8FAFC]">
        <div className="max-w-[1280px] mx-auto px-5 sm:px-8 py-14 lg:py-16 space-y-8">
          {/* Featured Real Estate Block */}
          <div className="bg-white border border-[#E2E8F0] rounded-xl overflow-hidden grid grid-cols-1 lg:grid-cols-12">
            <div className="lg:col-span-5 min-h-[260px]">
              <ImageWithFallback
                src={ASSETS.heroRealEstate}
                alt="Real Estate Solutions practice"
              />
            </div>
            <div className="lg:col-span-7 p-8 space-y-5 flex flex-col justify-center">
              <div className="text-[12px] font-medium text-[#1E3A8A]">
                Primary Practice · 21 Services · 12 Concept Builds
              </div>
              <h2 className="text-[26px] font-bold text-[#0F172A]">Real Estate</h2>
              <p className="text-[15px] text-[#475569] leading-relaxed">
                {INDUSTRIES[0].summary}
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-[13px] text-[#334155]">
                {INDUSTRIES[0].workflows.map((wf) => (
                  <span key={wf}>· {wf}</span>
                ))}
              </div>
              <div className="pt-2">
                <button
                  type="button"
                  onClick={() => onNavigate('real-estate')}
                  className="inline-flex items-center gap-2 px-5 py-2.5 text-[14px] font-semibold bg-[#0F172A] text-white hover:bg-[#1E3A8A] rounded-md transition-colors cursor-pointer"
                >
                  Open Real Estate Solutions
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {INDUSTRIES.slice(1).map((industry) => (
              <div
                key={industry.id}
                className="bg-white border border-[#E2E8F0] rounded-xl p-6 flex flex-col justify-between gap-5"
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <h3 className="text-[19px] font-semibold text-[#0F172A]">{industry.title}</h3>
                    <span className="text-[12px] text-[#64748B] tabular-nums">
                      {industry.conceptCount} concept
                    </span>
                  </div>
                  <p className="text-[14px] text-[#475569] leading-relaxed">{industry.summary}</p>
                  <ul className="space-y-1.5 text-[13px] text-[#334155] pt-2 border-t border-[#E2E8F0]">
                    {industry.workflows.map((wf) => (
                      <li key={wf}>· {wf}</li>
                    ))}
                  </ul>
                </div>
                <button
                  type="button"
                  onClick={() => onNavigate('portfolio')}
                  className="text-[13px] font-medium text-[#1E3A8A] hover:text-[#0F172A] underline underline-offset-4 self-start cursor-pointer"
                >
                  Inspect concept build
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
