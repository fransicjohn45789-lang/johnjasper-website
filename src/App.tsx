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

  useEffect(() => {
    const defaultTitle = 'JOHN JASPER — AI Automation • Websites • Shopify • AI Video';
    const defaultDesc =
      'From WhatsApp automation and AI receptionists to connected websites, Shopify stores and automated marketing systems, we build practical solutions around your business needs.';

    let title = defaultTitle;
    let desc = defaultDesc;

    if (routeState.route === 'services') {
      title = 'Services — JOHN JASPER';
      desc = 'WhatsApp automation, AI receptionists, custom AI agents, n8n workflows, social media automation, websites, Shopify, AI video, and real estate solutions.';
    } else if (routeState.route === 'service-detail' && activeService) {
      title = `${activeService.title} — JOHN JASPER`;
      desc = activeService.summary;
    } else if (routeState.route === 'real-estate') {
      title = 'Real Estate AI, Automation & Website Solutions — JOHN JASPER';
      desc = 'Spend less time chasing leads and more time closing property deals with practical AI, automation, and property websites.';
    } else if (routeState.route === 'industries') {
      title = 'Industries We Serve — JOHN JASPER';
      desc = 'Practical AI automation, websites, and connected workflows for real estate, dental, veterinary, medical, ecommerce, Shopify, hospitality, and local services.';
    } else if (routeState.route === 'portfolio') {
      title = 'Portfolio — JOHN JASPER';
      desc = `Explore ${PORTFOLIO_CONCEPTS.length} distinct technical workflow demonstrations, playable video references, websites, Shopify stores, and automation concepts.`;
    } else if (routeState.route === 'project' && activeConcept) {
      title = `${activeConcept.title} — JOHN JASPER`;
      desc = activeConcept.subtitle;
    } else if (routeState.route === 'contact') {
      title = 'Contact — JOHN JASPER';
      desc = 'Discuss your AI automation, website, Shopify, or video project by email.';
    }

    document.title = title;
    const metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc) metaDesc.setAttribute('content', desc);
  }, [routeState.route, activeConcept, activeService]);

  return (
    <div className="min-h-screen flex flex-col bg-[#FAFAF7] text-[#202723]">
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
