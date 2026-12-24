import { useState } from 'react';
import { Check, Copy, Mail, Send } from 'lucide-react';
import { CONTACT_EMAIL } from '../data/assets';

export function ContactPage() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [company, setCompany] = useState('');
  const [focus, setFocus] = useState('Real Estate Website & Listings');
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const [prepared, setPrepared] = useState(false);
  const [copied, setCopied] = useState(false);

  const briefBody = `Name: ${name || '(Not provided)'}\nEmail: ${email || '(Not provided)'}\nBusiness / Agency: ${company || '(Not provided)'}\nFocus: ${focus}\n\nProject details:\n${message || '(No details added)'}`;
  const mailtoHref = `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(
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
      await navigator.clipboard.writeText(`To: ${CONTACT_EMAIL}\nSubject: Project Enquiry — ${focus}\n\n${briefBody}`);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  return (
    <div className="animate-settle">
      <section className="bg-white border-b border-[#E2E8F0]">
        <div className="max-w-[1280px] mx-auto px-5 sm:px-8 py-14 lg:py-16 space-y-4">
          <div className="text-[13px] font-medium text-[#1E3A8A]">Contact</div>
          <h1 className="text-[clamp(2rem,3.4vw,3rem)] font-bold tracking-tight text-[#0F172A]">
            Discuss your project
          </h1>
          <p className="text-[16px] text-[#475569] leading-relaxed max-w-2xl">
            Prepare a short project brief below to open directly in your email client or copy and
            send to{' '}
            <a
              href={`mailto:${CONTACT_EMAIL}`}
              className="font-medium text-[#0F172A] underline underline-offset-4"
            >
              {CONTACT_EMAIL}
            </a>
            . No third-party tracking forms or hidden servers.
          </p>
        </div>
      </section>

      <section className="bg-[#F8FAFC]">
        <div className="max-w-[1280px] mx-auto px-5 sm:px-8 py-14 lg:py-16 grid grid-cols-1 lg:grid-cols-12 gap-10">
          <div className="lg:col-span-7">
            <form
              onSubmit={handleSubmit}
              className="bg-white border border-[#E2E8F0] rounded-xl p-6 sm:p-8 space-y-5"
              noValidate
            >
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label htmlFor="contact-name" className="text-[13px] font-medium text-[#0F172A] block mb-1.5">
                    Your name *
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Alex Morgan"
                    className="w-full px-3.5 py-2.5 text-[14px] bg-[#F8FAFC] border border-[#CBD5E1] rounded-md focus:bg-white focus:border-[#1E3A8A]"
                  />
                </div>
                <div>
                  <label htmlFor="contact-email" className="text-[13px] font-medium text-[#0F172A] block mb-1.5">
                    Email address *
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="alex@example.com"
                    className="w-full px-3.5 py-2.5 text-[14px] bg-[#F8FAFC] border border-[#CBD5E1] rounded-md focus:bg-white focus:border-[#1E3A8A]"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label htmlFor="contact-company" className="text-[13px] font-medium text-[#0F172A] block mb-1.5">
                    Company or agency
                  </label>
                  <input
                    id="contact-company"
                    type="text"
                    value={company}
                    onChange={(e) => setCompany(e.target.value)}
                    placeholder="Optional"
                    className="w-full px-3.5 py-2.5 text-[14px] bg-[#F8FAFC] border border-[#CBD5E1] rounded-md focus:bg-white focus:border-[#1E3A8A]"
                  />
                </div>
                <div>
                  <label htmlFor="contact-focus" className="text-[13px] font-medium text-[#0F172A] block mb-1.5">
                    Project focus
                  </label>
                  <select
                    id="contact-focus"
                    value={focus}
                    onChange={(e) => setFocus(e.target.value)}
                    className="w-full px-3.5 py-2.5 text-[14px] bg-[#F8FAFC] border border-[#CBD5E1] rounded-md focus:bg-white focus:border-[#1E3A8A]"
                  >
                    <option>Real Estate Website &amp; Listings</option>
                    <option>AI Receptionist / Enquiry Assistant</option>
                    <option>WhatsApp Booking &amp; Automation</option>
                    <option>Real Estate CRM &amp; Follow-Up System</option>
                    <option>Rental / Property Management Portal</option>
                    <option>Social Media &amp; Video Content Workflow</option>
                    <option>Other Service Business Project</option>
                  </select>
                </div>
              </div>

              <div>
                <label htmlFor="contact-message" className="text-[13px] font-medium text-[#0F172A] block mb-1.5">
                  Tell us about your current enquiry process
                </label>
                <textarea
                  id="contact-message"
                  rows={5}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Share what tools you currently use, where leads slow down, or which concept build caught your eye."
                  className="w-full px-3.5 py-2.5 text-[14px] bg-[#F8FAFC] border border-[#CBD5E1] rounded-md focus:bg-white focus:border-[#1E3A8A]"
                />
              </div>

              {error && (
                <p className="text-[13px] text-red-700 font-medium" role="alert">
                  {error}
                </p>
              )}

              <button
                type="submit"
                className="inline-flex items-center gap-2 px-5 py-3 bg-[#0F172A] text-white text-[14px] font-semibold rounded-md hover:bg-[#1E3A8A] transition-colors cursor-pointer"
              >
                <Send className="w-4 h-4" />
                Prepare Email Brief
              </button>

              {prepared && (
                <div className="p-5 bg-[#EFF6FF] border border-[#BFDBFE] rounded-lg space-y-4">
                  <div className="text-[14px] font-semibold text-[#1E3A8A]">
                    Your project brief is ready to send
                  </div>
                  <p className="text-[13px] text-[#334155]">
                    Because this site runs independently with zero backend database, clicking below
                    opens your email client directly with the brief pre-filled, or you can copy the
                    text to send manually.
                  </p>
                  <div className="flex flex-wrap gap-3">
                    <a
                      href={mailtoHref}
                      className="inline-flex items-center gap-2 px-4 py-2.5 bg-[#1E3A8A] text-white text-[13px] font-semibold rounded-md hover:bg-[#0F172A] transition-colors"
                    >
                      <Mail className="w-4 h-4" />
                      Open Email Client
                    </a>
                    <button
                      type="button"
                      onClick={handleCopyBrief}
                      className="inline-flex items-center gap-2 px-4 py-2.5 bg-white border border-[#CBD5E1] text-[#0F172A] text-[13px] font-medium rounded-md hover:bg-[#F8FAFC] cursor-pointer"
                    >
                      {copied ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
                      {copied ? 'Copied Brief' : 'Copy Brief Text'}
                    </button>
                  </div>
                </div>
              )}
            </form>
          </div>

          <div className="lg:col-span-5 space-y-6">
            <div className="bg-white border border-[#E2E8F0] rounded-xl p-6 space-y-3">
              <div className="text-[13px] font-medium text-[#64748B]">Direct contact</div>
              <a
                href={`mailto:${CONTACT_EMAIL}`}
                className="text-[18px] font-semibold text-[#0F172A] hover:text-[#1E3A8A] underline underline-offset-4 break-all"
              >
                {CONTACT_EMAIL}
              </a>
              <p className="text-[14px] text-[#475569] leading-relaxed pt-1">
                Every enquiry goes straight to JOHN JASPER. Expect a practical reply discussing
                scope, realistic integrations, and independent hosting options.
              </p>
            </div>

            <div className="bg-white border border-[#E2E8F0] rounded-xl p-6 space-y-3">
              <div className="text-[14px] font-semibold text-[#0F172A]">
                Zero vendor lock-in promise
              </div>
              <p className="text-[14px] text-[#475569] leading-relaxed">
                Public websites are delivered as clean React, TypeScript, and Vite repositories
                ready for free independent hosting on Cloudflare Pages — no required proprietary
                builders or surprise monthly hosting fees.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
