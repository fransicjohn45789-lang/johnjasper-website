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
      className="group text-left bg-white border border-[#E2E8F0] rounded-xl overflow-hidden hover:border-[#0F172A]/40 transition-colors flex flex-col h-full cursor-pointer"
    >
      <ConceptThumbnail concept={concept} />

      <div className="p-5 flex-1 flex flex-col justify-between gap-4">
        <div className="space-y-2">
          {/* Quiet unboxed metadata line — zero pills */}
          <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5 text-[12px] text-[#64748B]">
            <span>{concept.industry}</span>
            <span aria-hidden="true">·</span>
            <span>{concept.label}</span>
          </div>

          <h3 className="text-[17px] font-semibold text-[#0F172A] leading-snug group-hover:text-[#1E3A8A] transition-colors">
            {concept.title}
          </h3>

          <p className="text-[14px] text-[#475569] leading-relaxed">
            {concept.subtitle}
          </p>
        </div>

        <div className="pt-3 border-t border-[#F1F5F9] flex items-center justify-between text-[13px] font-medium text-[#0F172A]">
          <span>Open interactive concept</span>
          <ArrowUpRight className="w-4 h-4 text-[#64748B] group-hover:text-[#1E3A8A] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
        </div>
      </div>
    </button>
  );
}
