import { ArrowRight } from 'lucide-react';
import type { PageRoute } from '../types/site';
import { INDUSTRIES } from '../data/industriesData';

interface IndustriesPageProps {
  onNavigate: (route: PageRoute) => void;
}

export function IndustriesPage({ onNavigate }: IndustriesPageProps) {
  return (
    <div className="animate-settle">
      <section className="bg-white border-b border-[#E5E3DC]">
        <div className="max-w-[1280px] mx-auto px-5 sm:px-8 py-14 lg:py-16 space-y-4">
          <div className="text-[13px] font-medium text-[#14532D]">Industries</div>
          <h1 className="text-[clamp(2rem,3.4vw,3rem)] font-bold tracking-tight text-[#171A18]">
            Systems adapted to how your industry handles enquiries
          </h1>
          <p className="text-[16px] text-[#4A524C] leading-relaxed max-w-2xl">
            We build practical automation, connected websites, Shopify storefronts, and assistant
            workflows across 11 distinct business sectors—balancing dedicated depth in Real Estate
            with clinics, hospitality, retail, trades, and growing companies.
          </p>
        </div>
      </section>

      <section className="bg-[#FAF9F6]">
        <div className="max-w-[1280px] mx-auto px-5 sm:px-8 py-14 lg:py-16 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {INDUSTRIES.map((industry) => (
            <div
              key={industry.id}
              className="bg-white border border-[#E5E3DC] rounded-xl p-6 flex flex-col justify-between gap-5"
            >
              <div className="space-y-3">
                <h2 className="text-[19px] font-semibold text-[#171A18]">{industry.title}</h2>
                <p className="text-[14px] text-[#4A524C] leading-relaxed">{industry.summary}</p>
                <ul className="space-y-1.5 text-[13px] text-[#262B27] pt-3 border-t border-[#E5E3DC]">
                  {industry.workflows.map((wf) => (
                    <li key={wf}>· {wf}</li>
                  ))}
                </ul>
              </div>
              {industry.route ? (
                <button
                  type="button"
                  onClick={() => onNavigate(industry.route!)}
                  className="inline-flex items-center gap-1.5 text-[13px] font-semibold text-[#14532D] hover:text-[#171A18] underline underline-offset-4 self-start cursor-pointer"
                >
                  Open dedicated Real Estate page
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              ) : (
                <button
                  type="button"
                  onClick={() => onNavigate('portfolio')}
                  className="inline-flex items-center gap-1.5 text-[13px] font-medium text-[#4A524C] hover:text-[#14532D] underline underline-offset-4 self-start cursor-pointer"
                >
                  Explore related concept builds
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              )}
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
