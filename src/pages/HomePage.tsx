import { useState } from 'react';
import { ArrowRight } from 'lucide-react';
import type { PageRoute, PortfolioCategory } from '../types/site';
import { ASSETS, CONTACT_EMAIL } from '../data/assets';
import { INDUSTRIES } from '../data/industriesData';
import { PORTFOLIO_CONCEPTS } from '../data/portfolioData';
import { ImageWithFallback } from '../components/ImageWithFallback';
import { ConceptCard } from '../components/ConceptCard';

interface HomePageProps {
  onNavigate: (route: PageRoute) => void;
  onOpenProject: (slug: string) => void;
}

const HOME_FILTERS: PortfolioCategory[] = [
  'All',
  'Real Estate',
  'Websites',
  'Automation & AI',
  'CRM & Operations',
  'Media & Social',
  'Other Industries',
];

export function HomePage({ onNavigate, onOpenProject }: HomePageProps) {
  const [filter, setFilter] = useState<PortfolioCategory>('All');

  const visibleConcepts =
    filter === 'All'
      ? PORTFOLIO_CONCEPTS.filter((c) => c.featuredOnHome).slice(0, 6)
      : PORTFOLIO_CONCEPTS.filter((c) => c.categories.includes(filter)).slice(0, 6);

  return (
    <div className="animate-settle">
      {/* HERO */}
      <section className="bg-white border-b border-[#E2E8F0]">
        <div className="max-w-[1280px] mx-auto px-5 sm:px-8 py-14 lg:py-20">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
            <div className="lg:col-span-6 flex flex-col justify-center space-y-6">
              <div className="text-[13px] font-medium text-[#1E3A8A]">
                AI, Automation &amp; Web Development Studio
              </div>
              <h1 className="text-[clamp(2.2rem,3.8vw,3.55rem)] font-bold leading-[1.08] tracking-tight text-[#0F172A]">
                Practical websites and automation built for real enquiries.
              </h1>
              <p className="text-[16px] sm:text-[17px] text-[#475569] leading-relaxed max-w-[54ch]">
                JOHN JASPER builds clear business websites, enquiry capture workflows, CRM
                connections, and practical AI systems — with dedicated focus on real estate teams
                and service businesses.
              </p>

              <div className="flex flex-wrap items-center gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => onNavigate('real-estate')}
                  className="inline-flex items-center gap-2 px-5 py-3 text-[14px] font-semibold bg-[#0F172A] text-white hover:bg-[#1E3A8A] rounded-md transition-colors cursor-pointer whitespace-nowrap"
                >
                  Explore Real Estate Solutions
                  <ArrowRight className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={() => onNavigate('portfolio')}
                  className="inline-flex items-center px-5 py-3 text-[14px] font-medium text-[#0F172A] border border-[#CBD5E1] hover:border-[#0F172A] rounded-md transition-colors cursor-pointer whitespace-nowrap"
                >
                  View Portfolio
                </button>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="h-full min-h-[300px] aspect-[16/10] lg:aspect-auto rounded-xl overflow-hidden bg-[#0B1117]">
                <ImageWithFallback
                  src={ASSETS.developerWaterfront}
                  alt="Waterfront architectural residential development at twilight"
                  fallbackTitle="JOHN JASPER Studio"
                />
              </div>
            </div>
          </div>

          {/* Grounded Studio Principles Strip */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 mt-12 pt-8 border-t border-[#E2E8F0]">
            <div>
              <div className="text-[14px] font-semibold text-[#0F172A]">Honest concept demos</div>
              <p className="text-[13px] text-[#475569] mt-1 leading-relaxed">
                Independent demonstrations use fictional data and are clearly labelled — never
                fabricated client results.
              </p>
            </div>
            <div>
              <div className="text-[14px] font-semibold text-[#0F172A]">Human handover built in</div>
              <p className="text-[13px] text-[#475569] mt-1 leading-relaxed">
                Sensitive negotiations, contracts, and financial discussions always route directly
                to your team.
              </p>
            </div>
            <div>
              <div className="text-[14px] font-semibold text-[#0F172A]">Independent hosting</div>
              <p className="text-[13px] text-[#475569] mt-1 leading-relaxed">
                Clean React, TypeScript, and Vite codebases built for GitHub and free Cloudflare
                Pages deployment.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* INDUSTRIES SECTION — REAL ESTATE FEATURED PROMINENTLY */}
      <section className="bg-[#F8FAFC] border-b border-[#E2E8F0]">
        <div className="max-w-[1280px] mx-auto px-5 sm:px-8 py-16 lg:py-20 space-y-10">
          <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4">
            <div className="space-y-2 max-w-xl">
              <div className="text-[13px] font-medium text-[#1E3A8A]">Industries</div>
              <h2 className="text-[clamp(1.65rem,2.6vw,2.25rem)] font-bold tracking-tight text-[#0F172A]">
                Focused systems for enquiry-driven businesses
              </h2>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('industries')}
              className="text-[14px] font-medium text-[#0F172A] underline underline-offset-4 hover:text-[#1E3A8A] self-start md:self-auto cursor-pointer"
            >
              All industries
            </button>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            {/* Flagship Real Estate Feature Card */}
            <div className="lg:col-span-7 bg-[#0B1117] text-white rounded-xl overflow-hidden flex flex-col justify-between">
              <div className="aspect-[16/8] relative">
                <ImageWithFallback
                  src={ASSETS.heroRealEstate}
                  alt="Real Estate Solutions flagship practice"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0B1117] via-black/30 to-transparent" />
              </div>
              <div className="p-7 pt-2 space-y-4">
                <div className="text-[12px] text-blue-300 font-medium">
                  Featured Industry · 12 Concept Builds · 21 Services
                </div>
                <h3 className="text-[24px] font-bold">Real Estate Solutions</h3>
                <p className="text-[15px] text-slate-300 leading-relaxed max-w-xl">
                  Websites, property listing catalogues, AI receptionists, WhatsApp booking flows,
                  CRM pipelines, rental management, and social media systems built for real estate
                  teams.
                </p>
                <div className="pt-2">
                  <button
                    type="button"
                    onClick={() => onNavigate('real-estate')}
                    className="inline-flex items-center gap-2 px-5 py-2.5 text-[13px] font-semibold bg-white text-[#0B1117] hover:bg-blue-100 rounded-md transition-colors cursor-pointer"
                  >
                    Open Real Estate Solutions
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>

            {/* Secondary Industries */}
            <div className="lg:col-span-5 grid grid-cols-1 gap-4">
              {INDUSTRIES.filter((ind) => !ind.featured).map((industry) => (
                <div
                  key={industry.id}
                  className="bg-white border border-[#E2E8F0] rounded-xl p-6 flex flex-col justify-between gap-3"
                >
                  <div className="space-y-1.5">
                    <div className="flex items-center justify-between">
                      <h3 className="text-[17px] font-semibold text-[#0F172A]">
                        {industry.title}
                      </h3>
                      <span className="text-[12px] text-[#64748B] tabular-nums">
                        {industry.conceptCount} concept
                      </span>
                    </div>
                    <p className="text-[14px] text-[#475569] leading-relaxed">
                      {industry.summary}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* FEATURED PORTFOLIO DEMONSTRATIONS */}
      <section className="bg-white border-b border-[#E2E8F0]">
        <div className="max-w-[1280px] mx-auto px-5 sm:px-8 py-16 lg:py-20 space-y-10">
          <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4">
            <div className="space-y-2 max-w-2xl">
              <div className="text-[13px] font-medium text-[#1E3A8A]">
                Featured Portfolio Demonstrations
              </div>
              <h2 className="text-[clamp(1.65rem,2.6vw,2.25rem)] font-bold tracking-tight text-[#0F172A]">
                Inspect working concept builds before starting a project
              </h2>
              <p className="text-[14px] text-[#475569]">
                Every demonstration is clearly labelled as an independent concept build using
                fictional data.
              </p>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('portfolio')}
              className="text-[14px] font-medium text-[#0F172A] underline underline-offset-4 hover:text-[#1E3A8A] self-start md:self-auto cursor-pointer whitespace-nowrap"
            >
              Browse all 15 concepts
            </button>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {HOME_FILTERS.map((cat) => {
              const active = filter === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setFilter(cat)}
                  className={`px-3.5 py-2 text-[13px] font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    active
                      ? 'bg-[#0F172A] text-white'
                      : 'bg-[#F8FAFC] text-[#475569] border border-[#E2E8F0] hover:text-[#0F172A]'
                  }`}
                >
                  {cat}
                </button>
              );
            })}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {visibleConcepts.map((concept) => (
              <ConceptCard
                key={concept.slug}
                concept={concept}
                onOpen={onOpenProject}
              />
            ))}
          </div>
        </div>
      </section>

      {/* CONTACT CLOSING */}
      <section className="bg-[#F8FAFC]">
        <div className="max-w-[1280px] mx-auto px-5 sm:px-8 py-16 lg:py-20">
          <div className="bg-white border border-[#E2E8F0] rounded-xl p-8 sm:p-12 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-8">
            <div className="max-w-xl space-y-3">
              <h2 className="text-[clamp(1.5rem,2.4vw,2rem)] font-bold tracking-tight text-[#0F172A]">
                Ready to connect your website, enquiries, and follow-up process?
              </h2>
              <p className="text-[15px] text-[#475569] leading-relaxed">
                Send a short overview of what you want to build or automate. Direct email replies
                come straight from{' '}
                <a
                  href={`mailto:${CONTACT_EMAIL}`}
                  className="font-medium text-[#0F172A] underline underline-offset-4"
                >
                  {CONTACT_EMAIL}
                </a>
                .
              </p>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('contact')}
              className="inline-flex items-center gap-2 px-6 py-3.5 text-[14px] font-semibold bg-[#0F172A] text-white hover:bg-[#1E3A8A] rounded-md transition-colors cursor-pointer self-start lg:self-auto whitespace-nowrap"
            >
              Start a Project
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
