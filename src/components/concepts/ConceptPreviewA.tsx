import { useState } from 'react';
import {
  Check,
  PhoneCall,
  RotateCcw,
  Send,
  ShieldAlert,
} from 'lucide-react';
import { ASSETS } from '../../data/assets';
import { ImageWithFallback } from '../ImageWithFallback';

// 01. Luxury Residential Property Website
export function LuxuryResidentialDemo() {
  const [unit, setUnit] = useState<'sqft' | 'sqm'>('sqft');
  const [selectedRoom, setSelectedRoom] = useState(0);
  const [requested, setRequested] = useState(false);
  const [buyerName, setBuyerName] = useState('');
  const [preferredDay, setPreferredDay] = useState('Saturday morning');

  const rooms = [
    {
      name: 'South Courtyard & Pool',
      src: ASSETS.heroRealEstate,
      note: '22m heated limestone lap pool facing west over coastal ridge.',
    },
    {
      name: 'Main Living Pavilion',
      src: ASSETS.luxuryInterior,
      note: 'Double-height travertine fireplace with floor-to-ceiling glazing.',
    },
    {
      name: 'Twilight Aerial Aspect',
      src: ASSETS.aerialEstate,
      note: 'Elevated 1.4-acre terraced grounds with olive groves and private drive.',
    },
  ];

  const area = unit === 'sqft' ? '4,973 sq ft' : '462 sq m';
  const plot = unit === 'sqft' ? '1.4 acres' : '0.57 hectares';

  return (
    <div className="bg-[#FAFAF9] text-[#1C1917] rounded-xl border border-[#E7E5E4] overflow-hidden">
      <div className="px-6 py-4 bg-white border-b border-[#E7E5E4] flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <span className="font-display font-bold tracking-[0.14em] text-[13px] text-[#1C1917]">
            ALDER &amp; CREST
          </span>
          <span className="text-[#A8A29E]">·</span>
          <span className="text-[12px] text-[#57534E]">Ref AC-2041 · Fictional Listing</span>
        </div>
        <div className="flex items-center gap-1 bg-[#F5F5F4] p-1 rounded-md">
          {(['sqft', 'sqm'] as const).map((u) => (
            <button
              key={u}
              type="button"
              onClick={() => setUnit(u)}
              className={`px-2.5 py-1 text-[12px] font-medium rounded cursor-pointer transition-colors ${
                unit === u ? 'bg-white text-[#1C1917] shadow-sm' : 'text-[#57534E]'
              }`}
            >
              {u === 'sqft' ? 'sq ft' : 'sq m'}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12">
        <div className="lg:col-span-7 relative">
          <div className="aspect-[16/10] bg-[#1C1917]">
            <ImageWithFallback src={rooms[selectedRoom].src} alt={rooms[selectedRoom].name} />
          </div>
          <div className="p-4 bg-white border-t border-[#E7E5E4] flex flex-wrap gap-2">
            {rooms.map((room, idx) => (
              <button
                key={room.name}
                type="button"
                onClick={() => setSelectedRoom(idx)}
                className={`px-3 py-1.5 text-[12px] font-medium rounded border cursor-pointer transition-colors ${
                  selectedRoom === idx
                    ? 'bg-[#1C1917] text-white border-[#1C1917]'
                    : 'bg-white text-[#44403C] border-[#D6D3D1] hover:border-[#1C1917]'
                }`}
              >
                {room.name}
              </button>
            ))}
          </div>
        </div>

        <div className="lg:col-span-5 p-6 space-y-5 border-t lg:border-t-0 lg:border-l border-[#E7E5E4]">
          <div>
            <p className="text-[12px] text-[#926F34] font-medium">West Harbor Ridge · Private Guide</p>
            <h4 className="text-[22px] font-semibold mt-1 text-[#1C1917]">
              Saltmeadow Limestone House
            </h4>
            <p className="text-[18px] font-medium text-[#44403C] mt-1 tabular-nums">$3,450,000</p>
          </div>

          <p className="text-[14px] text-[#57534E] leading-relaxed">{rooms[selectedRoom].note}</p>

          <div className="grid grid-cols-3 gap-3 py-3 border-y border-[#E7E5E4] text-[13px]">
            <div>
              <span className="text-[11px] text-[#78716C] block">Bedrooms</span>
              <span className="font-semibold tabular-nums">5 Suites</span>
            </div>
            <div>
              <span className="text-[11px] text-[#78716C] block">Internal</span>
              <span className="font-semibold tabular-nums">{area}</span>
            </div>
            <div>
              <span className="text-[11px] text-[#78716C] block">Grounds</span>
              <span className="font-semibold tabular-nums">{plot}</span>
            </div>
          </div>

          {!requested ? (
            <form
              onSubmit={(e) => {
                e.preventDefault();
                setRequested(true);
              }}
              className="space-y-3"
            >
              <div className="text-[13px] font-semibold text-[#1C1917]">
                Request private viewing (simulation)
              </div>
              <input
                type="text"
                required
                value={buyerName}
                onChange={(e) => setBuyerName(e.target.value)}
                placeholder="Your name"
                className="w-full px-3 py-2 text-[13px] bg-white border border-[#D6D3D1] rounded-md focus:outline-none focus:border-[#1C1917]"
              />
              <select
                value={preferredDay}
                onChange={(e) => setPreferredDay(e.target.value)}
                className="w-full px-3 py-2 text-[13px] bg-white border border-[#D6D3D1] rounded-md"
              >
                <option>Saturday morning</option>
                <option>Weekday afternoon</option>
                <option>Private video walkthrough</option>
              </select>
              <button
                type="submit"
                className="w-full py-2.5 bg-[#1C1917] text-white text-[13px] font-semibold rounded-md hover:bg-[#926F34] transition-colors cursor-pointer"
              >
                Send Viewing Request
              </button>
            </form>
          ) : (
            <div className="p-4 bg-[#F5F5F4] border border-[#D6D3D1] rounded-md space-y-2">
              <div className="flex items-center gap-2 text-[13px] font-semibold text-[#1C1917]">
                <Check className="w-4 h-4 text-[#926F34]" />
                <span>Simulated viewing brief prepared</span>
              </div>
              <p className="text-[13px] text-[#57534E]">
                Brief logged for <strong>{buyerName || 'Guest'}</strong> requesting{' '}
                <strong>{preferredDay}</strong>. Negotiation and solicitor questions route straight
                to the listing partner.
              </p>
              <button
                type="button"
                onClick={() => setRequested(false)}
                className="text-[12px] font-medium underline underline-offset-4 text-[#1C1917] cursor-pointer"
              >
                Reset demo form
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

// 02. Commercial Real Estate Listing Platform
export function CommercialPlatformDemo() {
  const [sector, setSector] = useState<'All' | 'Office' | 'Retail' | 'Industrial'>('All');
  const [shortlist, setShortlist] = useState<string[]>(['MER-08B']);

  const units = [
    {
      code: 'MER-08B',
      building: 'One Canal Plaza',
      sector: 'Office',
      area: 6400,
      rent: 48,
      service: 9.5,
      status: 'Available',
    },
    {
      code: 'MER-02R',
      building: 'Harbour Arcade',
      sector: 'Retail',
      area: 2150,
      rent: 62,
      service: 11.0,
      status: 'Available',
    },
    {
      code: 'MER-14L',
      building: 'North Dock Hub',
      sector: 'Industrial',
      area: 14200,
      rent: 24,
      service: 4.5,
      status: 'Available',
    },
    {
      code: 'MER-11A',
      building: 'Quayside Tower',
      sector: 'Office',
      area: 3800,
      rent: 51,
      service: 10.0,
      status: 'Under review',
    },
  ] as const;

  const filtered = sector === 'All' ? units : units.filter((u) => u.sector === sector);

  const toggleShortlist = (code: string) => {
    setShortlist((prev) =>
      prev.includes(code) ? prev.filter((c) => c !== code) : [...prev, code]
    );
  };

  const selectedUnits = units.filter((u) => shortlist.includes(u.code));

  return (
    <div className="bg-white rounded-xl border border-[#E2E8F0] overflow-hidden">
      <div className="px-6 py-4 bg-[#F8FAFC] border-b border-[#E2E8F0] flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <span className="font-display font-bold text-[14px] text-[#0F172A]">
            Meridian Commercial Exchange
          </span>
          <span className="text-[#CBD5E1]">·</span>
          <span className="text-[12px] text-[#64748B]">Fictional Inventory</span>
        </div>
        <div className="flex flex-wrap gap-1.5">
          {(['All', 'Office', 'Retail', 'Industrial'] as const).map((s) => (
            <button
              key={s}
              type="button"
              onClick={() => setSector(s)}
              className={`px-3 py-1.5 text-[12px] font-medium rounded-md cursor-pointer transition-colors ${
                sector === s
                  ? 'bg-[#1E3A8A] text-white'
                  : 'bg-white border border-[#E2E8F0] text-[#475569] hover:text-[#0F172A]'
              }`}
            >
              {s}
            </button>
          ))}
        </div>
      </div>

      <div className="overflow-x-auto thin-scroll">
        <table className="w-full text-left text-[13px] min-w-[600px]">
          <thead className="bg-[#F8FAFC] border-b border-[#E2E8F0] text-[12px] text-[#64748B]">
            <tr>
              <th className="py-3 px-5 font-medium">Unit / Building</th>
              <th className="py-3 px-4 font-medium">Sector</th>
              <th className="py-3 px-4 font-medium text-right">Size (sq ft)</th>
              <th className="py-3 px-4 font-medium text-right">Annual Rent / sq ft</th>
              <th className="py-3 px-4 font-medium">Status</th>
              <th className="py-3 px-5 font-medium text-right">Shortlist</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[#E2E8F0]">
            {filtered.map((unit) => {
              const pinned = shortlist.includes(unit.code);
              return (
                <tr key={unit.code} className="hover:bg-[#F8FAFC]">
                  <td className="py-3.5 px-5">
                    <div className="font-semibold text-[#0F172A]">{unit.building}</div>
                    <div className="font-mono-tech text-[11px] text-[#64748B]">{unit.code}</div>
                  </td>
                  <td className="py-3.5 px-4 text-[#475569]">{unit.sector}</td>
                  <td className="py-3.5 px-4 text-right font-mono-tech tabular-nums text-[#0F172A]">
                    {unit.area.toLocaleString()}
                  </td>
                  <td className="py-3.5 px-4 text-right font-mono-tech tabular-nums text-[#0F172A]">
                    ${unit.rent}
                  </td>
                  <td className="py-3.5 px-4 text-[#475569]">{unit.status}</td>
                  <td className="py-3.5 px-5 text-right">
                    <button
                      type="button"
                      onClick={() => toggleShortlist(unit.code)}
                      className={`px-3 py-1.5 text-[12px] font-medium rounded-md cursor-pointer transition-colors ${
                        pinned
                          ? 'bg-[#0F172A] text-white'
                          : 'bg-[#F1F5F9] text-[#0F172A] hover:bg-[#E2E8F0]'
                      }`}
                    >
                      {pinned ? 'Shortlisted' : 'Add'}
                    </button>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      <div className="px-6 py-4 bg-[#F8FAFC] border-t border-[#E2E8F0] flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
        <div className="text-[13px] text-[#334155]">
          Shortlist brief ({selectedUnits.length}):{' '}
          <span className="font-mono-tech text-[#0F172A]">
            {selectedUnits.length > 0
              ? selectedUnits.map((u) => u.code).join(', ')
              : 'No units selected'}
          </span>
        </div>
        <div className="text-[12px] text-[#64748B] tabular-nums">
          Illustrative combined headline rent:{' '}
          <strong className="text-[#0F172A]">
            $
            {selectedUnits
              .reduce((sum, u) => sum + u.area * (u.rent + u.service), 0)
              .toLocaleString()}
            /yr
          </strong>{' '}
          (incl. service charge)
        </div>
      </div>
    </div>
  );
}

// 03. Real Estate AI Receptionist
export function AiReceptionistDemo() {
  const [afterHours, setAfterHours] = useState(true);
  const [selectedIntent, setSelectedIntent] = useState<'viewing' | 'valuation' | 'offer' | 'repair'>('viewing');

  const scripts = {
    viewing: {
      caller: 'Hi, I saw 14 Linden Terrace online and want to know if there are viewings this week.',
      reply:
        'Thank you for calling Harbourline Desk. 14 Linden Terrace is currently open for viewings on Thursday afternoon and Saturday morning. Could I take your name and preferred window so we can send confirmation?',
      action: 'Send booking link & log lead',
      escalate: false,
      summary: 'Routine viewing enquiry captured · Property ref LT-14 · No escalation required.',
    },
    valuation: {
      caller: 'We are considering selling our four-bedroom home next quarter and want an appraisal.',
      reply:
        'I would be glad to arrange a valuation call with a local listing specialist. I have noted your preferred timeframe — would morning or afternoon work best for a quick 10-minute introductory call?',
      action: 'Queue callback for listing partner',
      escalate: false,
      summary: 'Vendor appraisal enquiry · Timeframe: Next quarter · Assigned to sales team.',
    },
    offer: {
      caller: 'I want to revise my offer on 9 Cedar Courtyard and ask about an early contract exchange.',
      reply:
        'Because this relates to an active price negotiation and contract terms, I am pausing automated assistance and forwarding your call notes directly to the branch manager for a personal callback.',
      action: 'Immediate Human Handover',
      escalate: true,
      summary: 'SENSITIVE: Active offer & legal timeline · Automation paused · Routed to Branch Manager.',
    },
    repair: {
      caller: 'There is a water leak coming through the kitchen ceiling at Flat 2B right now.',
      reply:
        'This is an urgent maintenance issue. I am immediately surfacing the 24/7 duty manager emergency line and logging ticket URG-402 with priority alert.',
      action: 'Emergency Duty Line Escalation',
      escalate: true,
      summary: 'URGENT: Active water leak · Flat 2B · Escalated to on-call property manager.',
    },
  };

  const current = scripts[selectedIntent];

  return (
    <div className="bg-[#0B1117] text-white rounded-xl border border-white/10 overflow-hidden">
      <div className="px-6 py-4 border-b border-white/10 flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-2.5">
          <PhoneCall className="w-4 h-4 text-blue-300" />
          <span className="font-semibold text-[14px]">Harbourline Desk — Reception Simulator</span>
        </div>
        <button
          type="button"
          onClick={() => setAfterHours((v) => !v)}
          className={`px-3 py-1.5 text-[12px] font-medium rounded-md border cursor-pointer transition-colors ${
            afterHours
              ? 'bg-blue-950 border-blue-400/50 text-blue-200'
              : 'bg-white/5 border-white/15 text-slate-300'
          }`}
        >
          Mode: {afterHours ? 'After-Hours Cover' : 'Office Hours Overflow'}
        </button>
      </div>

      <div className="p-6 grid grid-cols-1 lg:grid-cols-12 gap-6">
        <div className="lg:col-span-5 space-y-2.5">
          <div className="text-[12px] text-slate-400 mb-3">Choose a simulated caller scenario:</div>
          {(
            [
              ['viewing', 'Viewing Enquiry'],
              ['valuation', 'Seller Valuation Request'],
              ['offer', 'Offer Negotiation (Sensitive)'],
              ['repair', 'Urgent Leak (Emergency)'],
            ] as const
          ).map(([key, label]) => (
            <button
              key={key}
              type="button"
              onClick={() => setSelectedIntent(key)}
              className={`w-full text-left px-4 py-3 rounded-lg border text-[13px] font-medium transition-colors cursor-pointer ${
                selectedIntent === key
                  ? 'bg-white text-[#0B1117] border-white'
                  : 'bg-white/5 text-slate-200 border-white/10 hover:bg-white/10'
              }`}
            >
              {label}
            </button>
          ))}
        </div>

        <div className="lg:col-span-7 space-y-4">
          <div className="bg-white/5 border border-white/10 rounded-lg p-4">
            <div className="text-[11px] text-slate-400 mb-1">Simulated Caller</div>
            <p className="text-[14px] text-slate-100 leading-relaxed">&ldquo;{current.caller}&rdquo;</p>
          </div>
          <div className="bg-[#1E3A8A]/40 border border-blue-400/30 rounded-lg p-4">
            <div className="text-[11px] text-blue-200 mb-1">
              Harbourline Reception ({afterHours ? 'After-hours greeting' : 'Overflow cover'})
            </div>
            <p className="text-[14px] text-white leading-relaxed">{current.reply}</p>
          </div>
          <div
            className={`rounded-lg p-4 border text-[13px] ${
              current.escalate
                ? 'bg-amber-950/50 border-amber-400/40 text-amber-100'
                : 'bg-white/5 border-white/10 text-slate-300'
            }`}
          >
            <div className="font-semibold flex items-center gap-2 mb-1">
              {current.escalate && <ShieldAlert className="w-4 h-4 text-amber-300" />}
              <span>Routing decision: {current.action}</span>
            </div>
            <p className="text-[12px] opacity-90">{current.summary}</p>
          </div>
        </div>
      </div>
    </div>
  );
}

// 04. WhatsApp Property Enquiry & Booking System
export function WhatsappHubDemo() {
  const [step, setStep] = useState(0);
  const [budget, setBudget] = useState<string | null>(null);
  const [slot, setSlot] = useState<string | null>(null);
  const [humanMode, setHumanMode] = useState(false);

  const reset = () => {
    setStep(0);
    setBudget(null);
    setSlot(null);
    setHumanMode(false);
  };

  return (
    <div className="bg-white rounded-xl border border-[#E2E8F0] overflow-hidden grid grid-cols-1 lg:grid-cols-12">
      <div className="lg:col-span-7 flex flex-col border-b lg:border-b-0 lg:border-r border-[#E2E8F0]">
        <div className="px-5 py-3.5 bg-[#166534] text-white flex items-center justify-between">
          <div>
            <div className="text-[14px] font-semibold">Veranda WhatsApp Hub</div>
            <div className="text-[11px] text-green-100">Simulated Business Thread</div>
          </div>
          <button
            type="button"
            onClick={reset}
            className="inline-flex items-center gap-1 text-[12px] text-white/90 hover:text-white cursor-pointer"
          >
            <RotateCcw className="w-3.5 h-3.5" /> Reset
          </button>
        </div>

        <div className="p-5 bg-[#F0FDF4] space-y-3 flex-1 min-h-[260px]">
          <div className="bg-white border border-[#DCFCE7] rounded-lg p-3 text-[13px] max-w-[85%] text-[#0F172A]">
            Hi! Thanks for messaging about <strong>Oakfield Mews (VRD-309)</strong>. It is a 3-bed
            townhouse listed at $685,000 guide. Ready to share a quick timeframe?
          </div>

          {step >= 1 && budget && (
            <>
              <div className="bg-[#DCFCE7] text-[#052E16] rounded-lg p-3 text-[13px] max-w-[75%] ml-auto">
                {budget}
              </div>
              <div className="bg-white border border-[#DCFCE7] rounded-lg p-3 text-[13px] max-w-[85%] text-[#0F172A]">
                Noted. Here are two upcoming viewing slots with our local specialist:
              </div>
            </>
          )}

          {step >= 2 && slot && (
            <>
              <div className="bg-[#DCFCE7] text-[#052E16] rounded-lg p-3 text-[13px] max-w-[75%] ml-auto">
                Book {slot}
              </div>
              <div className="bg-white border border-[#DCFCE7] rounded-lg p-3 text-[13px] max-w-[85%] text-[#0F172A]">
                Confirmed in simulation for <strong>{slot}</strong>. Arrival directions and a
                24-hour reminder would be queued automatically.
              </div>
            </>
          )}

          {humanMode && (
            <div className="bg-[#FEFCE8] border border-[#CA8A04]/40 text-[#854D0E] rounded-lg p-3 text-[13px]">
              <strong>Human Handover Active:</strong> Automated replies paused. Full chat history
              assigned to a live property specialist.
            </div>
          )}
        </div>

        <div className="p-4 bg-white border-t border-[#E2E8F0] space-y-2">
          {!humanMode && step === 0 && (
            <div className="flex flex-wrap gap-2">
              {['Moving within 60 days', 'Exploring (3–6 months)'].map((opt) => (
                <button
                  key={opt}
                  type="button"
                  onClick={() => {
                    setBudget(opt);
                    setStep(1);
                  }}
                  className="px-3.5 py-2 text-[12px] font-medium bg-[#166534] text-white rounded-md hover:bg-[#14532D] cursor-pointer"
                >
                  {opt}
                </button>
              ))}
            </div>
          )}

          {!humanMode && step === 1 && (
            <div className="flex flex-wrap gap-2">
              {['Thu 14:30', 'Sat 10:00'].map((s) => (
                <button
                  key={s}
                  type="button"
                  onClick={() => {
                    setSlot(s);
                    setStep(2);
                  }}
                  className="px-3.5 py-2 text-[12px] font-medium bg-[#166534] text-white rounded-md hover:bg-[#14532D] cursor-pointer"
                >
                  {s}
                </button>
              ))}
            </div>
          )}

          <div className="flex items-center justify-between pt-1">
            <button
              type="button"
              onClick={() => setHumanMode(true)}
              className="text-[12px] font-medium text-[#854D0E] underline underline-offset-4 cursor-pointer"
            >
              Speak to a human agent
            </button>
            <span className="inline-flex items-center gap-1 text-[11px] text-[#64748B]">
              <Send className="w-3 h-3" /> Demo only
            </span>
          </div>
        </div>
      </div>

      <div className="lg:col-span-5 p-6 bg-[#F8FAFC] space-y-4">
        <div className="text-[13px] font-semibold text-[#0F172A]">Live CRM Lead Preview</div>
        <div className="bg-white border border-[#E2E8F0] rounded-lg p-4 space-y-2.5 text-[13px]">
          <div className="flex justify-between gap-2">
            <span className="text-[#64748B]">Property</span>
            <span className="font-mono-tech text-[#0F172A]">VRD-309</span>
          </div>
          <div className="flex justify-between gap-2">
            <span className="text-[#64748B]">Channel</span>
            <span className="text-[#0F172A]">WhatsApp Business</span>
          </div>
          <div className="flex justify-between gap-2">
            <span className="text-[#64748B]">Timeframe</span>
            <span className="text-[#0F172A]">{budget || 'Awaiting reply'}</span>
          </div>
          <div className="flex justify-between gap-2">
            <span className="text-[#64748B]">Viewing</span>
            <span className="text-[#0F172A] tabular-nums">{slot || 'Not selected'}</span>
          </div>
          <div className="flex justify-between gap-2 pt-2 border-t border-[#E2E8F0]">
            <span className="text-[#64748B]">Automation state</span>
            <span className={humanMode ? 'text-[#854D0E] font-medium' : 'text-[#166534] font-medium'}>
              {humanMode ? 'Paused (Human Active)' : 'Active'}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}

// 05. Real Estate CRM & Sales Dashboard
interface LeadRow {
  id: string;
  name: string;
  property: string;
  source: string;
  stage: 'New Enquiry' | 'Qualified' | 'Viewing Booked' | 'Human Handover';
}

export function CrmDashboardDemo() {
  const [leads, setLeads] = useState<LeadRow[]>([
    { id: 'KP-410', name: 'Rachel Moore', property: '9 Cedar Courtyard', source: 'Website', stage: 'New Enquiry' },
    { id: 'KP-411', name: 'Omar Hassan', property: 'One Canal Plaza', source: 'LinkedIn', stage: 'Qualified' },
    { id: 'KP-412', name: 'Daniela Foster', property: '22 Elmwood Grove', source: 'WhatsApp', stage: 'Viewing Booked' },
    { id: 'KP-413', name: 'Greg Patel', property: 'Saltmeadow House', source: 'Instagram', stage: 'Human Handover' },
  ]);
  const [selectedId, setSelectedId] = useState('KP-412');

  const stages: LeadRow['stage'][] = ['New Enquiry', 'Qualified', 'Viewing Booked', 'Human Handover'];

  const moveStage = (id: string, nextStage: LeadRow['stage']) => {
    setLeads((prev) => prev.map((l) => (l.id === id ? { ...l, stage: nextStage } : l)));
  };

  const activeLead = leads.find((l) => l.id === selectedId) || leads[0];

  return (
    <div className="bg-white rounded-xl border border-[#E2E8F0] overflow-hidden">
      <div className="px-6 py-4 bg-[#F8FAFC] border-b border-[#E2E8F0] flex flex-wrap items-center justify-between gap-3">
        <span className="font-display font-bold text-[14px] text-[#0F172A]">
          Keystone Pipeline OS — Interactive Stage Console
        </span>
        <span className="text-[12px] text-[#64748B] tabular-nums">
          {leads.length} fictional records
        </span>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12">
        <div className="lg:col-span-7 divide-y divide-[#E2E8F0]">
          {leads.map((lead) => {
            const isSelected = lead.id === activeLead.id;
            return (
              <button
                key={lead.id}
                type="button"
                onClick={() => setSelectedId(lead.id)}
                className={`w-full text-left px-6 py-4 flex items-center justify-between gap-4 cursor-pointer transition-colors ${
                  isSelected ? 'bg-[#EFF6FF]' : 'hover:bg-[#F8FAFC]'
                }`}
              >
                <div>
                  <div className="font-semibold text-[14px] text-[#0F172A]">{lead.name}</div>
                  <div className="text-[12px] text-[#64748B] mt-0.5">
                    {lead.property} · {lead.source}
                  </div>
                </div>
                <span
                  className={`text-[12px] font-medium whitespace-nowrap ${
                    lead.stage === 'Human Handover' ? 'text-[#854D0E]' : 'text-[#1E3A8A]'
                  }`}
                >
                  {lead.stage}
                </span>
              </button>
            );
          })}
        </div>

        <div className="lg:col-span-5 p-6 bg-[#F8FAFC] border-t lg:border-t-0 lg:border-l border-[#E2E8F0] space-y-4">
          <div className="flex items-center justify-between">
            <h5 className="text-[16px] font-semibold text-[#0F172A]">{activeLead.name}</h5>
            <span className="font-mono-tech text-[12px] text-[#64748B]">{activeLead.id}</span>
          </div>
          <p className="text-[13px] text-[#475569]">
            Property: <strong>{activeLead.property}</strong> · Source: <strong>{activeLead.source}</strong>
          </p>

          <div className="space-y-2">
            <div className="text-[12px] font-medium text-[#64748B]">Move pipeline stage:</div>
            <div className="grid grid-cols-2 gap-2">
              {stages.map((st) => (
                <button
                  key={st}
                  type="button"
                  onClick={() => moveStage(activeLead.id, st)}
                  className={`px-2.5 py-2 text-[12px] font-medium rounded-md border cursor-pointer transition-colors ${
                    activeLead.stage === st
                      ? st === 'Human Handover'
                        ? 'bg-[#854D0E] text-white border-[#854D0E]'
                        : 'bg-[#0F172A] text-white border-[#0F172A]'
                      : 'bg-white text-[#334155] border-[#E2E8F0] hover:border-[#94A3B8]'
                  }`}
                >
                  {st}
                </button>
              ))}
            </div>
          </div>

          <div className="pt-3 border-t border-[#E2E8F0] text-[12px] text-[#475569]">
            {activeLead.stage === 'Human Handover' ? (
              <span className="text-[#854D0E] font-medium">
                Automated follow-ups frozen. All negotiation and contract replies handled personally.
              </span>
            ) : (
              <span>
                Automated sequence status: Active (reminder &amp; post-viewing check-in scheduled).
              </span>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

// 06. AI Property Matching Assistant
export function PropertyMatcherDemo() {
  const [maxBudget, setMaxBudget] = useState(950000);
  const [minBeds, setMinBeds] = useState(2);
  const [priority, setPriority] = useState<'Outdoor space' | 'Transit access' | 'Modern finish'>('Outdoor space');

  const listings = [
    {
      name: '18 Meadow Row',
      area: 'North Park',
      price: 890000,
      beds: 3,
      features: ['Outdoor space', 'Modern finish'],
    },
    {
      name: 'Apt 6C — Foundry Lofts',
      area: 'Central Station',
      price: 740000,
      beds: 2,
      features: ['Transit access', 'Modern finish'],
    },
    {
      name: '44 Harbour Cottages',
      area: 'Riverside',
      price: 1120000,
      beds: 4,
      features: ['Outdoor space', 'Transit access'],
    },
  ];

  const ranked = listings
    .map((l) => {
      const reasons: string[] = [];
      let score = 0;
      if (l.price <= maxBudget) {
        score += 2;
        reasons.push('Within budget');
      }
      if (l.beds >= minBeds) {
        score += 2;
        reasons.push(`${l.beds} beds meets minimum`);
      }
      if (l.features.includes(priority)) {
        score += 2;
        reasons.push(`Matches ${priority.toLowerCase()}`);
      }
      return { ...l, score, reasons };
    })
    .sort((a, b) => b.score - a.score);

  return (
    <div className="bg-white rounded-xl border border-[#E2E8F0] overflow-hidden p-6 space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-5 pb-5 border-b border-[#E2E8F0]">
        <div>
          <label className="text-[12px] font-medium text-[#475569] block mb-2">
            Max budget: <strong className="text-[#0F172A] tabular-nums">${maxBudget.toLocaleString()}</strong>
          </label>
          <input
            type="range"
            min={650000}
            max={1250000}
            step={50000}
            value={maxBudget}
            onChange={(e) => setMaxBudget(Number(e.target.value))}
            className="w-full accent-[#0F766E] cursor-pointer"
          />
        </div>

        <div>
          <span className="text-[12px] font-medium text-[#475569] block mb-2">Minimum bedrooms</span>
          <div className="flex gap-2">
            {[2, 3, 4].map((b) => (
              <button
                key={b}
                type="button"
                onClick={() => setMinBeds(b)}
                className={`flex-1 py-1.5 text-[13px] font-medium rounded-md border cursor-pointer ${
                  minBeds === b
                    ? 'bg-[#0F766E] text-white border-[#0F766E]'
                    : 'bg-[#F8FAFC] text-[#334155] border-[#E2E8F0]'
                }`}
              >
                {b}+
              </button>
            ))}
          </div>
        </div>

        <div>
          <span className="text-[12px] font-medium text-[#475569] block mb-2">Top priority</span>
          <select
            value={priority}
            onChange={(e) => setPriority(e.target.value as typeof priority)}
            className="w-full py-1.5 px-3 text-[13px] bg-[#F8FAFC] border border-[#E2E8F0] rounded-md"
          >
            <option>Outdoor space</option>
            <option>Transit access</option>
            <option>Modern finish</option>
          </select>
        </div>
      </div>

      <div className="space-y-3">
        {ranked.map((item) => (
          <div
            key={item.name}
            className="p-4 rounded-lg border border-[#E2E8F0] flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3"
          >
            <div>
              <div className="text-[15px] font-semibold text-[#0F172A]">{item.name}</div>
              <div className="text-[13px] text-[#64748B] tabular-nums">
                {item.area} · {item.beds} beds · ${item.price.toLocaleString()}
              </div>
              <div className="text-[12px] text-[#0F766E] mt-1">
                {item.reasons.length > 0 ? item.reasons.join(' · ') : 'Outside current criteria'}
              </div>
            </div>
            <div className="text-[12px] font-mono-tech text-[#334155] tabular-nums shrink-0">
              {item.score / 2}/3 criteria matched
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
