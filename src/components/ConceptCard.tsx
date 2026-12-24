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
      className="group text-left bg-white border border-[#E5E3DC] rounded-xl overflow-hidden hover:border-[#14532D] transition-colors flex flex-col h-full cursor-pointer"
    >
      <ConceptThumbnail concept={concept} />

      <div className="p-5 flex-1 flex flex-col justify-between gap-4">
        <div className="space-y-2">
          <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5 text-[12px] text-[#68706A]">
            <span>{concept.primaryCategory}</span>
            <span aria-hidden="true">·</span>
            <span>{concept.label}</span>
          </div>

          <h3 className="text-[16px] font-semibold text-[#171A18] leading-snug group-hover:text-[#14532D] transition-colors">
            {concept.title}
          </h3>

          <p className="text-[13px] text-[#4A524C] leading-relaxed">
            {concept.subtitle}
          </p>
        </div>

        <div className="pt-3 border-t border-[#E5E3DC]/70 flex items-center justify-between text-[13px] font-medium text-[#171A18]">
          <span>Open concept preview</span>
          <ArrowUpRight className="w-4 h-4 text-[#68706A] group-hover:text-[#14532D] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
        </div>
      </div>
    </button>
  );
}
