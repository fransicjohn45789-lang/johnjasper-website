import { useState } from 'react';

export function HospitalityConciergeDemo() {
  const [topic, setTopic] = useState<'checkin' | 'parking' | 'group'>('checkin');
  const answers = {
    checkin: 'Check-in opens at 3:00 PM. Guests arriving earlier may leave luggage at reception.',
    parking: 'Private courtyard parking is available on request; reserve space number before arrival.',
    group: 'Group stays (4+ suites) and bespoke event requests route directly to the front-desk manager.',
  };

  return (
    <div className="bg-white border border-[#E2E8F0] rounded-xl p-6 space-y-4">
      <div className="flex flex-wrap gap-2">
        {(
          [
            ['checkin', 'Check-in times'],
            ['parking', 'Parking info'],
            ['group', 'Group stay (Handover)'],
          ] as const
        ).map(([k, label]) => (
          <button
            key={k}
            type="button"
            onClick={() => setTopic(k)}
            className={`px-3.5 py-2 text-[13px] font-medium rounded-md cursor-pointer ${
              topic === k ? 'bg-[#0F172A] text-white' : 'bg-[#F1F5F9] text-[#334155]'
            }`}
          >
            {label}
          </button>
        ))}
      </div>
      <div className="p-4 rounded-lg bg-[#F8FAFC] border border-[#E2E8F0] text-[14px] text-[#0F172A]">
        {answers[topic]}
      </div>
    </div>
  );
}

export function TradesDispatchDemo() {
  const [jobs, setJobs] = useState([
    { id: 'RD-21', task: 'Boiler annual service', area: 'Westbrook', status: 'Pending' },
    { id: 'RD-22', task: 'Circuit breaker trip', area: 'Oakridge', status: 'Assigned' },
  ]);

  const toggle = (id: string) => {
    setJobs((prev) =>
      prev.map((j) =>
        j.id === id ? { ...j, status: j.status === 'Pending' ? 'Assigned' : 'Pending' } : j
      )
    );
  };

  return (
    <div className="bg-white border border-[#E2E8F0] rounded-xl divide-y divide-[#E2E8F0]">
      {jobs.map((job) => (
        <div key={job.id} className="px-6 py-4 flex items-center justify-between gap-4">
          <div>
            <div className="text-[14px] font-semibold text-[#0F172A]">{job.task}</div>
            <div className="text-[12px] text-[#64748B] font-mono-tech">
              {job.id} · {job.area}
            </div>
          </div>
          <button
            type="button"
            onClick={() => toggle(job.id)}
            className="px-3.5 py-1.5 text-[12px] font-medium bg-[#F1F5F9] hover:bg-[#0F172A] hover:text-white rounded-md cursor-pointer transition-colors"
          >
            {job.status}
          </button>
        </div>
      ))}
    </div>
  );
}

export function RetailCatalogDemo() {
  const [tray, setTray] = useState<string[]>(['Honed Travertine']);
  const samples = ['Honed Travertine', 'Smoked White Oak', 'Brushed Limestone', 'Matte Slate'];

  const toggleSample = (item: string) => {
    setTray((prev) => (prev.includes(item) ? prev.filter((x) => x !== item) : [...prev, item]));
  };

  return (
    <div className="bg-white border border-[#E2E8F0] rounded-xl p-6 space-y-4">
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
        {samples.map((s) => {
          const picked = tray.includes(s);
          return (
            <button
              key={s}
              type="button"
              onClick={() => toggleSample(s)}
              className={`p-3 rounded-lg border text-[13px] font-medium cursor-pointer transition-colors ${
                picked
                  ? 'bg-[#0F172A] text-white border-[#0F172A]'
                  : 'bg-[#F8FAFC] text-[#334155] border-[#E2E8F0]'
              }`}
            >
              {s}
            </button>
          );
        })}
      </div>
      <div className="text-[13px] text-[#475569] pt-2 border-t border-[#E2E8F0]">
        Consultation sample tray ({tray.length}):{' '}
        <strong className="text-[#0F172A]">
          {tray.length ? tray.join(', ') : 'None selected'}
        </strong>
      </div>
    </div>
  );
}
