import { Film, PlayCircle } from 'lucide-react';
import type { PortfolioConcept } from '../../types/site';
import { ASSETS } from '../../data/assets';
import { ImageWithFallback } from '../ImageWithFallback';

interface ConceptThumbnailProps {
  concept: PortfolioConcept;
}

export function ConceptThumbnail({ concept }: ConceptThumbnailProps) {
  // 1. Real uploaded technical screenshot (n8n workflow evidence)
  if (concept.evidenceImages && concept.evidenceImages.length > 0) {
    const primary = concept.evidenceImages[0];
    return (
      <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#111412] border-b border-[#E2E5E1]">
        <img
          src={primary.src}
          alt={primary.alt}
          loading="lazy"
          className="w-full h-full object-contain p-1.5 transition-transform duration-300 ease-out group-hover:scale-[1.02]"
        />
        <div className="absolute bottom-2 right-2 px-2 py-0.5 rounded bg-[#202723]/90 text-[#FAFAF7] text-[10px] font-mono-tech border border-white/15">
          {concept.evidenceImages.length > 1 ? `${concept.evidenceImages.length} screenshots` : 'Actual screenshot'}
        </div>
      </div>
    );
  }

  // 2. Real playable MP4 video poster (strictly no distortion/cropping of portrait frame)
  if (concept.videoAsset) {
    const isPortrait = concept.videoAsset.orientation === 'portrait';
    return (
      <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#0E1210] border-b border-[#E2E5E1] flex items-center justify-center">
        <img
          src={concept.videoAsset.poster}
          alt={concept.videoAsset.alt}
          loading="lazy"
          className={
            isPortrait
              ? 'h-full w-auto max-w-full object-contain transition-transform duration-300 ease-out group-hover:scale-[1.02]'
              : 'w-full h-full object-cover transition-transform duration-300 ease-out group-hover:scale-[1.02]'
          }
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent" />
        <div className="absolute bottom-2.5 left-3 right-3 flex items-center justify-between text-white">
          <span className="inline-flex items-center gap-1.5 text-[11px] font-semibold">
            <PlayCircle className="w-4 h-4 text-[#EDF3EF]" />
            Playable MP4
          </span>
          <span className="font-mono-tech text-[11px] bg-black/60 px-1.5 py-0.5 rounded tabular-nums">
            {concept.videoAsset.durationLabel}
          </span>
        </div>
      </div>
    );
  }

  // 3. Photography-backed concept card (real estate, clinics, shopify)
  if (concept.imageKey) {
    return (
      <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#202723]">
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

  // 4. Clean category-tailored UI miniature thumbnails
  switch (concept.primaryCategory) {
    case 'AI and Automation':
      if (concept.demoType === 'agent-desk' || concept.demoType === 'ai-receptionist' || concept.demoType === 'whatsapp-hub') {
        return (
          <div className="aspect-[16/10] w-full bg-[#202723] text-white p-5 flex flex-col justify-between">
            <div className="flex items-center justify-between text-[11px] text-white/65">
              <span className="font-medium text-white truncate pr-2">{concept.fictionalBrand}</span>
              <span className="font-mono-tech tabular-nums shrink-0">{concept.orderNumber}</span>
            </div>
            <div className="space-y-2 my-2">
              <div className="bg-white/10 rounded px-3 py-1.5 text-[11px] text-white/85 max-w-[85%] truncate">
                {concept.demoConfig?.chatPrompts?.[0]?.customer || 'Incoming customer enquiry'}
              </div>
              <div className="bg-[#154B35] rounded px-3 py-1.5 text-[11px] text-white ml-auto max-w-[85%] truncate">
                {concept.demoConfig?.secondaryMetricValue || 'Human handover ready'}
              </div>
            </div>
            <div className="text-[10px] text-white/60 border-t border-white/10 pt-2">
              {concept.industry} · Assistant workflow
            </div>
          </div>
        );
      }
      if (concept.demoType === 'social-calendar' || concept.demoType === 'social-publishing') {
        return (
          <div className="aspect-[16/10] w-full bg-[#EDF3EF] p-5 flex flex-col justify-between border-b border-[#D4E2D9]">
            <div className="flex items-center justify-between text-[11px] text-[#103C2B]">
              <span className="font-semibold truncate pr-2">{concept.fictionalBrand}</span>
              <span className="font-mono-tech tabular-nums shrink-0">{concept.orderNumber}</span>
            </div>
            <div className="grid grid-cols-2 gap-1.5 my-2">
              {['Instagram', 'TikTok', 'Facebook', 'YouTube'].map((ch, i) => (
                <div key={ch} className="bg-white border border-[#D4E2D9] rounded p-2">
                  <div className="text-[10px] font-semibold text-[#202723]">{ch}</div>
                  <div className="text-[9px] text-[#154B35]">{i === 0 ? 'Approved' : 'In Review'}</div>
                </div>
              ))}
            </div>
            <div className="text-[10px] text-[#4A544E] border-t border-[#D4E2D9] pt-2">
              Multi-platform publishing queue
            </div>
          </div>
        );
      }
      return (
        <div className="aspect-[16/10] w-full bg-[#EDF3EF] p-5 flex flex-col justify-between border-b border-[#D4E2D9]">
          <div className="flex items-center justify-between text-[11px] text-[#103C2B]">
            <span className="font-semibold truncate pr-2">{concept.fictionalBrand}</span>
            <span className="font-mono-tech tabular-nums shrink-0">{concept.orderNumber}</span>
          </div>
          <div className="grid grid-cols-3 gap-1.5 my-2">
            {['Intake', 'Process', 'Handover'].map((st, idx) => (
              <div key={st} className="bg-white border border-[#D4E2D9] rounded p-2 text-center">
                <div className="text-[9px] font-mono-tech text-[#647068]">0{idx + 1}</div>
                <div className="text-[10px] font-semibold text-[#202723] mt-0.5">{st}</div>
              </div>
            ))}
          </div>
          <div className="text-[10px] text-[#154B35] border-t border-[#D4E2D9] pt-2">
            {concept.demoConfig?.primaryMetricValue || 'Connected workflow'}
          </div>
        </div>
      );

    case 'Websites':
      return (
        <div className="aspect-[16/10] w-full bg-[#FAFAF7] p-5 flex flex-col justify-between border-b border-[#E2E5E1]">
          <div className="flex items-center justify-between text-[11px] text-[#202723]">
            <span className="font-semibold truncate pr-2">{concept.fictionalBrand}</span>
            <span className="font-mono-tech text-[#647068] tabular-nums shrink-0">{concept.orderNumber}</span>
          </div>
          <div className="bg-white border border-[#E2E5E1] rounded p-3 space-y-2">
            <div className="flex gap-1.5">
              {(concept.demoConfig?.navItems ?? ['Home', 'Services', 'Contact']).slice(0, 3).map((n) => (
                <span key={n} className="text-[9px] text-[#647068]">{n}</span>
              ))}
            </div>
            <div className="h-2 bg-[#154B35]/85 rounded w-3/5" />
            <div className="h-1.5 bg-[#E2E5E1] rounded w-4/5" />
          </div>
          <div className="text-[10px] text-[#647068] border-t border-[#E2E5E1] pt-2">
            {concept.industry} · Responsive website
          </div>
        </div>
      );

    case 'Shopify':
      return (
        <div className="aspect-[16/10] w-full bg-white p-5 flex flex-col justify-between border-b border-[#E2E5E1]">
          <div className="flex items-center justify-between text-[11px] text-[#103C2B]">
            <span className="font-semibold truncate pr-2">{concept.fictionalBrand}</span>
            <span className="font-mono-tech text-[#647068] tabular-nums shrink-0">{concept.orderNumber}</span>
          </div>
          <div className="grid grid-cols-3 gap-2 my-2">
            {(concept.demoConfig?.products ?? []).slice(0, 3).map((p) => (
              <div key={p.sku} className="bg-[#FAFAF7] border border-[#E2E5E1] rounded p-2">
                <div className="h-6 bg-[#EDF3EF] rounded mb-1.5" />
                <div className="text-[9px] font-medium text-[#202723] truncate">{p.sku}</div>
                <div className="text-[9px] font-mono-tech text-[#154B35]">${p.price}</div>
              </div>
            ))}
          </div>
          <div className="text-[10px] text-[#647068] border-t border-[#E2E5E1] pt-2">
            Shopify storefront &amp; automation
          </div>
        </div>
      );

    case 'AI Video':
    default:
      // Honest storyboard card (no fake play button!)
      return (
        <div className="aspect-[16/10] w-full bg-[#202723] text-white p-5 flex flex-col justify-between">
          <div className="flex items-center justify-between text-[11px] text-white/70">
            <span className="font-semibold text-white truncate pr-2">{concept.fictionalBrand}</span>
            <span className="font-mono-tech tabular-nums shrink-0">{concept.orderNumber}</span>
          </div>
          <div className="flex items-start gap-2.5">
            <Film className="w-5 h-5 text-[#EDF3EF]/80 shrink-0 mt-0.5" />
            <div className="space-y-1">
              <div className="text-[12px] font-medium text-white/95">
                {concept.demoConfig?.primaryMetricValue || 'Script & Storyboard'}
              </div>
              <div className="text-[10px] text-white/60">
                Video file pending final render / upload
              </div>
            </div>
          </div>
          <div className="text-[10px] text-white/55 border-t border-white/10 pt-2">
            Video storyboard · No placeholder playback
          </div>
        </div>
      );
  }
}
