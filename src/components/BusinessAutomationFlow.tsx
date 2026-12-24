import { useState } from 'react';
import { ArrowRight, ShieldAlert } from 'lucide-react';

interface FlowTrack {
  id: string;
  label: string;
  example: string;
  steps: { label: string; detail: string }[];
  handover: string;
}

const FLOW_TRACKS: FlowTrack[] = [
  {
    id: 'automation',
    label: 'Service Business',
    example: 'Website enquiry to CRM & quote follow-up',
    steps: [
      { label: 'Discovery & Website', detail: 'Visitor lands from search or social content onto a clear service page.' },
      { label: 'Structured Enquiry', detail: 'Form captures service type, email, timing, and short project note.' },
      { label: 'Prompt Acknowledgement', detail: 'Automated email confirms receipt cleanly with next-step expectations.' },
      { label: 'CRM & Follow-Up', detail: 'n8n workflow logs contact, assigns owner, and schedules polite check-ins.' },
      { label: 'Human Handover', detail: 'Custom pricing, written scope, and contracts are handled directly by your team.' },
    ],
    handover: 'Pricing negotiations, bespoke scope changes, and signed contracts remain strictly human-led.',
  },
  {
    id: 'shopify',
    label: 'Shopify & Ecommerce',
    example: 'Storefront browse to post-purchase care',
    steps: [
      { label: 'Product Discovery', detail: 'Shopper arrives from TikTok, Instagram, Facebook, or YouTube product links.' },
      { label: 'Clear Storefront', detail: 'Specs, sizing, shipping windows, and care instructions answer doubts early.' },
      { label: 'Order & Confirmation', detail: 'Shopify order triggers instant receipt and dispatch expectations email.' },
      { label: 'Support & Reorder', detail: 'Routine shipping FAQs stay quick; timely care and restock emails follow.' },
      { label: 'Human Handover', detail: 'Damaged parcels, refund exceptions, and trade orders route to store staff.' },
    ],
    handover: 'Chargebacks, supplier terms, and exception refunds are strictly owner-approved.',
  },
  {
    id: 'clinic',
    label: 'Clinics & Practices',
    example: 'Dental, veterinary, or medical admin intake',
    steps: [
      { label: 'Clinic Website', detail: 'Calm, accessible site clarifies routine care, hours, and emergency rules.' },
      { label: 'Admin Enquiry', detail: 'AI receptionist captures new patient or booster booking preferences.' },
      { label: 'Recall & Reminders', detail: 'Opt-in email reminders reduce missed appointments and manual calling.' },
      { label: 'Front-Desk Summary', detail: 'Structured callback log arrives neatly for weekday morning review.' },
      { label: 'Human Handover', detail: 'Symptoms, swelling, prescriptions, and clinical questions go straight to staff.' },
    ],
    handover: 'Zero automated medical, dental, or veterinary diagnosis is ever generated.',
  },
  {
    id: 'realestate',
    label: 'Real Estate',
    example: 'Social listing to viewing & CRM pipeline',
    steps: [
      { label: 'Social & Listing', detail: 'Buyer sees property showcase on social media and opens dedicated listing page.' },
      { label: 'Enquiry & Reply', detail: 'Web or WhatsApp enquiry receives factual acknowledgement right away.' },
      { label: 'Qualification', detail: 'Captures timeframe, preferred area, and buying readiness upfront.' },
      { label: 'Viewing & CRM', detail: 'Appointment slot syncs to calendar and structured lead card enters CRM.' },
      { label: 'Human Handover', detail: 'Price offers, contracts, and mortgage talks transfer to senior agents.' },
    ],
    handover: 'Negotiations, legal disclosures, and financial discussions always remain human-led.',
  },
];

export function BusinessAutomationFlow() {
  const [trackId, setTrackId] = useState('automation');
  const [stepIndex, setStepIndex] = useState(0);

  const track = FLOW_TRACKS.find((t) => t.id === trackId) ?? FLOW_TRACKS[0];
  const currentStep = track.steps[stepIndex] ?? track.steps[0];
  const isHandover = stepIndex === track.steps.length - 1;

  return (
    <div className="bg-white border border-[#E5E3DC] rounded-xl overflow-hidden">
      <div className="px-6 py-4 bg-[#FAF9F6] border-b border-[#E5E3DC] flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap gap-2">
          {FLOW_TRACKS.map((t) => (
            <button
              key={t.id}
              type="button"
              onClick={() => {
                setTrackId(t.id);
                setStepIndex(0);
              }}
              className={`px-3.5 py-1.5 text-[13px] font-medium rounded-md cursor-pointer transition-colors whitespace-nowrap ${
                trackId === t.id
                  ? 'bg-[#14532D] text-white'
                  : 'bg-white border border-[#E5E3DC] text-[#4A524C] hover:text-[#171A18]'
              }`}
            >
              {t.label}
            </button>
          ))}
        </div>
        <span className="text-[12px] text-[#68706A]">{track.example}</span>
      </div>

      <div className="p-6 space-y-6">
        <div className="grid grid-cols-1 sm:grid-cols-5 gap-2.5">
          {track.steps.map((st, i) => {
            const active = i === stepIndex;
            const last = i === track.steps.length - 1;
            return (
              <button
                key={st.label}
                type="button"
                onClick={() => setStepIndex(i)}
                className={`p-3.5 rounded-lg border text-left cursor-pointer transition-colors ${
                  active
                    ? last
                      ? 'bg-[#FEFCE8] border-[#CA8A04] text-[#854D0E]'
                      : 'bg-[#171A18] border-[#171A18] text-white'
                    : 'bg-[#FAF9F6] border-[#E5E3DC] text-[#4A524C] hover:border-[#14532D]'
                }`}
              >
                <div className="text-[11px] font-mono-tech opacity-75 tabular-nums">0{i + 1}</div>
                <div className="text-[13px] font-semibold mt-1">{st.label}</div>
              </button>
            );
          })}
        </div>

        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-5 p-5 rounded-lg bg-[#EFF4F1] border border-[#D4DFD8]">
          <div className="space-y-1.5 max-w-2xl">
            <div className="text-[12px] font-medium text-[#14532D]">
              Step {stepIndex + 1} of {track.steps.length} · {track.label}
            </div>
            <h4 className="text-[18px] font-semibold text-[#171A18]">{currentStep.label}</h4>
            <p className="text-[14px] text-[#4A524C] leading-relaxed">{currentStep.detail}</p>
            {isHandover && (
              <div className="flex items-start gap-2 pt-2 text-[13px] text-[#854D0E] font-medium">
                <ShieldAlert className="w-4 h-4 shrink-0 mt-0.5" />
                <span>{track.handover}</span>
              </div>
            )}
          </div>

          <button
            type="button"
            onClick={() =>
              setStepIndex((prev) => (prev + 1) % track.steps.length)
            }
            className="inline-flex items-center gap-1.5 px-4 py-2.5 bg-[#171A18] text-white text-[13px] font-semibold rounded-md hover:bg-[#14532D] transition-colors cursor-pointer self-start md:self-auto shrink-0 whitespace-nowrap"
          >
            {isHandover ? 'Restart Flow' : 'Next Step'}
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </div>
  );
}
