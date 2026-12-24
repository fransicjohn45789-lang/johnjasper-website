import { useEffect, useState } from 'react';
import {
  Check,
  Copy,
  Pause,
  Play,
  ShieldAlert,
} from 'lucide-react';
import { ASSETS } from '../../data/assets';
import { ImageWithFallback } from '../ImageWithFallback';

// 07. Property Viewing Appointment Automation
export function ViewingSchedulerDemo() {
  const [agent, setAgent] = useState('Hannah Reid');
  const [bufferEnabled, setBufferEnabled] = useState(true);
  const [bookedSlot, setBookedSlot] = useState('Thu 14:00');

  const slots = ['Tue 10:30', 'Wed 16:00', 'Thu 14:00', 'Fri 11:15', 'Sat 09:45', 'Sat 13:30'];

  return (
    <div className="bg-white rounded-xl border border-[#E2E8F0] p-6 space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4 pb-4 border-b border-[#E2E8F0]">
        <div className="flex flex-wrap items-center gap-2">
          {['Hannah Reid', 'Tom Gallagher'].map((name) => (
            <button
              key={name}
              type="button"
              onClick={() => setAgent(name)}
              className={`px-3.5 py-1.5 text-[13px] font-medium rounded-md cursor-pointer ${
                agent === name
                  ? 'bg-[#0F172A] text-white'
                  : 'bg-[#F1F5F9] text-[#475569] hover:text-[#0F172A]'
              }`}
            >
              {name}
            </button>
          ))}
        </div>
        <button
          type="button"
          onClick={() => setBufferEnabled((v) => !v)}
          className="px-3.5 py-1.5 text-[12px] font-medium border border-[#CBD5E1] rounded-md text-[#334155] cursor-pointer hover:bg-[#F8FAFC]"
        >
          20-min travel buffer: <strong>{bufferEnabled ? 'On' : 'Off'}</strong>
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <div className="lg:col-span-7 grid grid-cols-2 sm:grid-cols-3 gap-2.5">
          {slots.map((slot) => {
            const active = bookedSlot === slot;
            return (
              <button
                key={slot}
                type="button"
                onClick={() => setBookedSlot(slot)}
                className={`p-3 rounded-lg border text-left cursor-pointer transition-colors ${
                  active
                    ? 'bg-[#0F172A] text-white border-[#0F172A]'
                    : 'bg-[#F8FAFC] text-[#0F172A] border-[#E2E8F0] hover:border-[#94A3B8]'
                }`}
              >
                <div className="text-[13px] font-semibold tabular-nums">{slot}</div>
                <div className={`text-[11px] mt-1 ${active ? 'text-slate-300' : 'text-[#64748B]'}`}>
                  {bufferEnabled ? '30m + 20m buffer' : '30m back-to-back'}
                </div>
              </button>
            );
          })}
        </div>

        <div className="lg:col-span-5 bg-[#F8FAFC] border border-[#E2E8F0] rounded-lg p-4 space-y-3 text-[13px]">
          <div className="font-semibold text-[#0F172A]">Reminder Timeline · {bookedSlot}</div>
          <div className="space-y-2 text-[#475569]">
            <div className="flex justify-between gap-2 pb-2 border-b border-[#E2E8F0]">
              <span>On booking</span>
              <span className="text-[#0F172A]">Invite + parking note</span>
            </div>
            <div className="flex justify-between gap-2 pb-2 border-b border-[#E2E8F0]">
              <span>24h before</span>
              <span className="text-[#0F172A]">Confirm / reschedule SMS</span>
            </div>
            <div className="flex justify-between gap-2 pb-2 border-b border-[#E2E8F0]">
              <span>Host</span>
              <span className="text-[#0F172A]">{agent}</span>
            </div>
            <div className="flex justify-between gap-2">
              <span>4h after</span>
              <span className="text-[#0F172A]">Feedback check-in</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

// 08. Rental Property Management Dashboard
export function RentalManagementDemo() {
  const [tickets, setTickets] = useState([
    { id: 'NG-104', unit: 'Apt 3B', issue: 'Kitchen mixer tap dripping', status: 'Open', urgency: 'Routine' },
    { id: 'NG-105', unit: 'Apt 1A', issue: 'Intercom handset replacement', status: 'Scheduled', urgency: 'Routine' },
    { id: 'NG-106', unit: 'Apt 4C', issue: 'Boiler pressure check requested', status: 'Awaiting Landlord', urgency: 'Priority' },
  ]);

  const cycleStatus = (id: string) => {
    const order = ['Open', 'Awaiting Landlord', 'Scheduled', 'Completed'];
    setTickets((prev) =>
      prev.map((t) => {
        if (t.id !== id) return t;
        const next = order[(order.indexOf(t.status) + 1) % order.length];
        return { ...t, status: next };
      })
    );
  };

  return (
    <div className="bg-white rounded-xl border border-[#E2E8F0] overflow-hidden">
      <div className="grid grid-cols-1 md:grid-cols-12 border-b border-[#E2E8F0]">
        <div className="md:col-span-4 aspect-[4/3] md:aspect-auto">
          <ImageWithFallback
            src={ASSETS.rentalApartments}
            alt="Northgate House fictional apartment block"
          />
        </div>
        <div className="md:col-span-8 p-6 space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h4 className="text-[17px] font-semibold text-[#0F172A]">Northgate House — Lettings Console</h4>
            <span className="text-[12px] text-[#64748B]">Fictional building data</span>
          </div>
          <p className="text-[13px] text-[#475569]">
            Click any maintenance row status below to simulate ticket triage from tenant submission
            to contractor completion.
          </p>
          <div className="grid grid-cols-3 gap-4 pt-3 border-t border-[#E2E8F0] text-[13px]">
            <div>
              <span className="text-[11px] text-[#64748B] block">Tracked units</span>
              <span className="font-semibold tabular-nums">18 apartments</span>
            </div>
            <div>
              <span className="text-[11px] text-[#64748B] block">Renewals (90d)</span>
              <span className="font-semibold tabular-nums">2 leases due</span>
            </div>
            <div>
              <span className="text-[11px] text-[#64748B] block">Deposit disputes</span>
              <span className="font-semibold text-[#854D0E]">Human manager</span>
            </div>
          </div>
        </div>
      </div>

      <div className="divide-y divide-[#E2E8F0]">
        {tickets.map((t) => (
          <div
            key={t.id}
            className="px-6 py-4 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3"
          >
            <div>
              <div className="text-[14px] font-semibold text-[#0F172A]">
                {t.unit} — {t.issue}
              </div>
              <div className="text-[12px] text-[#64748B] font-mono-tech">
                {t.id} · {t.urgency}
              </div>
            </div>
            <button
              type="button"
              onClick={() => cycleStatus(t.id)}
              className="px-3.5 py-1.5 text-[12px] font-medium bg-[#F1F5F9] hover:bg-[#0F172A] hover:text-white text-[#0F172A] rounded-md transition-colors cursor-pointer self-start sm:self-auto"
            >
              Status: {t.status}
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}

// 09. Automated Real Estate Social Media Publishing System
export function SocialPublishingDemo() {
  const [channel, setChannel] = useState<'Instagram' | 'Facebook' | 'TikTok' | 'YouTube'>('Instagram');
  const [approved, setApproved] = useState<Record<string, boolean>>({
    Instagram: true,
    Facebook: false,
    TikTok: false,
    YouTube: true,
  });

  const drafts = {
    Instagram: {
      format: 'Carousel / Reel',
      day: 'Wednesday · 11:00',
      caption:
        'Limestone architecture meets evening light at Saltmeadow House. Five suites, 462 sq m internal space, and a private coastal terrace. Comment TOUR or follow the link in bio to request floor plans.',
    },
    Facebook: {
      format: 'Property Update Post',
      day: 'Thursday · 09:30',
      caption:
        'Now open for private viewings: Saltmeadow Limestone House, West Harbor Ridge. View full dimensions, site plan, and available appointment windows directly on our listing page.',
    },
    TikTok: {
      format: '35-second Vertical Walkthrough',
      day: 'Friday · 17:00',
      caption:
        'Scene 1: Dusk pool reflection (3s). Scene 2: Floor-to-ceiling travertine living room (10s). Scene 3: Key dimensions & how to book a private viewing (8s).',
    },
    YouTube: {
      format: '60s Showcase & Shorts Cut',
      day: 'Saturday · 10:00',
      caption:
        'Full architectural walkthrough of Saltmeadow Limestone House (Ref AC-2041). Chapters included for exterior grounds, living pavilion, and floor-plan summary.',
    },
  };

  const current = drafts[channel];

  return (
    <div className="bg-white rounded-xl border border-[#E2E8F0] p-6 space-y-5">
      <div className="flex flex-wrap gap-2 pb-4 border-b border-[#E2E8F0]">
        {(['Instagram', 'Facebook', 'TikTok', 'YouTube'] as const).map((ch) => (
          <button
            key={ch}
            type="button"
            onClick={() => setChannel(ch)}
            className={`px-3.5 py-2 text-[13px] font-medium rounded-md cursor-pointer transition-colors ${
              channel === ch
                ? 'bg-[#4338CA] text-white'
                : 'bg-[#F8FAFC] text-[#475569] border border-[#E2E8F0]'
            }`}
          >
            {ch}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-12 gap-5">
        <div className="md:col-span-8 space-y-3">
          <div className="text-[12px] text-[#64748B]">
            {current.format} · Scheduled: <span className="tabular-nums">{current.day}</span>
          </div>
          <p className="text-[14px] text-[#0F172A] leading-relaxed bg-[#F8FAFC] p-4 rounded-lg border border-[#E2E8F0]">
            {current.caption}
          </p>
        </div>

        <div className="md:col-span-4 flex flex-col justify-between bg-[#EEF2FF] border border-[#C7D2FE] rounded-lg p-4 space-y-4">
          <div>
            <div className="text-[12px] text-[#4338CA] font-medium">Review Gate</div>
            <div className="text-[15px] font-semibold text-[#1E1B4B] mt-1">
              {approved[channel] ? 'Approved for queue' : 'Awaiting human sign-off'}
            </div>
            <p className="text-[12px] text-[#3730A3] mt-1">
              No post publishes without manual price &amp; availability verification.
            </p>
          </div>
          <button
            type="button"
            onClick={() =>
              setApproved((prev) => ({ ...prev, [channel]: !prev[channel] }))
            }
            className="w-full py-2 px-3 bg-[#4338CA] text-white text-[13px] font-semibold rounded-md hover:bg-[#3730A3] cursor-pointer"
          >
            {approved[channel] ? 'Move Back to Review' : 'Approve Draft'}
          </button>
        </div>
      </div>
    </div>
  );
}

// 10. Luxury Property Promotional Video
export function PromoVideoDemo() {
  const scenes = [
    {
      time: '00:00 – 00:15',
      title: 'Establishing Dusk Frame',
      src: ASSETS.aerialEstate,
      vo: 'Suspended above terraced olive groves, The Glasshouse frames uninterrupted coastal twilight.',
    },
    {
      time: '00:15 – 00:32',
      title: 'Living Pavilion & Light',
      src: ASSETS.luxuryInterior,
      vo: 'Honed travertine, pale oak flooring, and full-height glazing dissolve the line between interior and horizon.',
    },
    {
      time: '00:32 – 00:48',
      title: 'Courtyard & Reflecting Pool',
      src: ASSETS.heroRealEstate,
      vo: 'Designed for calm evenings outdoors alongside the sheltered limestone lap pool.',
    },
    {
      time: '00:48 – 01:00',
      title: 'Closing Call-to-Action',
      src: ASSETS.developerWaterfront,
      vo: 'Private viewings by appointment. Request the complete architectural dossier online.',
    },
  ];

  const [index, setIndex] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [vertical, setVertical] = useState(false);

  useEffect(() => {
    if (!playing) return;
    const t = window.setInterval(() => {
      setIndex((prev) => (prev + 1) % scenes.length);
    }, 3200);
    return () => window.clearInterval(t);
  }, [playing, scenes.length]);

  const active = scenes[index];

  return (
    <div className="bg-[#0B1117] text-white rounded-xl border border-white/10 overflow-hidden p-6 space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2.5">
          <button
            type="button"
            onClick={() => setPlaying((p) => !p)}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 bg-white text-[#0B1117] text-[13px] font-semibold rounded-md cursor-pointer"
          >
            {playing ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
            {playing ? 'Pause Storyboard' : 'Play Storyboard'}
          </button>
          <span className="text-[12px] font-mono-tech text-slate-400 tabular-nums">
            {active.time}
          </span>
        </div>

        <div className="flex items-center gap-1 bg-white/10 p-1 rounded-md">
          <button
            type="button"
            onClick={() => setVertical(false)}
            className={`px-2.5 py-1 text-[12px] rounded cursor-pointer ${
              !vertical ? 'bg-white text-[#0B1117] font-medium' : 'text-slate-300'
            }`}
          >
            16:9 YouTube
          </button>
          <button
            type="button"
            onClick={() => setVertical(true)}
            className={`px-2.5 py-1 text-[12px] rounded cursor-pointer ${
              vertical ? 'bg-white text-[#0B1117] font-medium' : 'text-slate-300'
            }`}
          >
            9:16 Reels
          </button>
        </div>
      </div>

      <div className="flex justify-center bg-black/50 rounded-lg p-4">
        <div
          className={`relative overflow-hidden rounded-md transition-all duration-300 ${
            vertical ? 'w-[240px] aspect-[9/16]' : 'w-full max-w-[780px] aspect-[16/9]'
          }`}
        >
          <ImageWithFallback src={active.src} alt={active.title} />
          <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/85 via-black/45 to-transparent p-4">
            <div className="text-[11px] text-slate-300 font-mono-tech">{active.time}</div>
            <div className="text-[15px] font-semibold mt-0.5">{active.title}</div>
            <p className="text-[12px] text-slate-200 mt-1">{active.vo}</p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
        {scenes.map((scene, i) => (
          <button
            key={scene.title}
            type="button"
            onClick={() => {
              setPlaying(false);
              setIndex(i);
            }}
            className={`p-3 rounded-md border text-left cursor-pointer transition-colors ${
              index === i
                ? 'bg-white/15 border-white text-white'
                : 'bg-white/5 border-white/10 text-slate-400 hover:text-white'
            }`}
          >
            <div className="text-[11px] font-mono-tech tabular-nums">{scene.time}</div>
            <div className="text-[12px] font-medium mt-1">{scene.title}</div>
          </button>
        ))}
      </div>
    </div>
  );
}

// 11. Real Estate Developer Project Launch Website
export function DeveloperLaunchDemo() {
  const units = [
    { id: 'B-0501', floor: 5, beds: 3, area: 124, price: '$1,180,000', status: 'Available' },
    { id: 'B-0502', floor: 5, beds: 2, area: 92, price: '$790,000', status: 'Reserved' },
    { id: 'B-0401', floor: 4, beds: 2, area: 88, price: '$735,000', status: 'Available' },
    { id: 'B-0402', floor: 4, beds: 2, area: 88, price: '$690,000', status: 'Available' },
    { id: 'B-0301', floor: 3, beds: 1, area: 61, price: '$520,000', status: 'Reserved' },
    { id: 'B-0302', floor: 3, beds: 2, area: 84, price: '$660,000', status: 'Available' },
  ];

  const [selected, setSelected] = useState(units[0]);
  const [registered, setRegistered] = useState(false);

  return (
    <div className="bg-[#0B1117] text-white rounded-xl border border-white/10 overflow-hidden">
      <div className="aspect-[21/7] relative">
        <ImageWithFallback
          src={ASSETS.developerWaterfront}
          alt="Solstice Wharf Residences waterfront development"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0B1117] via-black/40 to-transparent flex items-end p-6">
          <div>
            <div className="text-[12px] text-blue-300 font-medium">Phase 1 Release · Fictional Development</div>
            <h4 className="text-[22px] font-semibold">Solstice Wharf Residences</h4>
          </div>
        </div>
      </div>

      <div className="p-6 grid grid-cols-1 lg:grid-cols-12 gap-6">
        <div className="lg:col-span-7 grid grid-cols-2 sm:grid-cols-3 gap-2.5">
          {units.map((unit) => {
            const active = selected.id === unit.id;
            return (
              <button
                key={unit.id}
                type="button"
                onClick={() => {
                  setSelected(unit);
                  setRegistered(false);
                }}
                className={`p-3 rounded-lg border text-left cursor-pointer transition-colors ${
                  active
                    ? 'bg-blue-950 border-blue-400 text-white'
                    : unit.status === 'Reserved'
                    ? 'bg-white/[0.03] border-white/10 text-slate-500'
                    : 'bg-white/5 border-white/15 text-slate-200 hover:border-white/40'
                }`}
              >
                <div className="font-mono-tech text-[12px] font-medium">{unit.id}</div>
                <div className="text-[11px] mt-1">
                  Floor {unit.floor} · {unit.beds} bed
                </div>
                <div className="text-[11px] mt-1 opacity-80">{unit.status}</div>
              </button>
            );
          })}
        </div>

        <div className="lg:col-span-5 bg-white/5 border border-white/10 rounded-lg p-5 space-y-4">
          <div className="flex items-center justify-between">
            <span className="font-mono-tech text-[15px] font-semibold">{selected.id}</span>
            <span className="text-[12px] text-slate-300">{selected.status}</span>
          </div>
          <div className="space-y-2 text-[13px]">
            <div className="flex justify-between border-b border-white/10 pb-2">
              <span className="text-slate-400">Guide price</span>
              <span className="font-semibold tabular-nums">{selected.price}</span>
            </div>
            <div className="flex justify-between border-b border-white/10 pb-2">
              <span className="text-slate-400">Internal area</span>
              <span className="tabular-nums">{selected.area} sq m</span>
            </div>
            <div className="flex justify-between pb-1">
              <span className="text-slate-400">Aspect</span>
              <span>Harbourfront West</span>
            </div>
          </div>
          {!registered ? (
            <button
              type="button"
              disabled={selected.status === 'Reserved'}
              onClick={() => setRegistered(true)}
              className="w-full py-2.5 bg-white text-[#0B1117] text-[13px] font-semibold rounded-md hover:bg-blue-100 disabled:opacity-40 cursor-pointer disabled:cursor-not-allowed"
            >
              {selected.status === 'Reserved' ? 'Unit Reserved' : 'Register Launch Interest'}
            </button>
          ) : (
            <div className="text-[12px] text-blue-200 flex items-start gap-2">
              <Check className="w-4 h-4 shrink-0 mt-0.5" />
              <span>
                Demo interest logged for {selected.id}. Reservation deposits and contracts are
                handled strictly in the sales suite.
              </span>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

// 12. Property Investor Lead Qualification System
export function InvestorQualificationDemo() {
  const [strategy, setStrategy] = useState('Multi-Family Residential');
  const [allocation, setAllocation] = useState('$1.5M – $3.0M');
  const [funding, setFunding] = useState('Partial Finance');
  const [taxQuestion, setTaxQuestion] = useState(true);
  const [copied, setCopied] = useState(false);

  const briefText = `Investor Brief (Concept Demo)\nFocus: ${strategy}\nAllocation: ${allocation}\nFunding: ${funding}\nAdvisor Handover: ${taxQuestion ? 'Required (tax / financing discussion)' : 'Standard research call'}`;

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(briefText);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      setCopied(false);
    }
  };

  return (
    <div className="bg-white rounded-xl border border-[#E2E8F0] p-6 grid grid-cols-1 lg:grid-cols-12 gap-6">
      <div className="lg:col-span-6 space-y-4">
        <div>
          <label className="text-[12px] font-medium text-[#475569] block mb-1.5">Asset Focus</label>
          <select
            value={strategy}
            onChange={(e) => setStrategy(e.target.value)}
            className="w-full px-3 py-2 text-[13px] border border-[#CBD5E1] rounded-md bg-[#F8FAFC]"
          >
            <option>Multi-Family Residential</option>
            <option>Mixed-Use Urban</option>
            <option>Prime Commercial Yield</option>
            <option>Development Land</option>
          </select>
        </div>

        <div>
          <label className="text-[12px] font-medium text-[#475569] block mb-1.5">Intended Capital Band</label>
          <select
            value={allocation}
            onChange={(e) => setAllocation(e.target.value)}
            className="w-full px-3 py-2 text-[13px] border border-[#CBD5E1] rounded-md bg-[#F8FAFC]"
          >
            <option>$500k – $1.5M</option>
            <option>$1.5M – $3.0M</option>
            <option>$3.0M – $7.5M</option>
            <option>$7.5M+</option>
          </select>
        </div>

        <div>
          <span className="text-[12px] font-medium text-[#475569] block mb-1.5">Funding Structure</span>
          <div className="flex gap-2">
            {['Cash Ready', 'Partial Finance'].map((f) => (
              <button
                key={f}
                type="button"
                onClick={() => setFunding(f)}
                className={`flex-1 py-2 text-[13px] font-medium rounded-md border cursor-pointer ${
                  funding === f
                    ? 'bg-[#0F172A] text-white border-[#0F172A]'
                    : 'bg-[#F8FAFC] text-[#334155] border-[#E2E8F0]'
                }`}
              >
                {f}
              </button>
            ))}
          </div>
        </div>

        <label className="flex items-start gap-2.5 text-[13px] text-[#334155] cursor-pointer pt-1">
          <input
            type="checkbox"
            checked={taxQuestion}
            onChange={(e) => setTaxQuestion(e.target.checked)}
            className="mt-0.5 accent-[#854D0E]"
          />
          <span>Includes tax structuring, cross-border compliance, or financing advice request</span>
        </label>
      </div>

      <div className="lg:col-span-6 bg-[#0F172A] text-white rounded-lg p-5 flex flex-col justify-between space-y-4">
        <div className="space-y-3">
          <div className="text-[12px] text-slate-400">Generated Acquisition Brief</div>
          <pre className="font-mono-tech text-[12px] text-slate-100 whitespace-pre-wrap leading-relaxed bg-white/5 p-3.5 rounded border border-white/10">
            {briefText}
          </pre>
          {taxQuestion && (
            <div className="flex items-start gap-2 text-[12px] text-amber-200 bg-amber-950/50 border border-amber-400/30 p-3 rounded">
              <ShieldAlert className="w-4 h-4 shrink-0 mt-0.5" />
              <span>No automated financial or tax guidance issued. Flagged for senior human advisor.</span>
            </div>
          )}
        </div>
        <button
          type="button"
          onClick={handleCopy}
          className="inline-flex items-center justify-center gap-2 py-2.5 px-4 bg-white text-[#0F172A] text-[13px] font-semibold rounded-md hover:bg-slate-200 cursor-pointer"
        >
          {copied ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
          {copied ? 'Brief Copied' : 'Copy Acquisition Brief'}
        </button>
      </div>
    </div>
  );
}
