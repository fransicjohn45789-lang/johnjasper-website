import { useState } from 'react';
import type { PageRoute, PortfolioCategory } from '../types/site';
import {
  getCategoryCount,
  PORTFOLIO_CATEGORIES,
  PORTFOLIO_CONCEPTS,
} from '../data/portfolioData';
import { ConceptCard } from '../components/ConceptCard';

interface PortfolioPageProps {
  onNavigate: (route: PageRoute) => void;
  onOpenProject: (slug: string) => void;
}

export function PortfolioPage({ onNavigate, onOpenProject }: PortfolioPageProps) {
  const [category, setCategory] = useState<PortfolioCategory>('All');

  const filtered =
    category === 'All'
      ? PORTFOLIO_CONCEPTS
      : PORTFOLIO_CONCEPTS.filter((c) => c.categories.includes(category));

  return (
    <div className="animate-settle">
      <section className="bg-white border-b border-[#E5E3DC]">
        <div className="max-w-[1280px] mx-auto px-5 sm:px-8 py-14 lg:py-16 space-y-4">
          <div className="text-[13px] font-medium text-[#14532D]">
            Portfolio · {PORTFOLIO_CONCEPTS.length} Published Concept Builds
          </div>
          <h1 className="text-[clamp(2rem,3.4vw,3rem)] font-bold tracking-tight text-[#171A18]">
            Original interactive concept builds
          </h1>
          <p className="text-[16px] text-[#4A524C] leading-relaxed max-w-2xl">
            Every published concept below includes a working preview and supporting artifacts using
            realistic fictional business data. Project counts update dynamically from the published
            catalogue.
          </p>
          <button
            type="button"
            onClick={() => onNavigate('real-estate')}
            className="text-[14px] font-medium text-[#14532D] underline underline-offset-4 hover:text-[#171A18] cursor-pointer"
          >
            Jump to dedicated Real Estate Solutions page
          </button>
        </div>
      </section>

      <section className="bg-[#FAF9F6]">
        <div className="max-w-[1280px] mx-auto px-5 sm:px-8 py-12 lg:py-16 space-y-8">
          <div className="flex flex-wrap items-center gap-2">
            {PORTFOLIO_CATEGORIES.map((cat) => {
              const active = category === cat;
              const count = getCategoryCount(cat);
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setCategory(cat)}
                  className={`px-3.5 py-2 text-[13px] font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer tabular-nums ${
                    active
                      ? 'bg-[#14532D] text-white'
                      : 'bg-white text-[#4A524C] border border-[#E5E3DC] hover:text-[#171A18]'
                  }`}
                >
                  {cat} ({count})
                </button>
              );
            })}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filtered.map((concept) => (
              <ConceptCard
                key={concept.slug}
                concept={concept}
                onOpen={onOpenProject}
              />
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
