"use client";

import { motion } from "motion/react";
import { foreignReview, funnel, insight, ratings, retentionCurve } from "@/content/demo";
import { BackButton, Stars, Sym } from "./bits";
import { compact, easeMove, easeOut, spring, useCount, useSeen } from "../motion";
import { useEffect, useState } from "react";
import { useReducedMotion } from "motion/react";

const rise = {
  off: { opacity: 0, y: 24 },
  on: (i: number) => ({ opacity: 1, y: 0, transition: { duration: 0.65, ease: easeOut, delay: 0.1 + i * 0.12 } }),
};

/** Back button, page title and the 7D / 30D / 90D control, as on every analytics page. */
function PageTop({ title }: { title: string }) {
  return (
    <>
      <div className="relative flex items-center justify-center">
        <span className="absolute left-0">
          <BackButton />
        </span>
        <p className="text-[19px] font-semibold">{title}</p>
      </div>
      <div className="mt-6 grid grid-cols-3 rounded-full bg-fill p-[3px] text-center text-[15px]">
        <span className="py-1.5">7D</span>
        <span className="rounded-full bg-surface py-1.5 font-semibold shadow-sm">30D</span>
        <span className="py-1.5">90D</span>
      </div>
    </>
  );
}

function SectionTitle({ title, sub }: { title: string; sub: string }) {
  return (
    <div>
      <p className="text-[21px] font-bold">{title}</p>
      <p className="text-[15px] text-ink-soft">{sub}</p>
    </div>
  );
}

// ─── Impressions: headline numbers and the discovery funnel ─────────────────────

function FunnelBar({ label, value, rate, i, run }: { label: string; value: number; rate?: string; i: number; run: boolean }) {
  const n = useCount(value, run, { delay: 0.4 + i * 0.35, duration: 1.1 });
  const share = value / funnel[0].value;
  return (
    <>
      {rate && (
        <motion.p custom={2 + i} variants={rise} className="my-1.5 flex items-center justify-center gap-1.5 text-[14px] font-medium text-ink-soft">
          <Sym name="arrowDown" size={14} /> {rate} convert
        </motion.p>
      )}
      <div className={`relative h-[52px] overflow-hidden rounded-[14px] ${i === 0 ? "" : "bg-purple/15"}`}>
        <motion.div
          className="absolute inset-y-0 left-0 rounded-[14px] bg-purple"
          style={{ opacity: i === 0 ? 1 : 0.62 - i * 0.12 }}
          variants={{ off: { width: "0%" }, on: { width: `${Math.max(share * 100, 22)}%`, transition: { duration: 1.1, ease: easeMove, delay: 0.3 + i * 0.35 } } }}
        />
        <div className={`relative flex h-full items-center justify-between px-4 text-[15px] font-semibold ${i === 0 ? "text-white" : ""}`}>
          <span>{label}</span>
          <span className="font-rounded text-[19px] tabular-nums">{compact(n)}</span>
        </div>
      </div>
    </>
  );
}

export function FunnelScreen() {
  const [ref, seen] = useSeen<HTMLDivElement>(0.3);
  const imp = useCount(78_100, seen, { delay: 0.2 });
  const dl = useCount(3_800, seen, { delay: 0.2 });
  return (
    <motion.div ref={ref} initial="off" animate={seen ? "on" : "off"} className="absolute inset-0 px-[20px] pt-[64px]">
      <PageTop title="Impressions" />
      <motion.div custom={0} variants={rise} className="mt-6">
        <SectionTitle title="Headline numbers" sub="The period at a glance" />
        <div className="mt-3 grid grid-cols-2 gap-3">
          {[
            { label: "Impressions", value: compact(imp), delta: "−7.0%" },
            { label: "Downloads", value: compact(dl), delta: "−6.3%" },
          ].map((c) => (
            <div key={c.label} className="card p-4">
              <p className="text-[14px] text-ink-soft">{c.label}</p>
              <p className="font-rounded mt-1 text-[30px] font-bold tabular-nums">{c.value}</p>
              <p className="mt-0.5 flex items-center gap-1 text-[14px] font-semibold text-bad">
                <Sym name="arrowDownRight" size={13} /> {c.delta}
              </p>
            </div>
          ))}
        </div>
      </motion.div>
      <motion.div custom={1} variants={rise} className="mt-7">
        <SectionTitle title="Discovery funnel" sub="Where people drop off between seeing and installing" />
      </motion.div>
      <div className="mt-3">
        {funnel.map((f, i) => (
          <FunnelBar key={f.label} {...f} i={i} run={seen} />
        ))}
      </div>
      <motion.p custom={5} variants={rise} className="mt-5 flex items-center gap-2 text-[16px] font-semibold">
        <Sym name="sparkles" size={18} className="text-purple" /> What does it mean?
        <Sym name="chevronDown" size={15} className="text-ink-soft" />
      </motion.p>
      <motion.div custom={6} variants={rise} className="mt-6">
        <SectionTitle title="By source" sub="Search, Browse, Referrer, Apple Ads" />
        <div className="card mt-3 space-y-3 p-4">
          {sources.map((src, i) => (
            <div key={src.label}>
              <div className="flex justify-between text-[14px]">
                <span>{src.label}</span>
                <span className="font-semibold">{src.share}%</span>
              </div>
              <span className="mt-1.5 block h-[6px] overflow-hidden rounded-full bg-fill">
                <motion.span
                  className="block h-full rounded-full bg-purple"
                  variants={{ off: { width: 0 }, on: { width: `${src.share}%`, transition: { duration: 0.9, ease: easeOut, delay: 1.6 + i * 0.1 } } }}
                />
              </span>
            </div>
          ))}
        </div>
      </motion.div>
    </motion.div>
  );
}

/** Share of impressions by source in the sample data (DemoStory.sources). */
const sources = [
  { label: "App Store Search", share: 52 },
  { label: "App Store Browse", share: 28 },
  { label: "App Referrer", share: 12 },
  { label: "Web Referrer", share: 8 },
];

// ─── Retention: the curve draws itself in ───────────────────────────────────────

/** A smooth line through the points (monotone in x), like Swift Charts' catmullRom interpolation. */
function smooth(pts: readonly (readonly [number, number])[]) {
  let d = `M${pts[0][0]},${pts[0][1]}`;
  for (let i = 0; i < pts.length - 1; i++) {
    const [x0, y0] = pts[Math.max(i - 1, 0)];
    const [x1, y1] = pts[i];
    const [x2, y2] = pts[i + 1];
    const [x3, y3] = pts[Math.min(i + 2, pts.length - 1)];
    const t = 0.2;
    d += ` C${x1 + (x2 - x0) * t},${y1 + (y2 - y0) * t} ${x2 - (x3 - x1) * t},${y2 - (y3 - y1) * t} ${x2},${y2}`;
  }
  return d;
}

export function RetentionScreen() {
  const [ref, seen] = useSeen<HTMLDivElement>(0.3);
  // Chart box in screen points; x positions follow the day number like the app's chart.
  const cw = 310;
  const ch = 190;
  const xs = [1, 7, 14, 28].map((d) => 8 + ((d - 1) / 27) * (cw - 16));
  const ys = retentionCurve.map((p) => ch - (p.value / 100) * ch);
  const path = smooth(xs.map((x, i) => [x, ys[i]] as const));
  const area = `${path} L${xs[3]},${ch} L${xs[0]},${ch} Z`;

  return (
    <motion.div ref={ref} initial="off" animate={seen ? "on" : "off"} className="absolute inset-0 px-[20px] pt-[64px]">
      <PageTop title="Retention" />
      <motion.div custom={0} variants={rise} className="mt-6">
        <SectionTitle title="Retention curve" sub="Share of installs still active on each day" />
      </motion.div>
      <motion.div custom={1} variants={rise} className="relative mt-4">
        <svg viewBox={`-4 -24 ${cw + 48} ${ch + 46}`} className="w-full overflow-visible" aria-hidden>
          {[0, 0.5, 1].map((t) => (
            <g key={t}>
              <line x1={0} x2={cw} y1={ch * t} y2={ch * t} stroke="var(--hairline)" strokeDasharray={t === 1 ? undefined : "3 4"} />
              <text x={cw + 6} y={ch * t + 4} fontSize="11" fill="var(--ink-soft)">{`${100 - t * 100}.0%`}</text>
            </g>
          ))}
          {xs.map((x) => (
            <line key={x} x1={x} x2={x} y1={0} y2={ch} stroke="var(--hairline)" strokeDasharray="3 4" />
          ))}
          <motion.path d={area} fill="var(--purple)" variants={{ off: { opacity: 0 }, on: { opacity: 0.14, transition: { delay: 1.4, duration: 0.6 } } }} />
          <motion.path
            d={path}
            fill="none"
            stroke="var(--purple)"
            strokeWidth={2.5}
            strokeLinecap="round"
            variants={{ off: { pathLength: 0 }, on: { pathLength: 1, transition: { duration: 1.5, ease: easeMove, delay: 0.3 } } }}
          />
          {retentionCurve.map((p, i) => (
            <motion.g key={p.day} variants={{ off: { opacity: 0, scale: 0 }, on: { opacity: 1, scale: 1, transition: { ...spring, delay: 0.35 + i * 0.38 } } }} style={{ originX: `${xs[i]}px`, originY: `${ys[i]}px` }}>
              <circle cx={xs[i]} cy={ys[i]} r={5} fill="var(--purple)" />
              <text x={xs[i]} y={ys[i] - 12} fontSize="12" fontWeight="600" textAnchor="middle" fill="var(--ink-soft)">{`${p.value}%`}</text>
            </motion.g>
          ))}
          {retentionCurve.map((p, i) => (
            <text key={p.day} x={xs[i]} y={ch + 16} fontSize="11" textAnchor="middle" fill="var(--ink-soft)">{p.day}</text>
          ))}
        </svg>
      </motion.div>
      <motion.div custom={3} variants={rise} className="mt-5">
        <SectionTitle title="Headline numbers" sub="The period at a glance" />
        <div className="mt-3 grid grid-cols-2 gap-3">
          {retentionCurve.map((p) => (
            <div key={p.day} className="card p-4">
              <p className="text-[14px] text-ink-soft">Day {p.day.slice(1)}</p>
              <p className="font-rounded mt-1 text-[30px] font-bold">{p.value}%</p>
              <p className="text-[14px] text-ink-soft">Retained</p>
            </div>
          ))}
        </div>
      </motion.div>
    </motion.div>
  );
}

// ─── Reviews: rating, histogram, and a review that translates itself ────────────

export function ReviewsScreen() {
  const [ref, seen] = useSeen<HTMLDivElement>(0.3);
  const avg = useCount(ratings.average, seen, { delay: 0.2 });
  const reduce = useReducedMotion();
  const [translated, setTranslated] = useState(false);
  useEffect(() => {
    if (!seen || reduce) return;
    // Original, then translated, and round again, so the change is easy to catch.
    const id = setInterval(() => setTranslated((t) => !t), 3200);
    return () => clearInterval(id);
  }, [seen, reduce]);
  // With reduced motion, show the translation and keep it still.
  const showTranslated = reduce ? true : translated;
  const text = showTranslated ? foreignReview.translated : foreignReview.original;
  const max = Math.max(...ratings.bars);

  return (
    <motion.div ref={ref} initial="off" animate={seen ? "on" : "off"} className="absolute inset-0 px-[20px] pt-[64px]">
      <PageTop title="Reviews" />
      <motion.div custom={0} variants={rise} className="card mt-6 p-5">
        <p className="text-[19px] font-semibold">Ratings</p>
        <div className="mt-3 flex items-center gap-5">
          <div className="text-center">
            <p className="font-rounded text-[50px] leading-none font-bold tabular-nums">{avg.toFixed(2)}</p>
            <div className="mt-2">
              <Stars value={ratings.average} />
            </div>
            <p className="mt-1 text-[13px] text-ink-soft">{ratings.count} reviews</p>
            <p className="flex items-center justify-center gap-1 text-[13px] font-semibold text-bad">
              <Sym name="arrowDownRight" size={12} /> {ratings.delta}
            </p>
          </div>
          <div className="flex-1 space-y-1.5">
            {ratings.bars.map((n, i) => (
              <div key={i} className="flex items-center gap-2 text-[13px]">
                <span className="w-3 text-ink-soft">{5 - i}</span>
                <span className="text-star">★</span>
                <span className="h-[6px] flex-1 overflow-hidden rounded-full bg-fill">
                  <motion.span
                    className="block h-full rounded-full bg-purple"
                    variants={{ off: { width: 0 }, on: { width: `${(n / max) * 100}%`, transition: { duration: 0.9, ease: easeOut, delay: 0.4 + i * 0.08 } } }}
                  />
                </span>
                <span className="w-3 text-right text-ink-soft">{n}</span>
              </div>
            ))}
          </div>
        </div>
      </motion.div>

      <motion.div custom={2} variants={rise} className="card mt-4 p-4">
        <div className="flex items-center justify-between">
          <Stars value={foreignReview.rating} size={14} />
          <span className="text-[13px] text-ink-soft">{foreignReview.territory}</span>
        </div>
        <motion.div key={showTranslated ? "en" : "de"} initial={{ opacity: 0, filter: "blur(4px)" }} animate={{ opacity: 1, filter: "blur(0px)" }} transition={{ duration: 0.5 }}>
          <p className="mt-2 text-[16px] font-semibold">{text.title}</p>
          <p className="mt-1 text-[15px] leading-snug text-ink-soft">{text.body}</p>
        </motion.div>
        <span className={`mt-3 inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-[13px] font-semibold transition-colors duration-300 ${showTranslated ? "bg-purple text-white" : "bg-purple-soft text-purple"}`}>
          <Sym name="translate" size={14} />
          {showTranslated ? "Show original language" : "Translate to English"}
        </span>
      </motion.div>

      <motion.div custom={3} variants={rise} className="mt-4 rounded-[18px] border-[1.5px] border-purple-line bg-purple-soft p-4">
        <p className="flex items-center gap-2.5 text-[17px] font-semibold">
          <Sym name="sparkles" size={18} className="text-purple" /> Review themes
        </p>
        <div className="mt-3 flex flex-wrap gap-2 text-[13px] font-medium">
          {["Editor layout · 3", "Slower export · 1", "Great presets · 4"].map((t) => (
            <span key={t} className="rounded-full bg-surface px-3 py-1.5">{t}</span>
          ))}
        </div>
      </motion.div>

      <motion.div custom={4} variants={rise} className="mt-6">
        <SectionTitle title="Sentiment" sub="Tap a filter below to narrow the list" />
        <div className="mt-3 flex items-center gap-6">
          <svg viewBox="0 0 120 120" width={120} height={120} className="-rotate-90" aria-hidden>
            {sentiment.map((seg, i) => {
              const total = sentiment.reduce((a, b) => a + b.n, 0);
              const before = sentiment.slice(0, i).reduce((a, b) => a + b.n, 0) / total;
              return (
                <motion.circle
                  key={seg.label}
                  cx={60}
                  cy={60}
                  r={46}
                  fill="none"
                  stroke={seg.color}
                  strokeWidth={18}
                  style={{ rotate: before * 360, originX: "60px", originY: "60px" }}
                  variants={{ off: { pathLength: 0 }, on: { pathLength: seg.n / total - 0.006, transition: { duration: 0.8, ease: easeOut, delay: 1 + i * 0.25 } } }}
                />
              );
            })}
          </svg>
          <div className="space-y-2 text-[15px]">
            {sentiment.map((seg) => (
              <p key={seg.label} className="flex items-center gap-2">
                <span className="h-2.5 w-2.5 rounded-full" style={{ background: seg.color }} />
                <span className="w-20">{seg.label}</span>
                <span className="font-semibold">{seg.n}</span>
              </p>
            ))}
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}

const sentiment = [
  { label: "Positive", n: 7, color: "var(--good)" },
  { label: "Neutral", n: 1, color: "#8e8e93" },
  { label: "Negative", n: 2, color: "var(--bad)" },
];

// ─── AI insight: summary and next step type themselves out ──────────────────────

function useTyping(text: string, run: boolean, delay: number) {
  const reduce = useReducedMotion();
  const [n, setN] = useState(0);
  useEffect(() => {
    if (!run || reduce) return;
    // Paced by the clock, not by tick count, so a throttled tab still finishes on time.
    const begin = performance.now() + delay * 1000;
    const id = setInterval(() => {
      const chars = Math.floor((performance.now() - begin) / 14);
      if (chars <= 0) return;
      setN(Math.min(chars, text.length));
      if (chars >= text.length) clearInterval(id);
    }, 30);
    return () => clearInterval(id);
  }, [run, reduce, text, delay]);
  const count = run && reduce ? text.length : n;
  return { shown: text.slice(0, count), done: count >= text.length };
}

export function InsightScreen() {
  const [ref, seen] = useSeen<HTMLDivElement>(0.3);
  const summary = useTyping(insight.summary, seen, 0.9);
  const next = useTyping(insight.next, summary.done, 0.3);

  return (
    <motion.div ref={ref} initial="off" animate={seen ? "on" : "off"} className="absolute inset-0 px-[20px] pt-[64px]">
      <PageTop title="Impressions" />
      <motion.div custom={0} variants={rise} className="mt-6 grid grid-cols-2 gap-3">
        <div className="card p-4">
          <p className="text-[14px] text-ink-soft">Impressions</p>
          <p className="font-rounded mt-1 text-[30px] font-bold">78.1K</p>
          <p className="flex items-center gap-1 text-[14px] font-semibold text-bad"><Sym name="arrowDownRight" size={13} /> −7.0%</p>
        </div>
        <div className="card p-4">
          <p className="text-[14px] text-ink-soft">Downloads</p>
          <p className="font-rounded mt-1 text-[30px] font-bold">3.8K</p>
          <p className="flex items-center gap-1 text-[14px] font-semibold text-bad"><Sym name="arrowDownRight" size={13} /> −6.3%</p>
        </div>
      </motion.div>

      <motion.div custom={1} variants={rise} className="mt-4 rounded-[18px] border-[1.5px] border-purple-line bg-purple-soft p-5">
        <div className="flex items-center justify-between">
          <p className="flex items-center gap-3 text-[19px] font-semibold">
            <Sym name="sparkles" size={20} className="text-purple" /> Summary
          </p>
          <Sym name="chevronDown" size={18} className="rotate-180 text-ink-soft" />
        </div>
        <p className="mt-3 min-h-[120px] text-[17px] leading-relaxed">
          {summary.shown}
          {seen && !summary.done && <span className="caret ml-0.5 inline-block h-[18px] w-[2px] translate-y-[3px] bg-purple" />}
        </p>
        <p className="mt-2 flex items-center gap-2 text-[14px] text-ink-soft">
          <Sym name="iphone" size={15} /> Generated on-device
        </p>
      </motion.div>

      <motion.div custom={2} variants={rise} className="mt-4 rounded-[18px] border-[1.5px] border-peach-line bg-peach p-5">
        <div className="flex items-center justify-between">
          <p className="flex items-center gap-3 text-[19px] font-semibold">
            <Sym name="bulb" size={20} className="text-orange" /> Next Step
          </p>
          <Sym name="chevronDown" size={18} className="rotate-180 text-ink-soft" />
        </div>
        <p className="mt-3 min-h-[76px] text-[17px] leading-relaxed">
          {next.shown}
          {summary.done && !next.done && <span className="caret ml-0.5 inline-block h-[18px] w-[2px] translate-y-[3px] bg-orange" />}
        </p>
      </motion.div>
    </motion.div>
  );
}
