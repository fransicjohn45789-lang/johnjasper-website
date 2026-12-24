import { useEffect, useState } from 'react';
import {
  ArrowRight,
  Check,
  Pause,
  Play,
  ShieldAlert,
  ShoppingBag,
} from 'lucide-react';
import type { PortfolioConcept } from '../../types/site';
import { ASSETS } from '../../data/assets';
import { ImageWithFallback } from '../ImageWithFallback';

interface ConceptDemoProps {
  concept: PortfolioConcept;
}

// Interactive AI Agents & Receptionists Demo
export function AgentDeskDemo({ concept }: ConceptDemoProps) {
  const prompts = concept.demoConfig?.chatPrompts ?? [];
  const [idx, setIdx] = useState(0);
  const current = prompts[idx] ?? prompts[0];

  if (!current) return null;

  return (
    <div className="bg-[#171A18] text-[#FAF9F6] rounded-xl border border-white/10 overflow-hidden">
      <div className="px-6 py-4 border-b border-white/10 flex flex-wrap items-center justify-between gap-3">
        <div>
          <div className="font-semibold text-[14px]">{concept.fictionalBrand}</div>
          <div className="text-[12px] text-white/60">{concept.demoConfig?.tagline}</div>
        </div>
        <span className="text-[12px] text-emerald-300">
          {concept.demoConfig?.secondaryMetricLabel}: {concept.demoConfig?.secondaryMetricValue}
        </span>
      </div>

      <div className="p-6 grid grid-cols-1 lg:grid-cols-12 gap-6">
        <div className="lg:col-span-5 space-y-2.5">
          <div className="text-[12px] text-white/60 mb-2">Select a simulated enquiry:</div>
          {prompts.map((p, i) => (
            <button
              key={p.label}
              type="button"
              onClick={() => setIdx(i)}
              className={`w-full text-left px-4 py-3 rounded-lg border text-[13px] font-medium cursor-pointer transition-colors ${
                idx === i
                  ? 'bg-[#FAF9F6] text-[#171A18] border-[#FAF9F6]'
                  : 'bg-white/5 text-white/85 border-white/10 hover:bg-white/10'
              }`}
            >
              {p.label}
            </button>
          ))}
        </div>

        <div className="lg:col-span-7 space-y-4">
          <div className="bg-white/5 border border-white/10 rounded-lg p-4">
            <div className="text-[11px] text-white/60 mb-1">Customer enquiry</div>
            <p className="text-[14px] leading-relaxed">&ldquo;{current.customer}&rdquo;</p>
          </div>
          <div className="bg-[#14532D]/50 border border-emerald-400/30 rounded-lg p-4">
            <div className="text-[11px] text-emerald-200 mb-1">Assistant response</div>
            <p className="text-[14px] leading-relaxed text-white">{current.assistant}</p>
          </div>
          <div
            className={`rounded-lg p-4 border text-[13px] flex items-start gap-2.5 ${
              current.handover
                ? 'bg-amber-950/60 border-amber-400/40 text-amber-100'
                : 'bg-white/5 border-white/10 text-white/80'
            }`}
          >
            {current.handover ? (
              <ShieldAlert className="w-4 h-4 shrink-0 mt-0.5 text-amber-300" />
            ) : (
              <Check className="w-4 h-4 shrink-0 mt-0.5 text-emerald-300" />
            )}
            <span>
              <strong>Routing decision:</strong> {current.action}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}

// Interactive n8n / Business Workflow Automation Demo
export function WorkflowMapperDemo({ concept }: ConceptDemoProps) {
  const steps = concept.demoConfig?.steps ?? [];
  const [active, setActive] = useState(0);
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    if (!playing || steps.length === 0) return;
    const t = window.setInterval(() => {
      setActive((prev) => {
        if (prev >= steps.length - 1) {
          setPlaying(false);
          return prev;
        }
        return prev + 1;
      });
    }, 1500);
    return () => window.clearInterval(t);
  }, [playing, steps.length]);

  const current = steps[active] ?? steps[0];
  if (!current) return null;

  return (
    <div className="bg-white border border-[#E5E3DC] rounded-xl overflow-hidden">
      <div className="px-6 py-4 bg-[#FAF9F6] border-b border-[#E5E3DC] flex flex-wrap items-center justify-between gap-3">
        <div>
          <div className="font-semibold text-[14px] text-[#171A18]">{concept.fictionalBrand}</div>
          <div className="text-[12px] text-[#68706A]">{concept.demoConfig?.tagline}</div>
        </div>
        <button
          type="button"
          onClick={() => {
            if (active === steps.length - 1) setActive(0);
            setPlaying((p) => !p);
          }}
          className="inline-flex items-center gap-1.5 px-3.5 py-1.5 bg-[#14532D] text-white text-[12px] font-semibold rounded-md hover:bg-[#0F3D25] cursor-pointer"
        >
          {playing ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
          {playing ? 'Pause' : 'Step Through Flow'}
        </button>
      </div>

      <div className="p-6 space-y-6">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-2.5">
          {steps.map((step, i) => {
            const isActive = i === active;
            return (
              <button
                key={step.title}
                type="button"
                onClick={() => {
                  setPlaying(false);
                  setActive(i);
                }}
                className={`text-left p-3.5 rounded-lg border cursor-pointer transition-colors ${
                  isActive
                    ? step.handover
                      ? 'bg-[#FEFCE8] border-[#CA8A04] text-[#854D0E]'
                      : 'bg-[#171A18] border-[#171A18] text-white'
                    : 'bg-[#FAF9F6] border-[#E5E3DC] text-[#4A524C] hover:border-[#14532D]'
                }`}
              >
                <div className="text-[11px] font-mono-tech opacity-75 tabular-nums">
                  0{i + 1} · {step.channel}
                </div>
                <div className="text-[13px] font-semibold mt-1">{step.title}</div>
              </button>
            );
          })}
        </div>

        <div className="p-5 rounded-lg bg-[#EFF4F1] border border-[#D4DFD8] flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div className="space-y-1">
            <div className="text-[12px] font-medium text-[#14532D]">
              Step {active + 1} of {steps.length} · {current.channel}
              {current.handover ? ' · Human approval point' : ''}
            </div>
            <h4 className="text-[18px] font-semibold text-[#171A18]">{current.title}</h4>
            <p className="text-[14px] text-[#4A524C] leading-relaxed">{current.detail}</p>
          </div>
          <button
            type="button"
            disabled={active >= steps.length - 1}
            onClick={() => {
              setPlaying(false);
              setActive((prev) => Math.min(steps.length - 1, prev + 1));
            }}
            className="inline-flex items-center gap-1.5 px-4 py-2 bg-[#171A18] text-white text-[13px] font-medium rounded-md disabled:opacity-35 cursor-pointer self-start sm:self-auto shrink-0"
          >
            Next
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </div>
  );
}

// Interactive Website Showcase Miniature Browser
export function WebsiteShowcaseDemo({ concept }: ConceptDemoProps) {
  const navItems = concept.demoConfig?.navItems ?? ['Overview'];
  const sections = concept.demoConfig?.sections ?? [];
  const [activeNav, setActiveNav] = useState(0);

  return (
    <div className="bg-white border border-[#E5E3DC] rounded-xl overflow-hidden">
      <div className="h-9 px-4 bg-[#FAF9F6] border-b border-[#E5E3DC] flex items-center justify-between text-[12px] text-[#68706A]">
        <span className="font-medium text-[#171A18] truncate">{concept.fictionalBrand} — Website Concept</span>
        <span className="font-mono-tech text-[11px] shrink-0">Interactive preview</span>
      </div>

      <div className="px-6 py-4 border-b border-[#E5E3DC] flex flex-wrap items-center justify-between gap-4 bg-white">
        <span className="font-display font-bold text-[15px] text-[#0F3D25] tracking-tight">
          {concept.fictionalBrand}
        </span>
        <div className="flex flex-wrap gap-2">
          {navItems.map((item, i) => (
            <button
              key={item}
              type="button"
              onClick={() => setActiveNav(i)}
              className={`px-3 py-1.5 text-[12px] font-medium rounded cursor-pointer transition-colors ${
                activeNav === i
                  ? 'bg-[#14532D] text-white'
                  : 'text-[#4A524C] hover:bg-[#EFF4F1] hover:text-[#171A18]'
              }`}
            >
              {item}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12">
        {concept.imageKey && (
          <div className="lg:col-span-5 aspect-[4/3] lg:aspect-auto bg-[#171A18]">
            <ImageWithFallback
              src={ASSETS[concept.imageKey]}
              alt={concept.fictionalBrand}
            />
          </div>
        )}
        <div className={`${concept.imageKey ? 'lg:col-span-7' : 'lg:col-span-12'} p-6 sm:p-8 space-y-5`}>
          <div className="text-[12px] font-medium text-[#14532D]">
            Active view: {navItems[activeNav] ?? navItems[0]}
          </div>
          <h4 className="text-[22px] font-bold text-[#171A18]">
            {concept.demoConfig?.tagline || concept.title}
          </h4>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-2">
            {sections.map((sec) => (
              <div key={sec.title} className="p-4 rounded-lg bg-[#FAF9F6] border border-[#E5E3DC] space-y-1.5">
                <div className="text-[14px] font-semibold text-[#171A18]">{sec.title}</div>
                <p className="text-[13px] text-[#4A524C] leading-relaxed">{sec.body}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

// Interactive Shopify Storefront Demo
export function ShopifyStorefrontDemo({ concept }: ConceptDemoProps) {
  const products = concept.demoConfig?.products ?? [];
  const [bag, setBag] = useState<string[]>(products[0] ? [products[0].sku] : []);

  const toggleBag = (sku: string) => {
    setBag((prev) => (prev.includes(sku) ? prev.filter((s) => s !== sku) : [...prev, sku]));
  };

  const subtotal = products
    .filter((p) => bag.includes(p.sku))
    .reduce((sum, p) => sum + p.price, 0);

  return (
    <div className="bg-white border border-[#E5E3DC] rounded-xl overflow-hidden">
      <div className="px-6 py-4 bg-[#FAF9F6] border-b border-[#E5E3DC] flex flex-wrap items-center justify-between gap-3">
        <span className="font-display font-bold text-[15px] text-[#0F3D25]">
          {concept.fictionalBrand}
        </span>
        <div className="inline-flex items-center gap-2 text-[13px] font-medium text-[#171A18] tabular-nums">
          <ShoppingBag className="w-4 h-4 text-[#14532D]" />
          <span>
            Bag ({bag.length}) · ${subtotal.toFixed(2)}
          </span>
        </div>
      </div>

      {concept.imageKey && (
        <div className="aspect-[21/7] bg-[#FAF9F6] border-b border-[#E5E3DC] overflow-hidden">
          <ImageWithFallback src={ASSETS[concept.imageKey]} alt={concept.fictionalBrand} />
        </div>
      )}

      <div className="p-6 grid grid-cols-1 md:grid-cols-3 gap-4">
        {products.map((prod) => {
          const inBag = bag.includes(prod.sku);
          return (
            <div
              key={prod.sku}
              className="p-4 rounded-lg border border-[#E5E3DC] bg-[#FAF9F6] flex flex-col justify-between gap-4"
            >
              <div className="space-y-1">
                <div className="flex items-center justify-between text-[11px] text-[#68706A] font-mono-tech">
                  <span>{prod.sku}</span>
                  <span className="text-[#171A18] font-semibold">${prod.price}</span>
                </div>
                <div className="text-[15px] font-semibold text-[#171A18]">{prod.name}</div>
                <p className="text-[12px] text-[#4A524C]">{prod.detail}</p>
              </div>
              <button
                type="button"
                onClick={() => toggleBag(prod.sku)}
                className={`w-full py-2 text-[12px] font-semibold rounded-md cursor-pointer transition-colors ${
                  inBag
                    ? 'bg-[#171A18] text-white'
                    : 'bg-white border border-[#14532D] text-[#14532D] hover:bg-[#14532D] hover:text-white'
                }`}
              >
                {inBag ? 'In Demo Bag (Remove)' : 'Add to Demo Bag'}
              </button>
            </div>
          );
        })}
      </div>

      <div className="px-6 py-3.5 bg-[#EFF4F1] border-t border-[#E5E3DC] text-[12px] text-[#14532D] flex flex-wrap justify-between gap-2">
        <span>Simulated storefront checkout — no real payment processed.</span>
        <span>Automated post-purchase care email queued on order.</span>
      </div>
    </div>
  );
}

// Interactive Social Media Publishing Queue Demo
export function SocialCalendarDemo({ concept }: ConceptDemoProps) {
  const posts = concept.demoConfig?.posts ?? [];
  const [selected, setSelected] = useState(0);
  const [approvals, setApprovals] = useState<Record<number, boolean>>({ 0: true });

  const current = posts[selected] ?? posts[0];
  if (!current) return null;

  return (
    <div className="bg-white border border-[#E5E3DC] rounded-xl p-6 space-y-5">
      <div className="flex flex-wrap gap-2 pb-4 border-b border-[#E5E3DC]">
        {posts.map((post, i) => (
          <button
            key={post.channel}
            type="button"
            onClick={() => setSelected(i)}
            className={`px-3.5 py-2 text-[13px] font-medium rounded-md cursor-pointer transition-colors ${
              selected === i
                ? 'bg-[#14532D] text-white'
                : 'bg-[#FAF9F6] text-[#4A524C] border border-[#E5E3DC]'
            }`}
          >
            {post.channel}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-12 gap-5">
        <div className="md:col-span-8 space-y-2.5">
          <div className="text-[12px] text-[#68706A]">
            {current.format} · Scheduled: <span className="tabular-nums">{current.day}</span>
          </div>
          <p className="text-[14px] text-[#171A18] leading-relaxed bg-[#FAF9F6] p-4 rounded-lg border border-[#E5E3DC]">
            {current.caption}
          </p>
        </div>

        <div className="md:col-span-4 bg-[#EFF4F1] border border-[#D4DFD8] rounded-lg p-4 flex flex-col justify-between gap-4">
          <div>
            <div className="text-[12px] font-medium text-[#14532D]">Human Approval Gate</div>
            <div className="text-[15px] font-semibold text-[#171A18] mt-1">
              {approvals[selected] ? 'Approved for schedule' : 'Pending owner review'}
            </div>
            <p className="text-[12px] text-[#4A524C] mt-1">
              No draft enters publishing queues without manual sign-off.
            </p>
          </div>
          <button
            type="button"
            onClick={() =>
              setApprovals((prev) => ({ ...prev, [selected]: !prev[selected] }))
            }
            className="w-full py-2 bg-[#14532D] text-white text-[13px] font-semibold rounded-md hover:bg-[#0F3D25] cursor-pointer"
          >
            {approvals[selected] ? 'Return to Review' : 'Approve Draft'}
          </button>
        </div>
      </div>
    </div>
  );
}

// Interactive AI Video Storyboard Demo
export function VideoStoryboardDemo({ concept }: ConceptDemoProps) {
  const scenes = concept.demoConfig?.scenes ?? [];
  const [idx, setIdx] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [vertical, setVertical] = useState(false);

  useEffect(() => {
    if (!playing || scenes.length === 0) return;
    const t = window.setInterval(() => {
      setIdx((prev) => (prev + 1) % scenes.length);
    }, 2800);
    return () => window.clearInterval(t);
  }, [playing, scenes.length]);

  const current = scenes[idx] ?? scenes[0];
  if (!current) return null;

  return (
    <div className="bg-[#171A18] text-white rounded-xl border border-white/10 p-6 space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={() => setPlaying((p) => !p)}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 bg-white text-[#171A18] text-[13px] font-semibold rounded-md cursor-pointer"
          >
            {playing ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
            {playing ? 'Pause' : 'Play Storyboard'}
          </button>
          <span className="text-[12px] font-mono-tech text-white/60 tabular-nums">
            {current.time}
          </span>
        </div>

        <div className="flex gap-1 bg-white/10 p-1 rounded-md">
          <button
            type="button"
            onClick={() => setVertical(false)}
            className={`px-2.5 py-1 text-[12px] rounded cursor-pointer ${
              !vertical ? 'bg-white text-[#171A18] font-medium' : 'text-white/70'
            }`}
          >
            16:9 YouTube
          </button>
          <button
            type="button"
            onClick={() => setVertical(true)}
            className={`px-2.5 py-1 text-[12px] rounded cursor-pointer ${
              vertical ? 'bg-white text-[#171A18] font-medium' : 'text-white/70'
            }`}
          >
            9:16 TikTok / Reels
          </button>
        </div>
      </div>

      <div className="flex justify-center bg-black/40 rounded-lg p-4">
        <div
          className={`relative overflow-hidden rounded-md transition-all duration-300 bg-[#0F3D25] ${
            vertical ? 'w-[220px] aspect-[9/16]' : 'w-full max-w-[740px] aspect-[16/9]'
          }`}
        >
          {concept.imageKey && (
            <ImageWithFallback src={ASSETS[concept.imageKey]} alt={current.title} />
          )}
          <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/40 to-transparent flex flex-col justify-end p-5">
            <div className="text-[11px] font-mono-tech text-emerald-200">{current.time}</div>
            <div className="text-[17px] font-semibold mt-0.5">{current.title}</div>
            <p className="text-[13px] text-white/90 mt-1">{current.voiceover}</p>
            <p className="text-[11px] text-white/60 mt-1">{current.formatNote}</p>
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
              setIdx(i);
            }}
            className={`p-3 rounded-md border text-left cursor-pointer ${
              idx === i
                ? 'bg-white/15 border-white text-white'
                : 'bg-white/5 border-white/10 text-white/60 hover:text-white'
            }`}
          >
            <div className="text-[11px] font-mono-tech tabular-nums">{scene.time}</div>
            <div className="text-[12px] font-medium mt-0.5">{scene.title}</div>
          </button>
        ))}
      </div>
    </div>
  );
}

// Interactive Author Publicity Launch Tracker
export function AuthorCampaignDemo({ concept }: ConceptDemoProps) {
  const initial = concept.demoConfig?.campaigns ?? [];
  const [rows, setRows] = useState(initial);

  const cycle = (idx: number) => {
    const order = ['Drafted', 'Scheduled', 'In Outreach', 'Ready'];
    setRows((prev) =>
      prev.map((row, i) =>
        i === idx
          ? { ...row, status: order[(order.indexOf(row.status) + 1) % order.length] }
          : row
      )
    );
  };

  return (
    <div className="bg-white border border-[#E5E3DC] rounded-xl overflow-hidden">
      <div className="grid grid-cols-1 md:grid-cols-12 border-b border-[#E5E3DC]">
        <div className="md:col-span-5 aspect-[4/3] md:aspect-auto">
          <ImageWithFallback
            src={ASSETS.authorBookEditorial}
            alt="Minimalist linen hardcover book editorial flat-lay"
          />
        </div>
        <div className="md:col-span-7 p-6 flex flex-col justify-center space-y-3">
          <div className="text-[12px] font-medium text-[#14532D]">Secondary Service Concept</div>
          <h4 className="text-[20px] font-bold text-[#171A18]">{concept.fictionalBrand}</h4>
          <p className="text-[14px] text-[#4A524C] leading-relaxed">
            Click any campaign milestone status below to update the launch checklist. No press
            placements, reviews, or sales outcomes are ever guaranteed.
          </p>
        </div>
      </div>

      <div className="divide-y divide-[#E5E3DC]">
        {rows.map((row, i) => (
          <div key={row.stage} className="px-6 py-4 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
            <div>
              <div className="text-[14px] font-semibold text-[#171A18]">
                {row.stage} · {row.channel}
              </div>
              <div className="text-[13px] text-[#4A524C] mt-0.5">{row.deliverable}</div>
            </div>
            <button
              type="button"
              onClick={() => cycle(i)}
              className="px-3.5 py-1.5 text-[12px] font-medium bg-[#EFF4F1] text-[#0F3D25] hover:bg-[#14532D] hover:text-white rounded-md transition-colors cursor-pointer self-start sm:self-auto"
            >
              {row.status}
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}
