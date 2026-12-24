import { useEffect, useState } from 'react';
import {
  ArrowRight,
  Calendar,
  CheckCircle2,
  Database,
  Globe,
  MessageSquare,
  Pause,
  Play,
  RotateCcw,
  ShieldAlert,
  Smartphone,
  UserCheck,
  Users,
} from 'lucide-react';
import { ASSETS } from '../data/assets';
import { ImageWithFallback } from './ImageWithFallback';

type ScenarioId = 'buyer' | 'tenant' | 'investor';

interface ScenarioConfig {
  id: ScenarioId;
  label: string;
  person: string;
  sourceChannel: string;
  propertyTitle: string;
  propertyRef: string;
  priceText: string;
  enquiryNote: string;
  budget: string;
  timeframe: string;
  funding: string;
  handoverTopic: string;
  handoverSummary: string;
  agentName: string;
  agentRole: string;
}

const SCENARIOS: Record<ScenarioId, ScenarioConfig> = {
  buyer: {
    id: 'buyer',
    label: 'Residential Buyer',
    person: 'Claire Bennett',
    sourceChannel: 'Instagram Reel',
    propertyTitle: 'Saltmeadow Limestone House',
    propertyRef: 'AC-2041',
    priceText: '$3,450,000 guide',
    enquiryNote: 'Saw the twilight clip on Instagram. Could we arrange a private viewing next week?',
    budget: '$3.0M – $3.6M',
    timeframe: 'Moving within 90 days',
    funding: 'Mortgage approved in principle',
    handoverTopic: 'Price negotiation & solicitor contract terms',
    handoverSummary:
      'Buyer asked about flexibility on asking price and early completion timelines. Automation paused immediately and assigned senior listing partner with full thread history.',
    agentName: 'Martin Cole',
    agentRole: 'Senior Listing Partner',
  },
  tenant: {
    id: 'tenant',
    label: 'Commercial Tenant',
    person: 'David Okafor',
    sourceChannel: 'LinkedIn / Facebook Post',
    propertyTitle: 'One Canal Plaza — Suite 8B',
    propertyRef: 'MER-08B',
    priceText: '$48 / sq ft annual',
    enquiryNote: 'Looking for ~6,000 sq ft studio office near transit for a 32-person team.',
    budget: '$280k – $340k / yr lease',
    timeframe: 'Target occupancy: Q3',
    funding: 'Corporate lease covenant',
    handoverTopic: 'Rent-free fit-out period & lease break clause',
    handoverSummary:
      'Prospect asked for a 6-month rent-free fit-out period and custom break option. Escalated directly to commercial leasing director; no automated terms quoted.',
    agentName: 'Priya Nair',
    agentRole: 'Commercial Leasing Director',
  },
  investor: {
    id: 'investor',
    label: 'Property Investor',
    person: 'Tomasz Nowak',
    sourceChannel: 'YouTube Property Walkthrough',
    propertyTitle: 'Solstice Wharf — Phase 1',
    propertyRef: 'SW-B0402',
    priceText: '$690,000 release guide',
    enquiryNote: 'Interested in reviewing two-bedroom harbour units and payment milestones.',
    budget: '$1.2M – $2.0M allocation',
    timeframe: 'Long-term hold (5–10 yrs)',
    funding: 'Cash & partial financing',
    handoverTopic: 'Tax structuring, escrow & contract milestones',
    handoverSummary:
      'Investor requested cross-border tax guidance and off-plan deposit structure. Automation halted financial discussion and booked a call with the advisory lead.',
    agentName: 'Sarah Jenkins',
    agentRole: 'Investment Sales Lead',
  },
};

const STAGES = [
  { id: 0, shortLabel: 'Social Discovery', icon: Smartphone, isHuman: false },
  { id: 1, shortLabel: 'Property Website', icon: Globe, isHuman: false },
  { id: 2, shortLabel: 'Enquiry Form', icon: MessageSquare, isHuman: false },
  { id: 3, shortLabel: 'Auto Response', icon: CheckCircle2, isHuman: false },
  { id: 4, shortLabel: 'Qualification', icon: UserCheck, isHuman: false },
  { id: 5, shortLabel: 'Viewing Slot', icon: Calendar, isHuman: false },
  { id: 6, shortLabel: 'CRM Pipeline', icon: Database, isHuman: false },
  { id: 7, shortLabel: 'Human Handover', icon: Users, isHuman: true },
];

const VIEWING_SLOTS = [
  'Tue 10:30 AM',
  'Wed 2:00 PM',
  'Thu 4:30 PM',
  'Fri 11:00 AM',
];

export function ConnectedSystemSim() {
  const [scenarioId, setScenarioId] = useState<ScenarioId>('buyer');
  const [activeStage, setActiveStage] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [selectedSlot, setSelectedSlot] = useState(VIEWING_SLOTS[1]);
  const [sensitiveTriggered, setSensitiveTriggered] = useState(false);

  const scenario = SCENARIOS[scenarioId];

  useEffect(() => {
    if (!isPlaying) return;
    const timer = window.setInterval(() => {
      setActiveStage((prev) => {
        if (prev >= STAGES.length - 1) {
          setIsPlaying(false);
          return prev;
        }
        return prev + 1;
      });
    }, 1800);
    return () => window.clearInterval(timer);
  }, [isPlaying]);

  const handleScenarioChange = (id: ScenarioId) => {
    setScenarioId(id);
    setActiveStage(0);
    setIsPlaying(false);
    setSensitiveTriggered(false);
  };

  const handleTriggerHandover = () => {
    setIsPlaying(false);
    setSensitiveTriggered(true);
    setActiveStage(7);
  };

  const handleReset = () => {
    setIsPlaying(false);
    setSensitiveTriggered(false);
    setActiveStage(0);
  };

  const renderStageDetail = () => {
    switch (activeStage) {
      case 0:
        return (
          <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-center">
            <div className="md:col-span-5 rounded-lg overflow-hidden border border-[#E2E8F0] bg-[#0B1117]">
              <div className="aspect-[4/3] relative">
                <ImageWithFallback
                  src={
                    scenarioId === 'tenant'
                      ? ASSETS.commercialTower
                      : scenarioId === 'investor'
                      ? ASSETS.developerWaterfront
                      : ASSETS.heroRealEstate
                  }
                  alt={scenario.propertyTitle}
                />
                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent p-4 text-white">
                  <p className="text-[12px] text-white/80">{scenario.sourceChannel}</p>
                  <p className="text-[15px] font-semibold mt-0.5">{scenario.propertyTitle}</p>
                </div>
              </div>
            </div>
            <div className="md:col-span-7 space-y-4">
              <div className="text-[13px] text-[#475569]">
                Stage 1 of 8 · Social discovery
              </div>
              <h4 className="text-[22px] font-semibold text-[#0F172A]">
                A prospective client discovers your property on social media
              </h4>
              <p className="text-[15px] text-[#475569] leading-relaxed">
                <strong>{scenario.person}</strong> sees a short-form post published from your central
                listing workflow via <strong>{scenario.sourceChannel}</strong>. Instead of losing
                attention in comments, the post links straight to a dedicated property page with a
                tracked reference code (<span className="font-mono-tech">{scenario.propertyRef}</span>).
              </p>
              <div className="pt-2 border-t border-[#E2E8F0] flex flex-wrap gap-x-6 gap-y-2 text-[13px] text-[#334155]">
                <span>Tracked reference: <strong className="font-mono-tech">{scenario.propertyRef}</strong></span>
                <span>Channel: <strong>{scenario.sourceChannel}</strong></span>
              </div>
            </div>
          </div>
        );

      case 1:
        return (
          <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-start">
            <div className="md:col-span-6 border border-[#E2E8F0] rounded-lg overflow-hidden bg-white">
              <div className="h-8 px-3 bg-[#F1F5F9] border-b border-[#E2E8F0] flex items-center gap-2 text-[12px] text-[#64748B] font-mono-tech">
                <span>property-website / listings / {scenario.propertyRef.toLowerCase()}</span>
              </div>
              <div className="p-5 space-y-4">
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <h5 className="text-[17px] font-semibold text-[#0F172A]">{scenario.propertyTitle}</h5>
                    <p className="text-[13px] text-[#475569] mt-0.5 tabular-nums">{scenario.priceText}</p>
                  </div>
                  <span className="text-[12px] font-mono-tech text-[#475569] shrink-0">
                    {scenario.propertyRef}
                  </span>
                </div>
                <div className="grid grid-cols-3 gap-3 py-3 border-y border-[#E2E8F0] text-[13px]">
                  <div>
                    <div className="text-[#64748B] text-[12px]">Floor plans</div>
                    <div className="font-medium text-[#0F172A]">Included</div>
                  </div>
                  <div>
                    <div className="text-[#64748B] text-[12px]">Availability</div>
                    <div className="font-medium text-[#0F172A]">Open for tours</div>
                  </div>
                  <div>
                    <div className="text-[#64748B] text-[12px]">Enquiry</div>
                    <div className="font-medium text-[#1E3A8A]">Direct / WhatsApp</div>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => setActiveStage(2)}
                  className="w-full py-2.5 px-4 bg-[#0F172A] text-white text-[13px] font-semibold rounded-md hover:bg-[#1E3A8A] transition-colors cursor-pointer"
                >
                  Open Enquiry Form
                </button>
              </div>
            </div>
            <div className="md:col-span-6 space-y-4">
              <div className="text-[13px] text-[#475569]">
                Stage 2 of 8 · Dedicated property page
              </div>
              <h4 className="text-[22px] font-semibold text-[#0F172A]">
                Fast mobile page answers key questions upfront
              </h4>
              <p className="text-[15px] text-[#475569] leading-relaxed">
                Rather than dropping prospects onto a generic homepage, the link opens the exact
                listing with clean specs, key dimensions, and one clear call to action. Both web
                form and WhatsApp options keep the property reference attached automatically.
              </p>
            </div>
          </div>
        );

      case 2:
        return (
          <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-start">
            <div className="md:col-span-6 bg-[#F8FAFC] border border-[#E2E8F0] rounded-lg p-5 space-y-3.5">
              <div className="text-[13px] font-semibold text-[#0F172A]">Captured enquiry payload</div>
              <div className="space-y-2.5 text-[14px]">
                <div className="flex justify-between gap-4 py-1.5 border-b border-[#E2E8F0]">
                  <span className="text-[#64748B]">Name</span>
                  <span className="font-medium text-[#0F172A]">{scenario.person}</span>
                </div>
                <div className="flex justify-between gap-4 py-1.5 border-b border-[#E2E8F0]">
                  <span className="text-[#64748B]">Property ref</span>
                  <span className="font-mono-tech text-[#0F172A]">{scenario.propertyRef}</span>
                </div>
                <div className="flex justify-between gap-4 py-1.5 border-b border-[#E2E8F0]">
                  <span className="text-[#64748B]">Source</span>
                  <span className="font-medium text-[#0F172A]">{scenario.sourceChannel}</span>
                </div>
                <div className="pt-1">
                  <span className="text-[#64748B] text-[12px] block mb-1">Enquiry message</span>
                  <p className="text-[13px] text-[#0F172A] bg-white p-3 rounded border border-[#E2E8F0]">
                    &ldquo;{scenario.enquiryNote}&rdquo;
                  </p>
                </div>
              </div>
            </div>
            <div className="md:col-span-6 space-y-4">
              <div className="text-[13px] text-[#475569]">
                Stage 3 of 8 · Enquiry submitted
              </div>
              <h4 className="text-[22px] font-semibold text-[#0F172A]">
                Structured capture replaces loose inbox emails
              </h4>
              <p className="text-[15px] text-[#475569] leading-relaxed">
                Every enquiry is recorded with its exact property ID, original source channel, and
                timestamp. Your team immediately knows which listing and marketing channel produced
                the conversation.
              </p>
            </div>
          </div>
        );

      case 3:
        return (
          <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-start">
            <div className="md:col-span-6 space-y-3">
              <div className="bg-white border border-[#E2E8F0] rounded-lg p-4 space-y-2">
                <div className="flex items-center justify-between text-[12px] text-[#64748B]">
                  <span className="font-semibold text-[#166534]">Simulated WhatsApp Reply</span>
                  <span>Immediate acknowledgement</span>
                </div>
                <p className="text-[14px] text-[#0F172A] leading-relaxed">
                  Hello {scenario.person.split(' ')[0]}, thank you for enquiring about{' '}
                  <strong>{scenario.propertyTitle}</strong> ({scenario.propertyRef}). The property is
                  currently available. Would you like to share your preferred timeframe so we can
                  offer suitable viewing times?
                </p>
              </div>
              <div className="bg-[#F8FAFC] border border-[#E2E8F0] rounded-lg p-4 space-y-1.5">
                <div className="text-[12px] text-[#64748B] font-medium">Parallel email sent</div>
                <p className="text-[13px] text-[#334155]">
                  Subject: Property details &amp; viewing options — {scenario.propertyTitle}
                </p>
              </div>
            </div>
            <div className="md:col-span-6 space-y-4">
              <div className="text-[13px] text-[#475569]">
                Stage 4 of 8 · Automated response
              </div>
              <h4 className="text-[22px] font-semibold text-[#0F172A]">
                Warm, factual acknowledgement without making prospects wait
              </h4>
              <p className="text-[15px] text-[#475569] leading-relaxed">
                Even if your team is mid-viewing or closed for the evening, the prospect receives a
                clear confirmation, listing summary, and direct next step. Automation only shares
                verified facts — never pricing promises or legal interpretations.
              </p>
            </div>
          </div>
        );

      case 4:
        return (
          <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-start">
            <div className="md:col-span-6 bg-white border border-[#E2E8F0] rounded-lg p-5 space-y-3">
              <div className="text-[13px] font-semibold text-[#0F172A]">Qualification summary</div>
              <div className="space-y-2.5 text-[14px]">
                <div className="flex justify-between gap-4 py-2 border-b border-[#E2E8F0]">
                  <span className="text-[#64748B]">Budget / allocation</span>
                  <span className="font-medium text-[#0F172A] tabular-nums">{scenario.budget}</span>
                </div>
                <div className="flex justify-between gap-4 py-2 border-b border-[#E2E8F0]">
                  <span className="text-[#64748B]">Target timeframe</span>
                  <span className="font-medium text-[#0F172A]">{scenario.timeframe}</span>
                </div>
                <div className="flex justify-between gap-4 py-2 border-b border-[#E2E8F0]">
                  <span className="text-[#64748B]">Readiness</span>
                  <span className="font-medium text-[#0F172A]">{scenario.funding}</span>
                </div>
                <div className="flex justify-between gap-4 pt-2">
                  <span className="text-[#64748B]">Handover check</span>
                  <span className="font-medium text-[#166534]">Clear for viewing</span>
                </div>
              </div>
            </div>
            <div className="md:col-span-6 space-y-4">
              <div className="text-[13px] text-[#475569]">
                Stage 5 of 8 · Automated lead qualification
              </div>
              <h4 className="text-[22px] font-semibold text-[#0F172A]">
                Agents receive context before picking up the phone
              </h4>
              <p className="text-[15px] text-[#475569] leading-relaxed">
                Two or three plain questions establish budget alignment, moving timeframe, and
                purchase readiness. If the enquiry raises price negotiation, contract wording, or
                complex financing, it skips straight to a human specialist.
              </p>
            </div>
          </div>
        );

      case 5:
        return (
          <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-start">
            <div className="md:col-span-6 bg-white border border-[#E2E8F0] rounded-lg p-5 space-y-4">
              <div className="flex items-center justify-between">
                <span className="text-[13px] font-semibold text-[#0F172A]">Select a sample viewing slot</span>
                <span className="text-[12px] text-[#64748B]">Interactive preview</span>
              </div>
              <div className="grid grid-cols-2 gap-2.5">
                {VIEWING_SLOTS.map((slot) => {
                  const active = selectedSlot === slot;
                  return (
                    <button
                      key={slot}
                      type="button"
                      onClick={() => setSelectedSlot(slot)}
                      className={`py-2.5 px-3 rounded-md text-[13px] font-medium border transition-colors cursor-pointer tabular-nums ${
                        active
                          ? 'bg-[#0F172A] text-white border-[#0F172A]'
                          : 'bg-[#F8FAFC] text-[#334155] border-[#E2E8F0] hover:border-[#0F172A]'
                      }`}
                    >
                      {slot}
                    </button>
                  );
                })}
              </div>
              <div className="pt-3 border-t border-[#E2E8F0] text-[13px] text-[#334155]">
                Selected appointment: <strong className="text-[#0F172A]">{selectedSlot}</strong> ·
                Assigned host: <strong>{scenario.agentName}</strong>
              </div>
            </div>
            <div className="md:col-span-6 space-y-4">
              <div className="text-[13px] text-[#475569]">
                Stage 6 of 8 · Viewing scheduled
              </div>
              <h4 className="text-[22px] font-semibold text-[#0F172A]">
                Zero back-and-forth emails to confirm a viewing
              </h4>
              <p className="text-[15px] text-[#475569] leading-relaxed">
                Calendar rules keep travel buffers between properties, send clear arrival notes, and
                queue a polite 24-hour reminder so both the client and agent stay coordinated.
              </p>
            </div>
          </div>
        );

      case 6:
        return (
          <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-start">
            <div className="md:col-span-6 bg-[#0B1117] text-white rounded-lg p-5 space-y-4">
              <div className="flex items-center justify-between border-b border-white/10 pb-3">
                <span className="text-[13px] font-semibold">CRM Record Created</span>
                <span className="font-mono-tech text-[12px] text-slate-400">
                  {scenario.propertyRef}
                </span>
              </div>
              <div className="space-y-2.5 text-[13px]">
                <div className="flex justify-between gap-4">
                  <span className="text-slate-400">Contact</span>
                  <span className="text-white font-medium">{scenario.person}</span>
                </div>
                <div className="flex justify-between gap-4">
                  <span className="text-slate-400">Stage</span>
                  <span className="text-blue-300 font-medium">Viewing Booked</span>
                </div>
                <div className="flex justify-between gap-4">
                  <span className="text-slate-400">Appointment</span>
                  <span className="text-white tabular-nums">{selectedSlot}</span>
                </div>
                <div className="flex justify-between gap-4">
                  <span className="text-slate-400">Assigned owner</span>
                  <span className="text-white">{scenario.agentName}</span>
                </div>
                <div className="flex justify-between gap-4 pt-2 border-t border-white/10">
                  <span className="text-slate-400">Next automated step</span>
                  <span className="text-slate-200">24h reminder + post-viewing note</span>
                </div>
              </div>
            </div>
            <div className="md:col-span-6 space-y-4">
              <div className="text-[13px] text-[#475569]">
                Stage 7 of 8 · Real estate CRM pipeline
              </div>
              <h4 className="text-[22px] font-semibold text-[#0F172A]">
                Everything lands cleanly inside one shared sales pipeline
              </h4>
              <p className="text-[15px] text-[#475569] leading-relaxed">
                Your CRM tracks the original social channel, full enquiry transcript, qualification
                answers, and confirmed viewing time. Automated follow-ups stay queued until the
                moment a sensitive topic requires personal human judgment.
              </p>
            </div>
          </div>
        );

      case 7:
      default:
        return (
          <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-start">
            <div className="md:col-span-6 bg-[#FEFCE8] border border-[#CA8A04]/40 rounded-lg p-5 space-y-3.5">
              <div className="flex items-center gap-2 text-[#854D0E] text-[13px] font-semibold">
                <ShieldAlert className="w-4 h-4 shrink-0" />
                <span>
                  {sensitiveTriggered
                    ? 'Sensitive topic detected — Automation paused'
                    : 'Human handover boundary active'}
                </span>
              </div>
              <div className="text-[14px] text-[#0F172A] font-semibold">
                Trigger: {scenario.handoverTopic}
              </div>
              <p className="text-[14px] text-[#334155] leading-relaxed">
                {scenario.handoverSummary}
              </p>
              <div className="pt-3 border-t border-[#CA8A04]/30 flex flex-wrap justify-between gap-2 text-[13px]">
                <span className="text-[#475569]">
                  Assigned to: <strong className="text-[#0F172A]">{scenario.agentName}</strong> ({scenario.agentRole})
                </span>
                <span className="font-medium text-[#854D0E]">Automated replies frozen</span>
              </div>
            </div>
            <div className="md:col-span-6 space-y-4">
              <div className="text-[13px] text-[#854D0E] font-medium">
                Stage 8 of 8 · Mandatory human handover
              </div>
              <h4 className="text-[22px] font-semibold text-[#0F172A]">
                Real people handle negotiations, contracts, and financial advice
              </h4>
              <p className="text-[15px] text-[#475569] leading-relaxed">
                Practical automation handles the repetitive chasing and organization — never the
                high-trust decisions that close property deals. Price negotiations, legal contracts,
                deposit arrangements, and mortgage discussions always transfer cleanly to your team
                with the complete dossier attached.
              </p>
              <div className="grid grid-cols-2 gap-3 text-[13px] text-[#334155] pt-1">
                <span>· Price negotiations &amp; offers</span>
                <span>· Contracts &amp; legal clauses</span>
                <span>· Mortgage &amp; finance advice</span>
                <span>· Custom tenant exceptions</span>
              </div>
            </div>
          </div>
        );
    }
  };

  return (
    <div className="bg-white border border-[#E2E8F0] rounded-xl overflow-hidden">
      {/* Control Bar */}
      <div className="px-5 sm:px-7 py-5 bg-[#F8FAFC] border-b border-[#E2E8F0] flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
        <div className="flex flex-wrap items-center gap-2">
          {(Object.keys(SCENARIOS) as ScenarioId[]).map((id) => {
            const active = scenarioId === id;
            return (
              <button
                key={id}
                type="button"
                onClick={() => handleScenarioChange(id)}
                className={`px-3.5 py-2 text-[13px] font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  active
                    ? 'bg-[#0F172A] text-white'
                    : 'bg-white text-[#475569] border border-[#E2E8F0] hover:text-[#0F172A]'
                }`}
              >
                {SCENARIOS[id].label}
              </button>
            );
          })}
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <button
            type="button"
            onClick={() => setIsPlaying((p) => !p)}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 text-[13px] font-semibold bg-[#1E3A8A] text-white rounded-md hover:bg-[#1D4ED8] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            {isPlaying ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
            {isPlaying ? 'Pause' : 'Play Flow'}
          </button>
          <button
            type="button"
            onClick={handleTriggerHandover}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 text-[13px] font-medium bg-[#FEFCE8] text-[#854D0E] border border-[#CA8A04]/40 rounded-md hover:bg-[#FEF9C3] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            <ShieldAlert className="w-3.5 h-3.5" />
            Test Human Handover
          </button>
          <button
            type="button"
            onClick={handleReset}
            className="inline-flex items-center gap-1.5 px-3 py-2 text-[13px] font-medium text-[#475569] bg-white border border-[#E2E8F0] rounded-md hover:text-[#0F172A] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            aria-label="Reset simulation"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            Reset
          </button>
        </div>
      </div>

      {/* Interactive Stage Rail */}
      <div className="px-5 sm:px-7 py-5 border-b border-[#E2E8F0] overflow-x-auto thin-scroll">
        <div className="grid grid-cols-4 lg:grid-cols-8 gap-2 min-w-[680px]">
          {STAGES.map((stage) => {
            const Icon = stage.icon;
            const isCurrent = activeStage === stage.id;
            const isCompleted = activeStage > stage.id;

            return (
              <button
                key={stage.id}
                type="button"
                onClick={() => {
                  setIsPlaying(false);
                  if (stage.id !== 7) setSensitiveTriggered(false);
                  setActiveStage(stage.id);
                }}
                className={`text-left p-3 rounded-lg border transition-colors cursor-pointer ${
                  isCurrent
                    ? stage.isHuman
                      ? 'bg-[#FEFCE8] border-[#CA8A04] text-[#854D0E]'
                      : 'bg-[#0F172A] border-[#0F172A] text-white'
                    : isCompleted
                    ? 'bg-[#F1F5F9] border-[#CBD5E1] text-[#0F172A]'
                    : 'bg-white border-[#E2E8F0] text-[#475569] hover:border-[#94A3B8]'
                }`}
              >
                <div className="flex items-center justify-between mb-2">
                  <span
                    className={`text-[11px] font-mono-tech tabular-nums ${
                      isCurrent
                        ? stage.isHuman
                          ? 'text-[#854D0E]'
                          : 'text-slate-300'
                        : 'text-[#64748B]'
                    }`}
                  >
                    0{stage.id + 1}
                  </span>
                  <Icon className="w-3.5 h-3.5 shrink-0" />
                </div>
                <div className="text-[12px] font-semibold leading-tight">
                  {stage.shortLabel}
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Active Stage Interactive Panel */}
      <div className="px-5 sm:px-7 py-8 min-h-[290px] flex flex-col justify-between animate-settle" key={`${scenarioId}-${activeStage}-${sensitiveTriggered}`}>
        {renderStageDetail()}

        <div className="mt-8 pt-5 border-t border-[#E2E8F0] flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
          <span className="text-[12px] text-[#64748B]">
            Interactive simulation using fictional property data. No live messages or emails are sent.
          </span>
          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              disabled={activeStage === 0}
              onClick={() => {
                setIsPlaying(false);
                setActiveStage((s) => Math.max(0, s - 1));
              }}
              className="px-3.5 py-2 text-[13px] font-medium border border-[#E2E8F0] rounded-md text-[#334155] hover:bg-[#F8FAFC] disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer"
            >
              Previous
            </button>
            <button
              type="button"
              disabled={activeStage === STAGES.length - 1}
              onClick={() => {
                setIsPlaying(false);
                setActiveStage((s) => Math.min(STAGES.length - 1, s + 1));
              }}
              className="inline-flex items-center gap-1.5 px-4 py-2 text-[13px] font-semibold bg-[#0F172A] text-white rounded-md hover:bg-[#1E3A8A] disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer"
            >
              Next Stage
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
