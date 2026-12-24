import type { PageRoute } from '../types/site';
import { CONTACT_EMAIL } from '../data/assets';
import { BrandLogo } from './BrandLogo';

interface FooterProps {
  onNavigate: (route: PageRoute) => void;
}

export function Footer({ onNavigate }: FooterProps) {
  return (
    <footer className="bg-[#0B1117] text-white border-t border-white/10">
      <div className="max-w-[1280px] mx-auto px-5 sm:px-8 py-14">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-12 border-b border-white/10">
          <div className="md:col-span-5 space-y-4">
            <BrandLogo inverted onClick={() => onNavigate('home')} />
            <p className="text-[14px] leading-relaxed text-slate-300 max-w-md">
              Practical websites, enquiry automation, CRM workflows, and AI systems for real estate
              and service businesses. Built as independent codebases with clear ownership and zero
              vendor lock-in.
            </p>
            <a
              href={`mailto:${CONTACT_EMAIL}`}
              className="inline-block text-[14px] font-medium text-white underline underline-offset-4 decoration-white/30 hover:decoration-white transition-colors"
            >
              {CONTACT_EMAIL}
            </a>
          </div>

          <div className="md:col-span-2 space-y-3">
            <h3 className="text-[13px] font-semibold text-white">Navigation</h3>
            <ul className="space-y-2.5 text-[14px] text-slate-300">
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('home')}
                  className="hover:text-white transition-colors cursor-pointer"
                >
                  Home
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('services')}
                  className="hover:text-white transition-colors cursor-pointer"
                >
                  Services
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('industries')}
                  className="hover:text-white transition-colors cursor-pointer"
                >
                  Industries
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('portfolio')}
                  className="hover:text-white transition-colors cursor-pointer"
                >
                  Portfolio
                </button>
              </li>
            </ul>
          </div>

          <div className="md:col-span-3 space-y-3">
            <h3 className="text-[13px] font-semibold text-white">Real Estate Focus</h3>
            <ul className="space-y-2.5 text-[14px] text-slate-300">
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('real-estate')}
                  className="hover:text-white transition-colors cursor-pointer"
                >
                  Real Estate Solutions
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('portfolio')}
                  className="hover:text-white transition-colors cursor-pointer"
                >
                  12 Interactive Concept Builds
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('contact')}
                  className="hover:text-white transition-colors cursor-pointer"
                >
                  Discuss a Project
                </button>
              </li>
            </ul>
          </div>

          <div className="md:col-span-2 space-y-3">
            <h3 className="text-[13px] font-semibold text-white">Deployment</h3>
            <p className="text-[13px] leading-relaxed text-slate-400">
              React, TypeScript, and Vite static architecture. Ready for GitHub export and
              independent Cloudflare Pages hosting.
            </p>
          </div>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 text-[13px] text-slate-400">
          <p>© {new Date().getFullYear()} JOHN JASPER. All rights reserved.</p>
          <p>
            Portfolio demonstrations are independent concept builds using fictional data.
          </p>
        </div>
      </div>
    </footer>
  );
}
