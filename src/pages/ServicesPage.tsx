import { ArrowRight } from 'lucide-react';
import type { PageRoute } from '../types/site';
import { REAL_ESTATE_SERVICE_PILLARS } from '../data/realEstateServices';

interface ServicesPageProps {
  onNavigate: (route: PageRoute) => void;
}

export function ServicesPage({ onNavigate }: ServicesPageProps) {
  return (
    <div className="animate-settle">
      <section className="bg-white border-b border-[#E2E8F0]">
        <div className="max-w-[1280px] mx-auto px-5 sm:px-8 py-14 lg:py-16 space-y-5">
          <div className="text-[13px] font-medium text-[#1E3A8A]">Services</div>
          <h1 className="text-[clamp(2rem,3.4vw,3rem)] font-bold tracking-tight text-[#0F172A]">
            Websites, automation, and AI that earn their keep
          </h1>
          <p className="text-[16px] text-[#475569] leading-relaxed max-w-2xl">
            Every engagement starts with your actual enquiry flow, listing data, and team capacity.
            No bloated subscriptions or black-box automation where human judgment belongs.
          </p>
        </div>
      </section>

      <section className="bg-[#F8FAFC] border-b border-[#E2E8F0]">
        <div className="max-w-[1280px] mx-auto px-5 sm:px-8 py-14 lg:py-16 grid grid-cols-1 md:grid-cols-2 gap-8">
          {REAL_ESTATE_SERVICE_PILLARS.map((pillar) => (
            <div
              key={pillar.index}
              className="bg-white border border-[#E2E8F0] rounded-xl p-7 space-y-4"
            >
              <div className="font-mono-tech text-[12px] text-[#64748B]">{pillar.index}</div>
              <h2 className="text-[20px] font-semibold text-[#0F172A]">{pillar.title}</h2>
              <p className="text-[14px] text-[#475569] leading-relaxed">{pillar.description}</p>
              <ul className="space-y-2 pt-3 border-t border-[#E2E8F0] text-[13px] text-[#334155]">
                {pillar.services.map((s) => (
                  <li key={s.name}>· {s.name}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      <section className="bg-white">
        <div className="max-w-[1280px] mx-auto px-5 sm:px-8 py-14 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-6">
          <div className="space-y-1.5">
            <h2 className="text-[22px] font-bold text-[#0F172A]">
              Explore the complete Real Estate Solutions page
            </h2>
            <p className="text-[14px] text-[#475569]">
              Includes the interactive 8-stage connected workflow simulation and all 12 concept
              builds.
            </p>
          </div>
          <button
            type="button"
            onClick={() => onNavigate('real-estate')}
            className="inline-flex items-center gap-2 px-5 py-3 bg-[#0F172A] text-white text-[14px] font-semibold rounded-md hover:bg-[#1E3A8A] transition-colors cursor-pointer self-start sm:self-auto whitespace-nowrap"
          >
            Open Real Estate Solutions
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </section>
    </div>
  );
}
