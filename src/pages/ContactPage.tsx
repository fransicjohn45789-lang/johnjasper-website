import { useState } from 'react';
import { Check, Copy, Mail, Send } from 'lucide-react';
import { SERVICE_EMAIL, WEB_EMAIL } from '../data/assets';

export function ContactPage() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [company, setCompany] = useState('');
  const [focus, setFocus] = useState('AI Automation & Workflows');
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const [prepared, setPrepared] = useState(false);
  const [copied, setCopied] = useState(false);

  const isWebFocus =
    focus.includes('Website') ||
    focus.includes('Shopify') ||
    focus.includes('Author Publicity');
  const targetEmail = isWebFocus ? WEB_EMAIL : SERVICE_EMAIL;

  const briefBody = `Name: ${name || '(Not provided)'}\nEmail: ${email || '(Not provided)'}\nBusiness: ${company || '(Not provided)'}\nFocus: ${focus}\n\nProject details:\n${message || '(No details added)'}`;
  const mailtoHref = `mailto:${targetEmail}?subject=${encodeURIComponent(
    `Project Enquiry — ${focus}`
  )}&body=${encodeURIComponent(briefBody)}`;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !email.includes('@')) {
      setError('Please enter your name and a valid email address.');
      return;
    }
    setError('');
    setPrepared(true);
  };

  const handleCopyBrief = async () => {
    try {
      await navigator.clipboard.writeText(
        `To: ${targetEmail}\nSubject: Project Enquiry — ${focus}\n\n${briefBody}`
      );
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  return (
    <div className="animate-settle">
      <section className="bg-white border-b border-[#E5E3DC]">
        <div className="max-w-[1280px] mx-auto px-5 sm:px-8 py-14 lg:py-16 space-y-4">
          <div className="text-[13px] font-medium text-[#14532D]">Contact</div>
          <h1 className="text-[clamp(2rem,3.4vw,3rem)] font-bold tracking-tight text-[#171A18]">
            Discuss your project
          </h1>
          <p className="text-[16px] text-[#4A524C] leading-relaxed max-w-2xl">
            All project enquiries are handled strictly by email. Prepare a brief below or email the
            relevant address directly.
          </p>
        </div>
      </section>

      <section className="bg-[#FAF9F6]">
        <div className="max-w-[1280px] mx-auto px-5 sm:px-8 py-14 lg:py-16 grid grid-cols-1 lg:grid-cols-12 gap-10">
          <div className="lg:col-span-7">
            <form
              onSubmit={handleSubmit}
              className="bg-white border border-[#E5E3DC] rounded-xl p-6 sm:p-8 space-y-5"
              noValidate
            >
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label htmlFor="contact-name" className="text-[13px] font-medium text-[#171A18] block mb-1.5">
                    Your name *
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Alex Morgan"
                    className="w-full px-3.5 py-2.5 text-[14px] bg-[#FAF9F6] border border-[#D4DFD8] rounded-md focus:bg-white focus:border-[#14532D]"
                  />
                </div>
                <div>
                  <label htmlFor="contact-email" className="text-[13px] font-medium text-[#171A18] block mb-1.5">
                    Email address *
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="alex@example.com"
                    className="w-full px-3.5 py-2.5 text-[14px] bg-[#FAF9F6] border border-[#D4DFD8] rounded-md focus:bg-white focus:border-[#14532D]"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label htmlFor="contact-company" className="text-[13px] font-medium text-[#171A18] block mb-1.5">
                    Business name
                  </label>
                  <input
                    id="contact-company"
                    type="text"
                    value={company}
                    onChange={(e) => setCompany(e.target.value)}
                    placeholder="Optional"
                    className="w-full px-3.5 py-2.5 text-[14px] bg-[#FAF9F6] border border-[#D4DFD8] rounded-md focus:bg-white focus:border-[#14532D]"
                  />
                </div>
                <div>
                  <label htmlFor="contact-focus" className="text-[13px] font-medium text-[#171A18] block mb-1.5">
                    Project focus
                  </label>
                  <select
                    id="contact-focus"
                    value={focus}
                    onChange={(e) => setFocus(e.target.value)}
                    className="w-full px-3.5 py-2.5 text-[14px] bg-[#FAF9F6] border border-[#D4DFD8] rounded-md focus:bg-white focus:border-[#14532D]"
                  >
                    <option>AI Automation &amp; Workflows</option>
                    <option>AI Receptionist / Voice &amp; Messaging</option>
                    <option>CRM &amp; Automated Follow-Up</option>
                    <option>Real Estate Websites &amp; Automation</option>
                    <option>Social Media Automation &amp; AI Video</option>
                    <option>Website Development &amp; Redesign</option>
                    <option>Shopify Development &amp; Ecommerce</option>
                    <option>Author Publicity (Secondary Service)</option>
                  </select>
                </div>
              </div>

              <div>
                <label htmlFor="contact-message" className="text-[13px] font-medium text-[#171A18] block mb-1.5">
                  Project summary
                </label>
                <textarea
                  id="contact-message"
                  rows={5}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Outline your current enquiry or operational process and what you would like to improve."
                  className="w-full px-3.5 py-2.5 text-[14px] bg-[#FAF9F6] border border-[#D4DFD8] rounded-md focus:bg-white focus:border-[#14532D]"
                />
              </div>

              {error && (
                <p className="text-[13px] text-red-700 font-medium" role="alert">
                  {error}
                </p>
              )}

              <button
                type="submit"
                className="inline-flex items-center gap-2 px-5 py-3 bg-[#14532D] text-white text-[14px] font-semibold rounded-md hover:bg-[#0F3D25] transition-colors cursor-pointer"
              >
                <Send className="w-4 h-4" />
                Prepare Email Brief
              </button>

              {prepared && (
                <div className="p-5 bg-[#EFF4F1] border border-[#D4DFD8] rounded-lg space-y-4">
                  <div className="text-[14px] font-semibold text-[#0F3D25]">
                    Brief addressed to {targetEmail}
                  </div>
                  <p className="text-[13px] text-[#4A524C]">
                    Click below to open this pre-filled brief in your email application, or copy the
                    text to send manually.
                  </p>
                  <div className="flex flex-wrap gap-3">
                    <a
                      href={mailtoHref}
                      className="inline-flex items-center gap-2 px-4 py-2.5 bg-[#14532D] text-white text-[13px] font-semibold rounded-md hover:bg-[#0F3D25]"
                    >
                      <Mail className="w-4 h-4" />
                      Open Email Client
                    </a>
                    <button
                      type="button"
                      onClick={handleCopyBrief}
                      className="inline-flex items-center gap-2 px-4 py-2.5 bg-white border border-[#D4DFD8] text-[#171A18] text-[13px] font-medium rounded-md hover:bg-[#FAF9F6] cursor-pointer"
                    >
                      {copied ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
                      {copied ? 'Copied Brief' : 'Copy Brief Text'}
                    </button>
                  </div>
                </div>
              )}
            </form>
          </div>

          <div className="lg:col-span-5 space-y-5">
            <div className="bg-white border border-[#E5E3DC] rounded-xl p-6 space-y-2.5">
              <div className="text-[12px] font-medium text-[#68706A]">
                AI Automation, Workflows, CRM &amp; Real Estate
              </div>
              <a
                href={`mailto:${SERVICE_EMAIL}`}
                className="text-[17px] font-semibold text-[#14532D] hover:text-[#171A18] underline underline-offset-4 break-all block"
              >
                {SERVICE_EMAIL}
              </a>
            </div>

            <div className="bg-white border border-[#E5E3DC] rounded-xl p-6 space-y-2.5">
              <div className="text-[12px] font-medium text-[#68706A]">
                Websites, Shopify, Ecommerce &amp; Author Publicity
              </div>
              <a
                href={`mailto:${WEB_EMAIL}`}
                className="text-[17px] font-semibold text-[#14532D] hover:text-[#171A18] underline underline-offset-4 break-all block"
              >
                {WEB_EMAIL}
              </a>
            </div>

            <div className="bg-white border border-[#E5E3DC] rounded-xl p-6 space-y-2">
              <div className="text-[14px] font-semibold text-[#171A18]">How enquiries work</div>
              <p className="text-[14px] text-[#4A524C] leading-relaxed">
                We communicate strictly by email and follow a clear written-scope process covering
                deliverables, testing, handover notes, and agreed support. No free work or
                guaranteed outcomes are offered.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
