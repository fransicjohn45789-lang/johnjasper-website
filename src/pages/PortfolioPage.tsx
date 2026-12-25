import { useMemo, useState } from 'react';
import type { PageRoute, PortfolioCategory } from '../types/site';
import {
  getCategoryCount,
  PORTFOLIO_CATEGORIES,
  PORTFOLIO_CONCEPTS,
  PORTFOLIO_INDUSTRY_FILTERS,
} from '../data/portfolioData';
import { ConceptCard } from '../components/ConceptCard';

interface PortfolioPageProps {
  onNavigate: (route: PageRoute) => void;
  onOpenProject: (slug: string) => void;
}

export function PortfolioPage({ onNavigate, onOpenProject }: PortfolioPageProps) {
  const [selectedCategory, setSelectedCategory] = useState<PortfolioCategory>('All');
  const [selectedIndustry, setSelectedIndustry] = useState<string>('All Industries');
  const [evidenceOnly, setEvidenceOnly] = useState(false);

  const filtered = useMemo(() => {
    return PORTFOLIO_CONCEPTS.filter((c) => {
      if (selectedCategory !== 'All' && !c.categories.includes(selectedCategory)) {
        return false;
      }
      if (selectedIndustry !== 'All Industries') {
        const matchesIndustry =
          c.industryTags?.includes(selectedIndustry) ||
          c.industry.toLowerCase().includes(selectedIndustry.toLowerCase());
        if (!matchesIndustry) return false;
      }
      if (evidenceOnly && !c.isRealEvidence) {
        return false;
      }
      return true;
    });
  }, [selectedCategory, selectedIndustry, evidenceOnly]);

  const realEvidenceCount = PORTFOLIO_CONCEPTS.filter((c) => c.isRealEvidence).length;

  return (
    <div className="animate-settle bg-[#FAFAF7]">
      <section className="max-w-[1280px] mx-auto px-5 sm:px-8 pt-14 pb-10 border-b border-[#E2E5E1]">
        <div className="max-w-3xl space-y-4">
          <div className="text-[12px] font-semibold uppercase tracking-[0.06em] text-[#154B35]">
            Technical Portfolio &amp; Concept Builds
          </div>
          <h1 className="text-[34px] sm:text-[44px] font-extrabold tracking-[-0.025em] leading-[1.1] text-[#202723]">
            {PORTFOLIO_CONCEPTS.length} distinct projects across automation, websites, Shopify, and AI video.
          </h1>
          <p className="text-[16px] text-[#4A544E] leading-relaxed">
            Genuine uploaded workflow screenshots and playable MP4 technical references appear first,
            followed by clearly labeled interactive concept builds. The two playable MP4 video
            demonstrations appear under both AI and Automation and AI Video.
          </p>
        </div>

        {/* Category Filter Tabs */}
        <div className="mt-8 flex flex-wrap gap-2" role="tablist" aria-label="Filter projects by category">
          {PORTFOLIO_CATEGORIES.map((cat) => {
            const active = selectedCategory === cat;
            const count = getCategoryCount(cat);
            return (
              <button
                key={cat}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setSelectedCategory(cat)}
                className={`px-4 py-2 text-[13px] font-semibold rounded-md border transition-colors cursor-pointer ${
                  active
                    ? 'bg-[#154B35] text-[#FAFAF7] border-[#154B35]'
                    : 'bg-white text-[#202723] border-[#E2E5E1] hover:border-[#154B35]'
                }`}
              >
                {cat === 'All' ? 'All Projects' : cat}{' '}
                <span className={`font-mono-tech text-[11px] ml-1 ${active ? 'text-[#EDF3EF]' : 'text-[#647068]'}`}>
                  ({count})
                </span>
              </button>
            );
          })}
        </div>

        {/* Industry Filter + Evidence Toggle */}
        <div className="mt-4 flex flex-wrap items-center justify-between gap-4 pt-4 border-t border-[#E2E5E1]/80">
          <div className="flex flex-wrap items-center gap-3">
            <label htmlFor="industry-filter" className="text-[13px] font-medium text-[#4A544E]">
              Industry:
            </label>
            <select
              id="industry-filter"
              value={selectedIndustry}
              onChange={(e) => setSelectedIndustry(e.target.value)}
              className="px-3 py-2 text-[13px] bg-white border border-[#E2E5E1] rounded-md text-[#202723] focus:border-[#154B35] cursor-pointer"
            >
              {PORTFOLIO_INDUSTRY_FILTERS.map((ind) => (
                <option key={ind} value={ind}>
                  {ind}
                </option>
              ))}
            </select>

            <button
              type="button"
              onClick={() => setEvidenceOnly((prev) => !prev)}
              className={`px-3 py-2 text-[12px] font-semibold rounded-md border transition-colors cursor-pointer ${
                evidenceOnly
                  ? 'bg-[#EDF3EF] border-[#154B35] text-[#103C2B]'
                  : 'bg-white border-[#E2E5E1] text-[#4A544E] hover:border-[#154B35]'
              }`}
            >
              Uploaded media only ({realEvidenceCount})
            </button>
          </div>

          <div className="text-[13px] text-[#647068] tabular-nums">
            Showing <strong className="text-[#202723]">{filtered.length}</strong> of{' '}
            {PORTFOLIO_CONCEPTS.length} projects
          </div>
        </div>
      </section>

      <section className="max-w-[1280px] mx-auto px-5 sm:px-8 py-12">
        {filtered.length === 0 ? (
          <div className="bg-white border border-[#E2E5E1] rounded-xl p-10 text-center space-y-4">
            <p className="text-[15px] text-[#4A544E]">
              No projects match the selected filters right now.
            </p>
            <button
              type="button"
              onClick={() => {
                setSelectedCategory('All');
                setSelectedIndustry('All Industries');
                setEvidenceOnly(false);
              }}
              className="px-4 py-2 text-[13px] font-semibold bg-[#154B35] text-[#FAFAF7] rounded-md cursor-pointer"
            >
              Reset filters
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filtered.map((concept) => (
              <ConceptCard
                key={concept.slug}
                concept={concept}
                onOpen={onOpenProject}
              />
            ))}
          </div>
        )}
      </section>

      {/* Bottom CTA */}
      <section className="max-w-[1280px] mx-auto px-5 sm:px-8 pb-20">
        <div className="bg-[#EDF3EF] border border-[#D4E2D9] rounded-2xl p-8 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-6">
          <div className="space-y-1">
            <h2 className="text-[20px] font-bold text-[#103C2B]">
              Have a specific workflow, store, or website in mind?
            </h2>
            <p className="text-[14px] text-[#4A544E]">
              Send a concise project brief by email and we will discuss practical next steps.
            </p>
          </div>
          <button
            type="button"
            onClick={() => onNavigate('contact')}
            className="px-5 py-2.5 bg-[#154B35] hover:bg-[#103C2B] text-[#FAFAF7] text-[14px] font-semibold rounded-md transition-colors cursor-pointer shrink-0"
          >
            Discuss Your Project
          </button>
        </div>
      </section>
    </div>
  );
}
