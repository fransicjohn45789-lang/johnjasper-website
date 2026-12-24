import { ArrowRight } from 'lucide-react';
import type { PageRoute } from '../types/site';
import { SERVICES_LIST } from '../data/servicesData';

interface ServicesPageProps {
  onNavigate: (route: PageRoute) => void;
  onOpenService: (slug: string) => void;
}

export function ServicesPage({ onNavigate, onOpenService }: ServicesPageProps) {
  return (
    <div className="animate-settle bg-[#FAFAF7]">
      <section className="max-w-[1280px] mx-auto px-5 sm:px-8 pt-14 pb-12 border-b border-[#E2E5E1]">
        <div className="max-w-3xl space-y-4">
          <div className="text-[12px] font-semibold uppercase tracking-[0.06em] text-[#154B35]">
            Services
          </div>
          <h1 className="text-[34px] sm:text-[44px] font-extrabold tracking-[-0.025em] leading-[1.1] text-[#202723]">
            AI automation, connected websites, Shopify stores, and video systems.
          </h1>
          <p className="text-[16px] text-[#4A544E] leading-relaxed">
            Every project starts with a practical business problem. Select any service below to see
            what we build, how workflows connect to your existing tools, and where human review
            stays in control.
          </p>
        </div>
      </section>

      <section className="max-w-[1280px] mx-auto px-5 sm:px-8 py-14">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {SERVICES_LIST.map((service) => (
            <button
              key={service.slug}
              type="button"
              onClick={() =>
                service.dedicatedRoute
                  ? onNavigate(service.dedicatedRoute)
                  : onOpenService(service.slug)
              }
              className="group text-left bg-white border border-[#E2E5E1] hover:border-[#154B35] rounded-2xl p-6 flex flex-col justify-between gap-5 cursor-pointer transition-colors"
            >
              <div className="space-y-3">
                <div className="text-[12px] font-mono-tech font-semibold text-[#154B35]">
                  {service.index}
                </div>
                <h2 className="text-[20px] font-bold text-[#202723] leading-snug group-hover:text-[#154B35] transition-colors">
                  {service.title}
                </h2>
                <p className="text-[14px] text-[#4A544E] leading-relaxed">
                  {service.summary}
                </p>
              </div>

              <div className="pt-4 border-t border-[#E2E5E1] flex items-center justify-between text-[13px] font-semibold text-[#154B35]">
                <span>Explore service</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
              </div>
            </button>
          ))}
        </div>
      </section>

      <section className="max-w-[1280px] mx-auto px-5 sm:px-8 pb-20">
        <div className="bg-[#154B35] text-[#FAFAF7] rounded-2xl p-8 sm:p-10 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-6">
          <div className="space-y-2 max-w-xl">
            <h2 className="text-[24px] font-bold">Not sure which service fits first?</h2>
            <p className="text-[14.5px] text-[#EDF3EF]/85">
              Send a short note describing the task taking the most time each week. We will map out
              the simplest sensible starting phase.
            </p>
          </div>
          <button
            type="button"
            onClick={() => onNavigate('contact')}
            className="inline-flex items-center justify-center gap-2 px-5 py-3 bg-[#FAFAF7] text-[#103C2B] hover:bg-[#EDF3EF] text-[14px] font-bold rounded-md transition-colors cursor-pointer shrink-0"
          >
            Map My Enquiry System
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </section>
    </div>
  );
}
