import type { PortfolioConcept } from '../../types/site';
import { ASSETS } from '../../data/assets';
import { ImageWithFallback } from '../ImageWithFallback';

interface ConceptThumbnailProps {
  concept: PortfolioConcept;
}

export function ConceptThumbnail({ concept }: ConceptThumbnailProps) {
  if (concept.imageKey) {
    return (
      <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#171A18]">
        <ImageWithFallback
          src={ASSETS[concept.imageKey]}
          alt={`${concept.fictionalBrand} — ${concept.title}`}
          fallbackTitle={concept.fictionalBrand}
          className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/65 via-black/10 to-transparent" />
        <div className="absolute bottom-3 left-4 right-4 flex items-end justify-between text-white">
          <span className="text-[12px] font-medium opacity-95 truncate pr-2">
            {concept.fictionalBrand}
          </span>
          <span className="font-mono-tech text-[11px] opacity-85 tabular-nums shrink-0">
            {concept.orderNumber}
          </span>
        </div>
      </div>
    );
  }

  // Distinct category-tailored UI miniature thumbnails
  switch (concept.primaryCategory) {
    case 'AI Agents & Receptionists':
      return (
        <div className="aspect-[16/10] w-full bg-[#171A18] text-white p-5 flex flex-col justify-between">
          <div className="flex items-center justify-between text-[11px] text-white/60">
            <span className="font-medium text-white truncate pr-2">{concept.fictionalBrand}</span>
            <span className="font-mono-tech tabular-nums shrink-0">{concept.orderNumber}</span>
          </div>
          <div className="space-y-2 my-2">
            <div className="bg-white/10 rounded px-3 py-1.5 text-[11px] text-white/85 max-w-[85%] truncate">
              {concept.demoConfig?.chatPrompts?.[0]?.customer || 'Incoming customer enquiry'}
            </div>
            <div className="bg-[#14532D] rounded px-3 py-1.5 text-[11px] text-white ml-auto max-w-[85%] truncate">
              {concept.demoConfig?.secondaryMetricValue || 'Human handover ready'}
            </div>
          </div>
          <div className="text-[10px] text-white/55 border-t border-white/10 pt-2">
            {concept.industry} · Assistant flow
          </div>
        </div>
      );

    case 'Business Automation & CRM':
      return (
        <div className="aspect-[16/10] w-full bg-[#EFF4F1] p-5 flex flex-col justify-between border-b border-[#D4DFD8]">
          <div className="flex items-center justify-between text-[11px] text-[#0F3D25]">
            <span className="font-semibold truncate pr-2">{concept.fictionalBrand}</span>
            <span className="font-mono-tech tabular-nums shrink-0">{concept.orderNumber}</span>
          </div>
          <div className="grid grid-cols-3 gap-1.5 my-2">
            {['Intake', 'Process', 'Handover'].map((st, idx) => (
              <div key={st} className="bg-white border border-[#D4DFD8] rounded p-2 text-center">
                <div className="text-[9px] font-mono-tech text-[#68706A]">0{idx + 1}</div>
                <div className="text-[10px] font-semibold text-[#171A18] mt-0.5">{st}</div>
              </div>
            ))}
          </div>
          <div className="text-[10px] text-[#14532D] border-t border-[#D4DFD8] pt-2">
            {concept.demoConfig?.primaryMetricValue || 'Connected workflow'}
          </div>
        </div>
      );

    case 'Website Development':
      return (
        <div className="aspect-[16/10] w-full bg-[#FAF9F6] p-5 flex flex-col justify-between border-b border-[#E5E3DC]">
          <div className="flex items-center justify-between text-[11px] text-[#171A18]">
            <span className="font-semibold truncate pr-2">{concept.fictionalBrand}</span>
            <span className="font-mono-tech text-[#68706A] tabular-nums shrink-0">{concept.orderNumber}</span>
          </div>
          <div className="bg-white border border-[#E5E3DC] rounded p-3 space-y-2">
            <div className="flex gap-1.5">
              {(concept.demoConfig?.navItems ?? ['Home', 'Services', 'Contact']).slice(0, 3).map((n) => (
                <span key={n} className="text-[9px] text-[#68706A]">{n}</span>
              ))}
            </div>
            <div className="h-2 bg-[#14532D]/80 rounded w-3/5" />
            <div className="h-1.5 bg-[#E5E3DC] rounded w-4/5" />
          </div>
          <div className="text-[10px] text-[#68706A] border-t border-[#E5E3DC] pt-2">
            {concept.industry} · Responsive website
          </div>
        </div>
      );

    case 'Shopify & Ecommerce':
      return (
        <div className="aspect-[16/10] w-full bg-white p-5 flex flex-col justify-between border-b border-[#E5E3DC]">
          <div className="flex items-center justify-between text-[11px] text-[#0F3D25]">
            <span className="font-semibold truncate pr-2">{concept.fictionalBrand}</span>
            <span className="font-mono-tech text-[#68706A] tabular-nums shrink-0">{concept.orderNumber}</span>
          </div>
          <div className="grid grid-cols-3 gap-2 my-2">
            {(concept.demoConfig?.products ?? []).slice(0, 3).map((p) => (
              <div key={p.sku} className="bg-[#FAF9F6] border border-[#E5E3DC] rounded p-2">
                <div className="h-6 bg-[#EFF4F1] rounded mb-1.5" />
                <div className="text-[9px] font-medium text-[#171A18] truncate">{p.sku}</div>
                <div className="text-[9px] font-mono-tech text-[#14532D]">${p.price}</div>
              </div>
            ))}
          </div>
          <div className="text-[10px] text-[#68706A] border-t border-[#E5E3DC] pt-2">
            Shopify storefront &amp; email flow
          </div>
        </div>
      );

    case 'Social Media Automation':
      return (
        <div className="aspect-[16/10] w-full bg-[#F4F6F4] p-5 flex flex-col justify-between border-b border-[#D4DFD8]">
          <div className="flex items-center justify-between text-[11px] text-[#0F3D25]">
            <span className="font-semibold truncate pr-2">{concept.fictionalBrand}</span>
            <span className="font-mono-tech tabular-nums shrink-0">{concept.orderNumber}</span>
          </div>
          <div className="grid grid-cols-2 gap-1.5 my-2">
            {['Instagram', 'TikTok', 'Facebook', 'YouTube'].map((ch, i) => (
              <div key={ch} className="bg-white border border-[#D4DFD8] rounded p-2">
                <div className="text-[10px] font-semibold text-[#171A18]">{ch}</div>
                <div className="text-[9px] text-[#14532D]">{i === 0 ? 'Approved' : 'In Review'}</div>
              </div>
            ))}
          </div>
          <div className="text-[10px] text-[#4A524C] border-t border-[#D4DFD8] pt-2">
            Multi-platform review queue
          </div>
        </div>
      );

    case 'AI Video':
      return (
        <div className="aspect-[16/10] w-full bg-[#171A18] text-white p-5 flex flex-col justify-between">
          <div className="flex items-center justify-between text-[11px] text-white/70">
            <span className="font-semibold text-white truncate pr-2">{concept.fictionalBrand}</span>
            <span className="font-mono-tech tabular-nums shrink-0">{concept.orderNumber}</span>
          </div>
          <div className="space-y-1.5">
            <div className="h-1 bg-white/20 rounded overflow-hidden">
              <div className="h-full w-2/3 bg-emerald-400" />
            </div>
            <div className="text-[11px] text-white/80">
              {concept.demoConfig?.primaryMetricValue || 'Storyboard'} · 16:9 &amp; 9:16 cuts
            </div>
          </div>
          <div className="text-[10px] text-white/55 border-t border-white/10 pt-2">
            Video production storyboard
          </div>
        </div>
      );

    default:
      // Real Estate software-only concepts (no imageKey)
      return (
        <div className="aspect-[16/10] w-full bg-[#EFF4F1] p-5 flex flex-col justify-between border-b border-[#D4DFD8]">
          <div className="flex items-center justify-between text-[11px] text-[#0F3D25]">
            <span className="font-semibold truncate pr-2">{concept.fictionalBrand}</span>
            <span className="font-mono-tech tabular-nums shrink-0">{concept.orderNumber}</span>
          </div>
          <div className="bg-white border border-[#D4DFD8] rounded p-3 space-y-1.5">
            <div className="text-[11px] font-semibold text-[#171A18]">{concept.realEstateGroup || concept.industry}</div>
            <div className="text-[10px] text-[#4A524C] line-clamp-2">{concept.subtitle}</div>
          </div>
          <div className="text-[10px] text-[#14532D] border-t border-[#D4DFD8] pt-2">
            Interactive real estate system
          </div>
        </div>
      );
  }
}
