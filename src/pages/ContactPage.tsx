import { useState } from 'react';
import { Check, Copy, Mail } from 'lucide-react';
import { SERVICE_EMAIL, WEB_EMAIL } from '../data/assets';

export function ContactPage() {
  const [name, setName] = useState('');
  const [company, setCompany] = useState('');
  const [focus, setFocus] = useState('WhatsApp Automation');
  const [message, setMessage] = useState('');
  const [copiedKey, setCopiedKey] = useState<'service' | 'web' | 'draft' | null>(null);
  const [draftPrepared, setDraftPrepared] = useState(false);

  const isWebFocus =
    focus === 'Website Development or Redesign' ||
    focus === 'Shopify Store & Ecommerce Automation';

  const activeEmail = isWebFocus ? WEB_EMAIL : SERVICE_EMAIL;

  const subjectText = `Project enquiry: ${focus}${company ? ` — ${company}` : ''}`;
  const bodyText = `Hello JOHN JASPER,\n\nName: ${name || '[Your name]'}\nBusiness: ${company || '[Your business]'}\nArea of interest: ${focus}\n\nProject details:\n${message || '[Briefly describe what you want to improve, current tools, and timeline]'}\n`;

  const mailtoUrl = `mailto:${activeEmail}?subject=${encodeURIComponent(subjectText)}&body=${encodeURIComponent(bodyText)}`;

  const handlePrepareEmail = (e: React.FormEvent) => {
    e.preventDefault();
    setDraftPrepared(true);
    window.location.href = mailtoUrl;
  };

  const copyText = async (value: string, key: 'service' | 'web' | 'draft') => {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedKey(key);
      window.setTimeout(() => setCopiedKey(null), 2200);
    } catch {
      // Clipboard blocked in restricted browser contexts.
    }
  };

  return (
    <div className="animate-settle bg-[#FAFAF7]">
      <section className="max-w-[1160px] mx-auto px-5 sm:px-8 pt-14 pb-20">
        <div className="max-w-3xl space-y-4 mb-12">
          <div className="text-[12px] font-semibold uppercase tracking-[0.06em] text-[#154B35]">
            Contact
          </div>
          <h1 className="text-[34px] sm:text-[44px] font-extrabold tracking-[-0.025em] leading-[1.1] text-[#202723]">
            Discuss your next project by email.
          </h1>
          <p className="text-[16px] text-[#4A544E] leading-relaxed">
            Use either approved email address below, or fill in the brief composer to open a
            ready-to-send draft in your own email application.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          {/* Email composer */}
          <form
            onSubmit={handlePrepareEmail}
            className="lg:col-span-7 bg-white border border-[#E2E5E1] rounded-2xl p-6 sm:p-8 space-y-5"
          >
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-1.5">
                <label htmlFor="contact-name" className="text-[13px] font-semibold text-[#202723]">
                  Your name
                </label>
                <input
                  id="contact-name"
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Alex Carter"
                  className="w-full px-3.5 py-2.5 text-[14px] rounded-md border border-[#E2E5E1] bg-[#FAFAF7] text-[#202723] focus:border-[#154B35] focus:outline-none"
                />
              </div>
              <div className="space-y-1.5">
                <label htmlFor="contact-company" className="text-[13px] font-semibold text-[#202723]">
                  Business name
                </label>
                <input
                  id="contact-company"
                  type="text"
                  value={company}
                  onChange={(e) => setCompany(e.target.value)}
                  placeholder="Company or clinic name"
                  className="w-full px-3.5 py-2.5 text-[14px] rounded-md border border-[#E2E5E1] bg-[#FAFAF7] text-[#202723] focus:border-[#154B35] focus:outline-none"
                />
              </div>
            </div>

            <div className="space-y-1.5">
              <label htmlFor="contact-focus" className="text-[13px] font-semibold text-[#202723]">
                Project focus
              </label>
              <select
                id="contact-focus"
                value={focus}
                onChange={(e) => setFocus(e.target.value)}
                className="w-full px-3.5 py-2.5 text-[14px] rounded-md border border-[#E2E5E1] bg-[#FAFAF7] text-[#202723] focus:border-[#154B35] focus:outline-none cursor-pointer"
              >
                <option>WhatsApp Automation</option>
                <option>AI Receptionist &amp; Voice Automation</option>
                <option>Custom AI Agents &amp; Assistants</option>
                <option>n8n &amp; Business Workflow Automation</option>
                <option>Social Media Automation</option>
                <option>Website Development or Redesign</option>
                <option>Shopify Store &amp; Ecommerce Automation</option>
                <option>AI Video Production</option>
                <option>Real Estate Websites &amp; Automation</option>
              </select>
            </div>

            <div className="space-y-1.5">
              <label htmlFor="contact-message" className="text-[13px] font-semibold text-[#202723]">
                Short overview of what you want to build or fix
              </label>
              <textarea
                id="contact-message"
                rows={5}
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Tell us the main task slowing your team down, the tools you already use, and when you hope to start."
                className="w-full px-3.5 py-2.5 text-[14px] rounded-md border border-[#E2E5E1] bg-[#FAFAF7] text-[#202723] focus:border-[#154B35] focus:outline-none resize-y"
              />
            </div>

            <div className="text-[12.5px] text-[#4A544E] bg-[#EDF3EF] border border-[#D4E2D9] rounded-md px-3.5 py-2.5">
              This form prepares a real email draft addressed to{' '}
              <strong className="text-[#103C2B]">{activeEmail}</strong>. Nothing is submitted
              automatically — please review and send the email from your own email app.
            </div>

            <div className="flex flex-wrap items-center gap-3 pt-1">
              <button
                type="submit"
                className="inline-flex items-center gap-2 px-5 py-2.5 bg-[#154B35] hover:bg-[#103C2B] text-[#FAFAF7] text-[14px] font-semibold rounded-md transition-colors cursor-pointer"
              >
                <Mail className="w-4 h-4" />
                Prepare Email Draft
              </button>

              <button
                type="button"
                onClick={() => copyText(`To: ${activeEmail}\nSubject: ${subjectText}\n\n${bodyText}`, 'draft')}
                className="inline-flex items-center gap-2 px-4 py-2.5 bg-white hover:bg-[#EDF3EF] text-[#202723] border border-[#E2E5E1] text-[14px] font-medium rounded-md transition-colors cursor-pointer"
              >
                {copiedKey === 'draft' ? <Check className="w-4 h-4 text-[#154B35]" /> : <Copy className="w-4 h-4" />}
                {copiedKey === 'draft' ? 'Draft copied' : 'Copy email brief'}
              </button>
            </div>

            {draftPrepared && (
              <p className="text-[13px] text-[#154B35] pt-1">
                Your email app should now open with this draft ready to review. Remember to press
                Send inside your email client, or copy the brief above and paste it manually.
              </p>
            )}
          </form>

          {/* Direct approved emails */}
          <aside className="lg:col-span-5 space-y-5">
            <div className="bg-white border border-[#E2E5E1] rounded-2xl p-6 space-y-3">
              <div className="text-[12px] font-semibold uppercase tracking-[0.06em] text-[#154B35]">
                AI Automation, Workflows &amp; Systems
              </div>
              <a
                href={`mailto:${SERVICE_EMAIL}`}
                className="block text-[17px] font-bold text-[#202723] underline underline-offset-4 decoration-[#154B35]/40 hover:text-[#154B35] break-all"
              >
                {SERVICE_EMAIL}
              </a>
              <p className="text-[13.5px] text-[#4A544E] leading-relaxed">
                WhatsApp automation, AI receptionists, custom agents, n8n workflows, CRM systems,
                social automation, AI video, and real estate automation.
              </p>
              <button
                type="button"
                onClick={() => copyText(SERVICE_EMAIL, 'service')}
                className="inline-flex items-center gap-1.5 text-[13px] font-semibold text-[#154B35] hover:underline cursor-pointer pt-1"
              >
                {copiedKey === 'service' ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
                {copiedKey === 'service' ? 'Copied' : 'Copy email address'}
              </button>
            </div>

            <div className="bg-white border border-[#E2E5E1] rounded-2xl p-6 space-y-3">
              <div className="text-[12px] font-semibold uppercase tracking-[0.06em] text-[#154B35]">
                Websites &amp; Shopify
              </div>
              <a
                href={`mailto:${WEB_EMAIL}`}
                className="block text-[17px] font-bold text-[#202723] underline underline-offset-4 decoration-[#154B35]/40 hover:text-[#154B35] break-all"
              >
                {WEB_EMAIL}
              </a>
              <p className="text-[13.5px] text-[#4A544E] leading-relaxed">
                Business websites, redesigns, WordPress, Elementor, Wix, landing pages, Shopify
                storefronts, migrations, and ecommerce automation.
              </p>
              <button
                type="button"
                onClick={() => copyText(WEB_EMAIL, 'web')}
                className="inline-flex items-center gap-1.5 text-[13px] font-semibold text-[#154B35] hover:underline cursor-pointer pt-1"
              >
                {copiedKey === 'web' ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
                {copiedKey === 'web' ? 'Copied' : 'Copy email address'}
              </button>
            </div>
          </aside>
        </div>
      </section>
    </div>
  );
}
