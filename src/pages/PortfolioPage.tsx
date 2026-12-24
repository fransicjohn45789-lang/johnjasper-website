import { useState } from 'react';
import type { PageRoute, PortfolioCategory } from '../types/site';
import { PORTFOLIO_CONCEPTS } from '../data/portfolioData';
import { ConceptCard } from '../components/ConceptCard';

interface PortfolioPageProps {
  onNavigate: (route: PageRoute) => void;
  onOpenProject: (slug: string) => void;
}

const CATEGORIES: PortfolioCategory[] = [
  'All',
  'Real Estate',
  'Websites',
  'Automation & AI',
  'CRM & Operations',
  'Media & Social',
  'Other Industries',
];

export function PortfolioPage({ onNavigate, onOpenProject }: PortfolioPageProps) {
  const [category, setCategory] = useState<PortfolioCategory>('All');

  const filtered =
    category === 'All'
      ? PORTFOLIO_CONCEPTS
      : PORTFOLIO_CONCEPTS.filter((c) => c.categories.includes(category));

  return (
    <div className="animate-settle">
      <section className="bg-white border-b border-[#E2E8F0]">
        <div className="max-w-[1280px] mx-auto px-5 sm:px-8 py-14 lg:py-16 space-y-5">
          <div className="text-[13px] font-medium text-[#1E3A8A]">Portfolio</div>
          <h1 className="text-[clamp(2rem,3.4vw,3rem)] font-bold tracking-tight text-[#0F172A]">
            Interactive concept builds
          </h1>
          <p className="text-[16px] text-[#475569] leading-relaxed max-w-2xl">
            Explore 12 dedicated real estate concept builds plus supporting cross-industry demos.
            Every demonstration is independently designed using fictional data — no invented client
            projects, revenue, or performance claims.
          </p>
          <button
            type="button"
            onClick={() => onNavigate('real-estate')}
            className="text-[14px] font-medium text-[#1E3A8A] underline underline-offset-4 hover:text-[#0F172A] cursor-pointer"
          >
            Jump to full Real Estate Solutions page
          </button>
        </div>
      </section>

      <section className="bg-[#F8FAFC]">
        <div className="max-w-[1280px] mx-auto px-5 sm:px-8 py-12 lg:py-16 space-y-8">
          <div className="flex flex-wrap items-center gap-2">
            {CATEGORIES.map((cat) => {
              const active = category === cat;
              const count =
                cat === 'All'
                  ? PORTFOLIO_CONCEPTS.length
                  : PORTFOLIO_CONCEPTS.filter((c) => c.categories.includes(cat)).length;
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setCategory(cat)}
                  className={`px-3.5 py-2 text-[13px] font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer tabular-nums ${
                    active
                      ? 'bg-[#0F172A] text-white'
                      : 'bg-white text-[#475569] border border-[#E2E8F0] hover:text-[#0F172A]'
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
