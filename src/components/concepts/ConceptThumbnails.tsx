import type { PortfolioConcept } from '../../types/site';
import { ASSETS } from '../../data/assets';
import { ImageWithFallback } from '../ImageWithFallback';

interface ConceptThumbnailProps {
  concept: PortfolioConcept;
}

export function ConceptThumbnail({ concept }: ConceptThumbnailProps) {
  if (concept.imageKey) {
    return (
      <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#0F172A]">
        <ImageWithFallback
          src={ASSETS[concept.imageKey]}
          alt={`${concept.fictionalBrand} — ${concept.title}`}
          fallbackTitle={concept.fictionalBrand}
          className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/55 via-black/10 to-transparent" />
        <div className="absolute bottom-3 left-4 right-4 flex items-end justify-between text-white">
          <span className="text-[12px] font-medium tracking-wide opacity-90">
            {concept.fictionalBrand}
          </span>
          <span className="font-mono-tech text-[11px] opacity-80 tabular-nums">
            {concept.orderNumber}
          </span>
        </div>
      </div>
    );
  }

  // Bespoke crisp UI miniature thumbnails for software & automation concepts
  switch (concept.demoType) {
    case 'ai-receptionist':
      return (
        <div className="aspect-[16/10] w-full bg-[#0B1117] text-white p-5 flex flex-col justify-between overflow-hidden">
          <div className="flex items-center justify-between text-[11px] text-slate-400">
            <span className="font-medium text-slate-200">{concept.fictionalBrand}</span>
            <span className="font-mono-tech tabular-nums">{concept.orderNumber}</span>
          </div>
          <div className="space-y-2.5 my-2">
            <div className="bg-white/10 rounded px-3 py-2 text-[11px] text-slate-200 max-w-[85%]">
              &ldquo;Is 14 Linden Terrace still available for a Friday viewing?&rdquo;
            </div>
            <div className="bg-[#1E3A8A]/80 rounded px-3 py-2 text-[11px] text-white ml-auto max-w-[85%]">
              Available. Capturing timeframe &amp; routing slot options.
            </div>
          </div>
          <div className="flex items-center justify-between text-[10px] text-slate-400 border-t border-white/10 pt-2">
            <span>Intent: Viewing Enquiry</span>
            <span>Handover ready</span>
          </div>
        </div>
      );

    case 'whatsapp-hub':
      return (
        <div className="aspect-[16/10] w-full bg-[#F0FDF4] p-5 flex flex-col justify-between border-b border-[#DCFCE7] overflow-hidden">
          <div className="flex items-center justify-between text-[11px] text-[#166534]">
            <span className="font-semibold">{concept.fictionalBrand}</span>
            <span className="font-mono-tech tabular-nums">{concept.orderNumber}</span>
          </div>
          <div className="space-y-2">
            <div className="bg-white border border-[#BBF7D0] rounded px-3 py-1.5 text-[11px] text-[#0F172A] max-w-[88%]">
              Floor plan &amp; guide price sent for Oakfield Mews.
            </div>
            <div className="grid grid-cols-2 gap-1.5">
              <div className="bg-[#166534] text-white text-center text-[10px] font-medium py-1.5 rounded">
                Thu 14:30
              </div>
              <div className="bg-white border border-[#86EFAC] text-[#166534] text-center text-[10px] font-medium py-1.5 rounded">
                Fri 11:00
              </div>
            </div>
          </div>
          <div className="text-[10px] text-[#166534]/80 border-t border-[#BBF7D0] pt-2">
            Simulated WhatsApp Business flow
          </div>
        </div>
      );

    case 'crm-dashboard':
      return (
        <div className="aspect-[16/10] w-full bg-[#F8FAFC] p-5 flex flex-col justify-between border-b border-[#E2E8F0] overflow-hidden">
          <div className="flex items-center justify-between text-[11px] text-[#0F172A]">
            <span className="font-semibold">{concept.fictionalBrand}</span>
            <span className="font-mono-tech text-[#64748B] tabular-nums">{concept.orderNumber}</span>
          </div>
          <div className="grid grid-cols-3 gap-2 my-2">
            {[
              { col: 'Qualified', n: '3', bar: 'bg-[#1D4ED8]' },
              { col: 'Viewing', n: '2', bar: 'bg-[#0F172A]' },
              { col: 'Handover', n: '1', bar: 'bg-[#926F34]' },
            ].map((item) => (
              <div key={item.col} className="bg-white border border-[#E2E8F0] rounded p-2 space-y-2">
                <div className="flex items-center justify-between text-[10px] text-[#475569]">
                  <span>{item.col}</span>
                  <span className="font-mono-tech tabular-nums">{item.n}</span>
                </div>
                <div className="h-1.5 rounded-sm bg-[#F1F5F9] overflow-hidden">
                  <div className={`h-full w-3/4 ${item.bar}`} />
                </div>
                <div className="space-y-1">
                  <div className="h-1.5 bg-[#E2E8F0] rounded w-full" />
                  <div className="h-1.5 bg-[#F1F5F9] rounded w-2/3" />
                </div>
              </div>
            ))}
          </div>
          <div className="text-[10px] text-[#64748B] border-t border-[#E2E8F0] pt-2">
            Pipeline stages &amp; suppression rules
          </div>
        </div>
      );

    case 'viewing-scheduler':
      return (
        <div className="aspect-[16/10] w-full bg-[#FFFFFF] p-5 flex flex-col justify-between border-b border-[#E2E8F0] overflow-hidden">
          <div className="flex items-center justify-between text-[11px] text-[#0F172A]">
            <span className="font-semibold">{concept.fictionalBrand}</span>
            <span className="font-mono-tech text-[#64748B] tabular-nums">{concept.orderNumber}</span>
          </div>
          <div className="grid grid-cols-5 gap-1.5 my-2">
            {['Mon', 'Tue', 'Wed', 'Thu', 'Fri'].map((day, idx) => (
              <div key={day} className="space-y-1.5">
                <div className="text-[10px] text-center text-[#64748B]">{day}</div>
                <div
                  className={`h-6 rounded text-[9px] flex items-center justify-center font-mono-tech tabular-nums ${
                    idx === 1 || idx === 3
                      ? 'bg-[#0F172A] text-white'
                      : 'bg-[#F1F5F9] text-[#475569]'
                  }`}
                >
                  {idx === 1 ? '10:30' : idx === 3 ? '14:00' : 'Open'}
                </div>
                <div
                  className={`h-6 rounded text-[9px] flex items-center justify-center font-mono-tech tabular-nums ${
                    idx === 2
                      ? 'bg-[#1E3A8A] text-white'
                      : 'bg-[#F8FAFC] text-[#94A3B8] border border-[#E2E8F0]'
                  }`}
                >
                  {idx === 2 ? '16:00' : 'Buffer'}
                </div>
              </div>
            ))}
          </div>
          <div className="text-[10px] text-[#64748B] border-t border-[#E2E8F0] pt-2">
            Agent travel buffer &amp; reminder timeline
          </div>
        </div>
      );

    case 'social-publishing':
      return (
        <div className="aspect-[16/10] w-full bg-[#EEF2FF] p-5 flex flex-col justify-between border-b border-[#E0E7FF] overflow-hidden">
          <div className="flex items-center justify-between text-[11px] text-[#312E81]">
            <span className="font-semibold">{concept.fictionalBrand}</span>
            <span className="font-mono-tech tabular-nums">{concept.orderNumber}</span>
          </div>
          <div className="grid grid-cols-2 gap-2 my-2">
            {['Instagram Reel', 'TikTok Script', 'Facebook Post', 'YouTube Short'].map((ch, i) => (
              <div key={ch} className="bg-white border border-[#C7D2FE] rounded p-2">
                <div className="text-[10px] font-semibold text-[#1E1B4B]">{ch}</div>
                <div className="text-[9px] text-[#4338CA] mt-0.5">
                  {i < 2 ? 'Approved' : 'Needs Review'}
                </div>
              </div>
            ))}
          </div>
          <div className="text-[10px] text-[#4338CA]/80 border-t border-[#C7D2FE] pt-2">
            Multi-channel draft &amp; approval workflow
          </div>
        </div>
      );

    case 'investor-qualification':
      return (
        <div className="aspect-[16/10] w-full bg-[#0F172A] text-white p-5 flex flex-col justify-between overflow-hidden">
          <div className="flex items-center justify-between text-[11px]">
            <span className="font-semibold text-white">{concept.fictionalBrand}</span>
            <span className="font-mono-tech text-slate-400 tabular-nums">{concept.orderNumber}</span>
          </div>
          <div className="space-y-2 border border-white/10 bg-white/5 rounded p-3">
            <div className="flex justify-between text-[10px]">
              <span className="text-slate-400">Mandate</span>
              <span className="text-slate-100">Multi-Family</span>
            </div>
            <div className="flex justify-between text-[10px]">
              <span className="text-slate-400">Capital Band</span>
              <span className="font-mono-tech text-slate-100 tabular-nums">$1.5M – $3.0M</span>
            </div>
            <div className="flex justify-between text-[10px]">
              <span className="text-slate-400">Tax / Finance</span>
              <span className="text-amber-300">Human Advisor</span>
            </div>
          </div>
          <div className="text-[10px] text-slate-400 border-t border-white/10 pt-2">
            Acquisition brief &amp; handover rules
          </div>
        </div>
      );

    default:
      return (
        <div className="aspect-[16/10] w-full bg-[#F1F5F9] p-5 flex flex-col justify-between border-b border-[#E2E8F0]">
          <div className="flex items-center justify-between text-[11px] text-[#0F172A]">
            <span className="font-semibold">{concept.fictionalBrand}</span>
            <span className="font-mono-tech text-[#64748B] tabular-nums">{concept.orderNumber}</span>
          </div>
          <div className="space-y-1.5">
            <div className="text-[14px] font-semibold text-[#0F172A]">{concept.industry}</div>
            <p className="text-[11px] text-[#475569] line-clamp-2">{concept.subtitle}</p>
          </div>
          <div className="text-[10px] text-[#64748B] border-t border-[#CBD5E1] pt-2">
            Interactive workflow prototype
          </div>
        </div>
      );
  }
}
