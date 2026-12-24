import { useEffect, useState } from 'react';
import type { PageRoute } from './types/site';
import { PORTFOLIO_CONCEPTS } from './data/portfolioData';
import { SERVICES_LIST } from './data/servicesData';
import { Header } from './components/Header';
import { Footer } from './components/Footer';
import { HomePage } from './pages/HomePage';
import { RealEstatePage } from './pages/RealEstatePage';
import { PortfolioPage } from './pages/PortfolioPage';
import { ProjectDetailPage } from './pages/ProjectDetailPage';
import { IndustriesPage } from './pages/IndustriesPage';
import { ServicesPage } from './pages/ServicesPage';
import { ServiceDetailPage } from './pages/ServiceDetailPage';
import { ContactPage } from './pages/ContactPage';

interface RouteState {
  route: PageRoute;
  slug?: string;
}

function parseRoutePath(rawPath: string): RouteState {
  const clean = rawPath.replace(/^\/+|\/+$/g, '').trim();
  if (!clean) return { route: 'home' };
  if (clean === 'real-estate' || clean === 'services/real-estate-solutions') {
    return { route: 'real-estate' };
  }
  if (clean === 'industries') return { route: 'industries' };
  if (clean === 'services') return { route: 'services' };
  if (clean === 'portfolio') return { route: 'portfolio' };
  if (clean === 'contact') return { route: 'contact' };
  if (clean.startsWith('services/')) {
    const slug = clean.slice('services/'.length);
    const exists = SERVICES_LIST.some((s) => s.slug === slug);
    if (exists) return { route: 'service-detail', slug };
    return { route: 'services' };
  }
  if (clean.startsWith('portfolio/')) {
    const slug = clean.slice('portfolio/'.length);
    const exists = PORTFOLIO_CONCEPTS.some((c) => c.slug === slug);
    if (exists) return { route: 'project', slug };
    return { route: 'portfolio' };
  }
  return { route: 'home' };
}

function getCurrentRoute(): RouteState {
  const hashRaw = window.location.hash.replace(/^#\/?/, '').trim();
  if (hashRaw) {
    return parseRoutePath(hashRaw);
  }
  return parseRoutePath(window.location.pathname);
}

export default function App() {
  const [routeState, setRouteState] = useState<RouteState>(() => getCurrentRoute());

  useEffect(() => {
    const onLocationChange = () => {
      setRouteState(getCurrentRoute());
      window.scrollTo({ top: 0, behavior: 'auto' });
    };
    window.addEventListener('hashchange', onLocationChange);
    window.addEventListener('popstate', onLocationChange);
    return () => {
      window.removeEventListener('hashchange', onLocationChange);
      window.removeEventListener('popstate', onLocationChange);
    };
  }, []);

  const navigate = (route: PageRoute) => {
    if (route === 'project' || route === 'service-detail') return;
    const pathMap: Record<Exclude<PageRoute, 'project' | 'service-detail'>, string> = {
      home: '/',
      services: '/services',
      'real-estate': '/real-estate',
      industries: '/industries',
      portfolio: '/portfolio',
      contact: '/contact',
    };
    window.history.pushState({}, '', pathMap[route]);
    setRouteState({ route });
    window.scrollTo({ top: 0, behavior: 'auto' });
  };

  const openService = (slug: string) => {
    if (slug === 'real-estate-solutions') {
      navigate('real-estate');
      return;
    }
    window.history.pushState({}, '', `/services/${slug}`);
    setRouteState({ route: 'service-detail', slug });
    window.scrollTo({ top: 0, behavior: 'auto' });
  };

  const openProject = (slug: string) => {
    window.history.pushState({}, '', `/portfolio/${slug}`);
    setRouteState({ route: 'project', slug });
    window.scrollTo({ top: 0, behavior: 'auto' });
  };

  const activeConcept = routeState.slug
    ? PORTFOLIO_CONCEPTS.find((c) => c.slug === routeState.slug)
    : undefined;

  const activeService = routeState.slug
    ? SERVICES_LIST.find((s) => s.slug === routeState.slug)
    : undefined;

  return (
    <div className="min-h-screen flex flex-col bg-[#FAF9F6] text-[#171A18]">
      <Header currentRoute={routeState.route} onNavigate={navigate} />

      <main className="flex-1">
        {routeState.route === 'home' && (
          <HomePage
            onNavigate={navigate}
            onOpenService={openService}
            onOpenProject={openProject}
          />
        )}
        {routeState.route === 'services' && (
          <ServicesPage onNavigate={navigate} onOpenService={openService} />
        )}
        {routeState.route === 'service-detail' && activeService && (
          <ServiceDetailPage
            key={activeService.slug}
            service={activeService}
            onNavigate={navigate}
            onOpenProject={openProject}
          />
        )}
        {routeState.route === 'real-estate' && (
          <RealEstatePage onNavigate={navigate} onOpenProject={openProject} />
        )}
        {routeState.route === 'industries' && (
          <IndustriesPage onNavigate={navigate} />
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

      <Footer onNavigate={navigate} onOpenService={openService} />
    </div>
  );
}
