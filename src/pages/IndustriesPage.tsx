import { ArrowRight, Check } from 'lucide-react';
import type { PageRoute } from '../types/site';
import { INDUSTRIES } from '../data/industriesData';

interface IndustriesPageProps {
  onNavigate: (route: PageRoute) => void;
}

export function IndustriesPage({ onNavigate }: IndustriesPageProps) {
  return (
    <div className="animate-settle bg-[#FAFAF7]">
      <section className="max-w-[1280px] mx-auto px-5 sm:px-8 pt-14 pb-12 border-b border-[#E2E5E1]">
        <div className="max-w-3xl space-y-4">
          <div className="text-[12px] font-semibold uppercase tracking-[0.06em] text-[#154B35]">
            Industries
          </div>
          <h1 className="text-[34px] sm:text-[44px] font-extrabold tracking-[-0.025em] leading-[1.1] text-[#202723]">
            Practical automation and digital systems across growing business sectors.
          </h1>
          <p className="text-[16px] text-[#4A544E] leading-relaxed">
            Real estate is one dedicated industry we serve alongside clinics, ecommerce brands,
            hospitality teams, restaurants, agencies, and local service businesses.
          </p>
        </div>
      </section>

      <section className="max-w-[1280px] mx-auto px-5 sm:px-8 py-14">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {INDUSTRIES.map((industry) => (
            <div
              key={industry.id}
              className={`bg-white border rounded-2xl p-6 flex flex-col justify-between gap-5 ${
                industry.featured ? 'border-[#154B35]/50' : 'border-[#E2E5E1]'
              }`}
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between gap-2">
                  <h2 className="text-[19px] font-bold text-[#202723]">{industry.title}</h2>
                  {industry.featured && (
                    <span className="text-[11px] font-semibold text-[#154B35] bg-[#EDF3EF] px-2 py-0.5 rounded">
                      Dedicated page
                    </span>
                  )}
                </div>

                <p className="text-[13.5px] text-[#4A544E] leading-relaxed">
                  <strong className="text-[#202723]">Problem: </strong>
                  {industry.problemSolved}
                </p>

                <p className="text-[13.5px] text-[#4A544E] leading-relaxed">
                  {industry.summary}
                </p>

                <ul className="space-y-1.5 pt-1">
                  {industry.workflows.map((wf) => (
                    <li key={wf} className="flex items-start gap-2 text-[13px] text-[#202723]">
                      <Check className="w-3.5 h-3.5 text-[#154B35] shrink-0 mt-1" />
                      <span>{wf}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="pt-4 border-t border-[#E2E5E1] flex items-center justify-between gap-3">
                {industry.route ? (
                  <button
                    type="button"
                    onClick={() => onNavigate(industry.route!)}
                    className="inline-flex items-center gap-1.5 text-[13px] font-semibold text-[#154B35] hover:underline cursor-pointer"
                  >
                    Open {industry.title} solutions
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                ) : (
                  <button
                    type="button"
                    onClick={() => onNavigate('contact')}
                    className="inline-flex items-center gap-1.5 text-[13px] font-semibold text-[#154B35] hover:underline cursor-pointer"
                  >
                    Discuss {industry.title} project
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                )}
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
