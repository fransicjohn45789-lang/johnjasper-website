import { ArrowUpRight } from 'lucide-react';
import type { PortfolioConcept } from '../types/site';
import { ConceptThumbnail } from './concepts/ConceptThumbnails';

interface ConceptCardProps {
  concept: PortfolioConcept;
  onOpen: (slug: string) => void;
}

export function ConceptCard({ concept, onOpen }: ConceptCardProps) {
  return (
    <button
      type="button"
      onClick={() => onOpen(concept.slug)}
      className={`group text-left bg-white border rounded-xl overflow-hidden transition-colors flex flex-col h-full cursor-pointer ${
        concept.isRealEvidence
          ? 'border-[#154B35]/40 hover:border-[#154B35]'
          : 'border-[#E2E5E1] hover:border-[#154B35]'
      }`}
    >
      <ConceptThumbnail concept={concept} />

      <div className="p-5 flex-1 flex flex-col justify-between gap-4">
        <div className="space-y-2">
          <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5 text-[12px] text-[#647068]">
            <span className={concept.isRealEvidence ? 'font-semibold text-[#154B35]' : ''}>
              {concept.primaryCategory}
            </span>
            <span aria-hidden="true">·</span>
            <span>{concept.label}</span>
          </div>

          <h3 className="text-[16px] font-semibold text-[#202723] leading-snug group-hover:text-[#154B35] transition-colors">
            {concept.title}
          </h3>

          <p className="text-[13px] text-[#4A544E] leading-relaxed">
            {concept.subtitle}
          </p>

          {concept.technologies && concept.technologies.length > 0 && (
            <p className="text-[11px] font-mono-tech text-[#647068] pt-1">
              {concept.technologies.slice(0, 4).join(' · ')}
            </p>
          )}
        </div>

        <div className="pt-3 border-t border-[#E2E5E1] flex items-center justify-between text-[13px] font-semibold text-[#154B35]">
          <span>View Project</span>
          <ArrowUpRight className="w-4 h-4 text-[#154B35] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
        </div>
      </div>
    </button>
  );
}
