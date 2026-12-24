import { useEffect, useState } from 'react';
import type { PageRoute } from './types/site';
import { PORTFOLIO_CONCEPTS } from './data/portfolioData';
import { Header } from './components/Header';
import { Footer } from './components/Footer';
import { HomePage } from './pages/HomePage';
import { RealEstatePage } from './pages/RealEstatePage';
import { PortfolioPage } from './pages/PortfolioPage';
import { ProjectDetailPage } from './pages/ProjectDetailPage';
import { IndustriesPage } from './pages/IndustriesPage';
import { ServicesPage } from './pages/ServicesPage';
import { ContactPage } from './pages/ContactPage';

interface RouteState {
  route: PageRoute;
  slug?: string;
}

function parseHash(): RouteState {
  const raw = window.location.hash.replace(/^#\/?/, '').trim();
  if (!raw || raw === '') return { route: 'home' };
  if (raw === 'real-estate') return { route: 'real-estate' };
  if (raw === 'industries') return { route: 'industries' };
  if (raw === 'services') return { route: 'services' };
  if (raw === 'portfolio') return { route: 'portfolio' };
  if (raw === 'contact') return { route: 'contact' };
  if (raw.startsWith('portfolio/')) {
    const slug = raw.slice('portfolio/'.length);
    const exists = PORTFOLIO_CONCEPTS.some((c) => c.slug === slug);
    if (exists) return { route: 'project', slug };
    return { route: 'portfolio' };
  }
  return { route: 'home' };
}

export default function App() {
  const [routeState, setRouteState] = useState<RouteState>(() => parseHash());

  useEffect(() => {
    const onHashChange = () => {
      setRouteState(parseHash());
      window.scrollTo({ top: 0, behavior: 'auto' });
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  const navigate = (route: PageRoute) => {
    const hashMap: Record<Exclude<PageRoute, 'project'>, string> = {
      home: '#/',
      services: '#/services',
      'real-estate': '#/real-estate',
      industries: '#/industries',
      portfolio: '#/portfolio',
      contact: '#/contact',
    };
    if (route === 'project') return;
    window.location.hash = hashMap[route];
    setRouteState({ route });
    window.scrollTo({ top: 0, behavior: 'auto' });
  };

  const openProject = (slug: string) => {
    window.location.hash = `#/portfolio/${slug}`;
    setRouteState({ route: 'project', slug });
    window.scrollTo({ top: 0, behavior: 'auto' });
  };

  const activeConcept = routeState.slug
    ? PORTFOLIO_CONCEPTS.find((c) => c.slug === routeState.slug)
    : undefined;

  return (
    <div className="min-h-screen flex flex-col bg-[#F8FAFC] text-[#0F172A]">
      <Header currentRoute={routeState.route} onNavigate={navigate} />

      <main className="flex-1">
        {routeState.route === 'home' && (
          <HomePage onNavigate={navigate} onOpenProject={openProject} />
        )}
        {routeState.route === 'real-estate' && (
          <RealEstatePage onNavigate={navigate} onOpenProject={openProject} />
        )}
        {routeState.route === 'industries' && (
          <IndustriesPage onNavigate={navigate} />
        )}
        {routeState.route === 'services' && (
          <ServicesPage onNavigate={navigate} />
        )}
        {routeState.route === 'portfolio' && (
          <PortfolioPage onNavigate={navigate} onOpenProject={openProject} />
        )}
        {routeState.route === 'project' && activeConcept && (
          <ProjectDetailPage
            key={activeConcept.slug}
            concept={activeConcept}
            onNavigate={navigate}
            onOpenProject={openProject}
          />
        )}
        {routeState.route === 'contact' && <ContactPage />}
      </main>

      <Footer onNavigate={navigate} />
    </div>
  );
}
