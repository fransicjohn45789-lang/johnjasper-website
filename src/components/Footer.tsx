import type { PageRoute } from '../types/site';
import { BRAND_SERVICE_LINE, SERVICE_EMAIL, WEB_EMAIL } from '../data/assets';
import { BrandLogo } from './BrandLogo';

interface FooterProps {
  onNavigate: (route: PageRoute) => void;
  onOpenService: (slug: string) => void;
}

export function Footer({ onNavigate, onOpenService }: FooterProps) {
  return (
    <footer className="bg-[#202723] text-[#FAFAF7] border-t border-white/10">
      <div className="max-w-[1280px] mx-auto px-5 sm:px-8 py-14">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-12 border-b border-white/10">
          <div className="md:col-span-5 space-y-4">
            <BrandLogo inverted onClick={() => onNavigate('home')} />
            <p className="text-[13px] font-medium text-[#EDF3EF]/90">
              {BRAND_SERVICE_LINE}
            </p>
            <p className="text-[14px] leading-relaxed text-white/75 max-w-md">
              Practical WhatsApp automation, AI receptionists, intelligent agents, connected
              websites, Shopify storefronts, and automated marketing systems built around your
              business needs.
            </p>
            <div className="space-y-2 pt-1 text-[14px]">
              <div>
                <a
                  href={`mailto:${SERVICE_EMAIL}`}
                  className="text-white underline underline-offset-4 decoration-white/35 hover:decoration-white transition-colors break-all"
                >
                  {SERVICE_EMAIL}
                </a>
                <span className="text-white/55 text-[12px] ml-2">AI Automation &amp; Systems</span>
              </div>
              <div>
                <a
                  href={`mailto:${WEB_EMAIL}`}
                  className="text-white underline underline-offset-4 decoration-white/35 hover:decoration-white transition-colors break-all"
                >
                  {WEB_EMAIL}
                </a>
                <span className="text-white/55 text-[12px] ml-2">Websites &amp; Shopify</span>
              </div>
            </div>
          </div>

          <div className="md:col-span-2 space-y-3">
            <h3 className="text-[13px] font-semibold text-white">Company</h3>
            <ul className="space-y-2.5 text-[14px] text-white/75">
              <li>
                <button type="button" onClick={() => onNavigate('home')} className="hover:text-white cursor-pointer">
                  Home
                </button>
              </li>
              <li>
                <button type="button" onClick={() => onNavigate('services')} className="hover:text-white cursor-pointer">
                  Services
                </button>
              </li>
              <li>
                <button type="button" onClick={() => onNavigate('industries')} className="hover:text-white cursor-pointer">
                  Industries
                </button>
              </li>
              <li>
                <button type="button" onClick={() => onNavigate('portfolio')} className="hover:text-white cursor-pointer">
                  Portfolio
                </button>
              </li>
              <li>
                <button type="button" onClick={() => onNavigate('contact')} className="hover:text-white cursor-pointer">
                  Contact
                </button>
              </li>
            </ul>
          </div>

          <div className="md:col-span-3 space-y-3">
            <h3 className="text-[13px] font-semibold text-white">Core Services</h3>
            <ul className="space-y-2.5 text-[14px] text-white/75">
              <li>
                <button type="button" onClick={() => onOpenService('whatsapp-automation')} className="hover:text-white cursor-pointer text-left">
                  WhatsApp Automation
                </button>
              </li>
              <li>
                <button type="button" onClick={() => onOpenService('ai-receptionists-voice-agents')} className="hover:text-white cursor-pointer text-left">
                  AI Receptionists &amp; Voice
                </button>
              </li>
              <li>
                <button type="button" onClick={() => onOpenService('ai-agents-intelligent-assistants')} className="hover:text-white cursor-pointer text-left">
                  AI Agents &amp; Systems
                </button>
              </li>
              <li>
                <button type="button" onClick={() => onOpenService('n8n-workflow-automation')} className="hover:text-white cursor-pointer text-left">
                  n8n Workflow Automation
                </button>
              </li>
              <li>
                <button type="button" onClick={() => onOpenService('social-media-automation')} className="hover:text-white cursor-pointer text-left">
                  Social Media Automation
                </button>
              </li>
            </ul>
          </div>

          <div className="md:col-span-2 space-y-3">
            <h3 className="text-[13px] font-semibold text-white">Digital Build</h3>
            <ul className="space-y-2.5 text-[14px] text-white/75">
              <li>
                <button type="button" onClick={() => onOpenService('website-development')} className="hover:text-white cursor-pointer text-left">
                  Websites
                </button>
              </li>
              <li>
                <button type="button" onClick={() => onOpenService('shopify-ecommerce-automation')} className="hover:text-white cursor-pointer text-left">
                  Shopify
                </button>
              </li>
              <li>
                <button type="button" onClick={() => onOpenService('ai-video-production')} className="hover:text-white cursor-pointer text-left">
                  AI Video
                </button>
              </li>
              <li>
                <button type="button" onClick={() => onNavigate('real-estate')} className="hover:text-white cursor-pointer text-left">
                  Real Estate
                </button>
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 text-[13px] text-white/60">
          <p>© {new Date().getFullYear()} JOHN JASPER. All rights reserved.</p>
          <p>
            Portfolio items are clearly labeled as technical demonstrations, educational references, or concept builds.
          </p>
        </div>
      </div>
    </footer>
  );
}
