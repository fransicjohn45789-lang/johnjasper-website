import { useState } from 'react';
import { Menu, X } from 'lucide-react';
import type { PageRoute } from '../types/site';
import { BrandLogo } from './BrandLogo';

interface HeaderProps {
  currentRoute: PageRoute;
  onNavigate: (route: PageRoute) => void;
}

const NAV_ITEMS: { label: string; route: PageRoute }[] = [
  { label: 'Services', route: 'services' },
  { label: 'Industries', route: 'industries' },
  { label: 'Real Estate', route: 'real-estate' },
  { label: 'Portfolio', route: 'portfolio' },
  { label: 'Contact', route: 'contact' },
];

export function Header({ currentRoute, onNavigate }: HeaderProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleNav = (route: PageRoute) => {
    onNavigate(route);
    setMobileOpen(false);
  };

  return (
    <header className="sticky top-0 z-40 h-16 bg-[#FAF9F6]/95 backdrop-blur-sm border-b border-[#E5E3DC]">
      <div className="max-w-[1280px] mx-auto h-full px-5 sm:px-8 flex items-center justify-between gap-8">
        {/* Zone 1: Pure dark forest green JOHN JASPER text identity */}
        <BrandLogo onClick={() => handleNav('home')} />

        {/* Zone 2: 5 concise single-line text nav links */}
        <nav className="hidden md:flex items-center gap-7" aria-label="Main navigation">
          {NAV_ITEMS.map((item) => {
            const isActive =
              currentRoute === item.route ||
              (item.route === 'services' && currentRoute === 'service-detail') ||
              (item.route === 'portfolio' && currentRoute === 'project');
            return (
              <button
                key={item.route}
                type="button"
                onClick={() => handleNav(item.route)}
                className={`relative text-[14px] font-medium whitespace-nowrap shrink-0 py-1 cursor-pointer transition-colors ${
                  isActive
                    ? 'text-[#0F3D25]'
                    : 'text-[#4A524C] hover:text-[#171A18]'
                }`}
              >
                {item.label}
                {isActive && (
                  <span className="absolute inset-x-0 -bottom-[20px] h-[2px] bg-[#14532D]" />
                )}
              </button>
            );
          })}
        </nav>

        {/* Zone 3: Single primary CTA */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={() => handleNav('contact')}
            className="hidden sm:inline-flex items-center justify-center px-4 py-2 text-[13px] font-semibold text-[#FAF9F6] bg-[#14532D] hover:bg-[#0F3D25] rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            Discuss Your Project
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="md:hidden inline-flex items-center justify-center w-10 h-10 text-[#171A18] hover:bg-[#EFF4F1] rounded-md transition-colors cursor-pointer"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div className="md:hidden bg-[#FAF9F6] border-b border-[#E5E3DC] px-5 py-4 space-y-1 shadow-lg">
          {NAV_ITEMS.map((item) => {
            const isActive = currentRoute === item.route;
            return (
              <button
                key={item.route}
                type="button"
                onClick={() => handleNav(item.route)}
                className={`block w-full text-left px-3 py-2.5 text-[15px] font-medium rounded-md transition-colors ${
                  isActive
                    ? 'bg-[#EFF4F1] text-[#0F3D25]'
                    : 'text-[#4A524C] hover:bg-white hover:text-[#171A18]'
                }`}
              >
                {item.label}
              </button>
            );
          })}
          <div className="pt-3 mt-2 border-t border-[#E5E3DC]">
            <button
              type="button"
              onClick={() => handleNav('contact')}
              className="w-full py-2.5 px-4 text-[14px] font-semibold text-white bg-[#14532D] rounded-md hover:bg-[#0F3D25] transition-colors"
            >
              Discuss Your Project
            </button>
          </div>
        </div>
      )}
    </header>
  );
}
