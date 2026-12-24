import { ArrowRight } from 'lucide-react';
import type { PageRoute } from '../types/site';
import { SERVICES_LIST } from '../data/servicesData';
import { SERVICE_EMAIL, WEB_EMAIL } from '../data/assets';

interface ServicesPageProps {
  onNavigate: (route: PageRoute) => void;
  onOpenService: (slug: string) => void;
}

export function ServicesPage({ onNavigate, onOpenService }: ServicesPageProps) {
  const coreServices = SERVICES_LIST.filter((s) => !s.secondary);
  const secondaryServices = SERVICES_LIST.filter((s) => s.secondary);

  return (
    <div className="animate-settle">
      <section className="bg-white border-b border-[#E5E3DC]">
        <div className="max-w-[1280px] mx-auto px-5 sm:px-8 py-14 lg:py-16 space-y-4">
          <div className="text-[13px] font-medium text-[#14532D]">Services</div>
          <h1 className="text-[clamp(2rem,3.4vw,3rem)] font-bold tracking-tight text-[#171A18]">
            Automation, websites, Shopify, video, and publicity
          </h1>
          <p className="text-[16px] text-[#4A524C] leading-relaxed max-w-2xl">
            Every service addresses a real operational bottleneck—built with written scope, thorough
            testing, clear human handover boundaries, and documentation.
          </p>
        </div>
      </section>

      <section className="bg-[#FAF9F6] border-b border-[#E5E3DC]">
        <div className="max-w-[1280px] mx-auto px-5 sm:px-8 py-14 lg:py-16 space-y-12">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {coreServices.map((svc) => (
              <button
                key={svc.slug}
                type="button"
                onClick={() =>
                  svc.dedicatedRoute ? onNavigate(svc.dedicatedRoute) : onOpenService(svc.slug)
                }
                className="group text-left bg-white border border-[#E5E3DC] rounded-xl p-6 flex flex-col justify-between gap-5 hover:border-[#14532D] transition-colors cursor-pointer"
              >
                <div className="space-y-3">
                  <div className="font-mono-tech text-[12px] text-[#68706A]">{svc.index}</div>
                  <h2 className="text-[18px] font-semibold text-[#171A18] group-hover:text-[#14532D] transition-colors">
                    {svc.title}
                  </h2>
                  <p className="text-[14px] text-[#4A524C] leading-relaxed">{svc.summary}</p>
                </div>
                <div className="inline-flex items-center gap-1.5 text-[13px] font-medium text-[#14532D]">
                  <span>View dedicated page</span>
                  <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
                </div>
              </button>
            ))}
          </div>

          {secondaryServices.map((svc) => (
            <div
              key={svc.slug}
              className="bg-white border border-[#E5E3DC] rounded-xl p-7 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6"
            >
              <div className="space-y-2 max-w-2xl">
                <div className="text-[12px] font-medium text-[#68706A]">
                  {svc.index} · Separate Secondary Service
                </div>
                <h2 className="text-[20px] font-semibold text-[#171A18]">{svc.title}</h2>
                <p className="text-[14px] text-[#4A524C] leading-relaxed">{svc.summary}</p>
              </div>
              <button
                type="button"
                onClick={() => onOpenService(svc.slug)}
                className="inline-flex items-center gap-2 px-5 py-2.5 bg-[#171A18] text-white text-[13px] font-semibold rounded-md hover:bg-[#14532D] cursor-pointer self-start lg:self-auto shrink-0"
              >
                Explore Author Publicity
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          ))}
        </div>
      </section>

      <section className="bg-white">
        <div className="max-w-[1280px] mx-auto px-5 sm:px-8 py-14 flex flex-col md:flex-row md:items-center md:justify-between gap-6">
          <div className="space-y-1.5">
            <h2 className="text-[20px] font-semibold text-[#171A18]">Direct email enquiries</h2>
            <p className="text-[14px] text-[#4A524C]">
              Automation &amp; systems:{' '}
              <a href={`mailto:${SERVICE_EMAIL}`} className="underline underline-offset-4 text-[#171A18]">
                {SERVICE_EMAIL}
              </a>
              {' · '}
              Websites &amp; Shopify:{' '}
              <a href={`mailto:${WEB_EMAIL}`} className="underline underline-offset-4 text-[#171A18]">
                {WEB_EMAIL}
              </a>
            </p>
          </div>
          <button
            type="button"
            onClick={() => onNavigate('contact')}
            className="inline-flex items-center gap-2 px-5 py-3 bg-[#14532D] text-white text-[14px] font-semibold rounded-md hover:bg-[#0F3D25] cursor-pointer self-start md:self-auto shrink-0"
          >
            Discuss Your Project
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </section>
    </div>
  );
}
