"use client";

import { motion } from "motion/react";
import { demoApps, overview, type DemoApp } from "@/content/demo";
import { AppTile, DeltaText, DemoBadge, Sym } from "./bits";
import { compact, easeOut, spring, useCount, useSeen } from "../motion";

const rise = {
  off: { opacity: 0, y: 28 },
  on: (i: number) => ({ opacity: 1, y: 0, transition: { duration: 0.7, ease: easeOut, delay: 0.15 + i * 0.12 } }),
};

function Metric({ value, format, delta, label, run, delay }: { value: number; format: (n: number) => string; delta: DemoApp["impressionsDelta"]; label: string; run: boolean; delay: number }) {
  const n = useCount(value, run, { delay, duration: 1.3 });
  return (
    <div className="flex-1">
      <p className="flex items-baseline gap-1.5">
        <span className="font-rounded text-[21px] font-bold tabular-nums">{format(n)}</span>
        <motion.span
          className="text-[13px]"
          variants={{ off: { opacity: 0, y: 6 }, on: { opacity: 1, y: 0, transition: { delay: delay + 1.1, duration: 0.4 } } }}
        >
          <DeltaText delta={delta} />
        </motion.span>
      </p>
      <p className="mt-0.5 text-[13px] text-ink-soft">{label}</p>
    </div>
  );
}

export function AppCard({ app, i, run }: { app: DemoApp; i: number; run: boolean }) {
  const d = 0.5 + i * 0.15;
  return (
    <motion.div custom={i + 3} variants={rise} className="card p-4">
      <div className="flex items-center gap-3.5">
        <AppTile icon={app.icon} />
        <p className="flex-1 text-[18px] font-semibold">{app.name}</p>
        <Sym name="chevron" size={18} className="text-ink-soft" />
      </div>
      <div className="my-3.5 h-px bg-hairline" />
      <div className="flex gap-3">
        <Metric value={app.impressions} format={compact} delta={app.impressionsDelta} label="Impressions" run={run} delay={d} />
        <Metric value={app.retention} format={(n) => `${Math.round(n)}%`} delta={app.retentionDelta} label="Retention" run={run} delay={d} />
        <Metric value={app.rating} format={(n) => n.toFixed(1)} delta={app.ratingDelta} label="Reviews" run={run} delay={d} />
      </div>
    </motion.div>
  );
}

/** The dashboard as it looks in sample-data mode. Plays once when it scrolls into view. */
export function DashboardScreen({ showApps = 2 }: { showApps?: number }) {
  const [ref, seen] = useSeen<HTMLDivElement>(0.3);
  const avg = useCount(overview.avgScore, seen, { delay: 0.3 });
  const reviews = useCount(overview.reviews, seen, { delay: 0.3 });
  const lumen = demoApps[1];

  return (
    <motion.div ref={ref} initial="off" animate={seen ? "on" : "off"} className="absolute inset-0 px-[20px] pt-[84px]">
      <motion.div custom={0} variants={rise} className="flex items-start justify-between">
        <div>
          <p className="text-[34px] leading-tight font-bold tracking-tight">Hello, Demo</p>
          <div className="mt-1.5">
            <DemoBadge />
          </div>
        </div>
        <span className="grid h-[50px] w-[50px] place-items-center rounded-full bg-purple text-[19px] font-bold text-white">DE</span>
      </motion.div>

      <motion.div custom={0.5} variants={rise} className="mt-4 flex h-[46px] items-center gap-2.5 rounded-[16px] bg-fill px-4 text-[17px] text-ink-soft">
        <Sym name="search" size={18} />
        Search
      </motion.div>

      <motion.div custom={1} variants={rise} className="card mt-4 p-4">
        <div className="flex items-center justify-between">
          <p className="text-[17px] font-semibold">Overview</p>
          <Sym name="chevronDown" size={18} className="text-ink-soft" />
        </div>
        <div className="mt-2.5 grid grid-cols-3 divide-x divide-hairline">
          <div>
            <p className="font-rounded text-[24px] font-bold">{overview.apps}</p>
            <p className="text-[13px] text-ink-soft">Apps</p>
          </div>
          <div className="pl-3">
            <p className="font-rounded text-[24px] font-bold text-purple tabular-nums">{avg.toFixed(2)}</p>
            <p className="text-[13px] text-ink-soft">Avg. score</p>
          </div>
          <div className="pl-3">
            <p className="font-rounded text-[24px] font-bold tabular-nums">{Math.round(reviews)}</p>
            <p className="text-[13px] text-ink-soft">Reviews</p>
          </div>
        </div>
      </motion.div>

      <motion.div
        variants={{ off: { opacity: 0, scale: 0.92, y: 20 }, on: { opacity: 1, scale: 1, y: 0, transition: { ...spring, delay: 0.75 } } }}
        className="attention mt-4 rounded-[20px] p-5 text-white"
      >
        <div className="flex items-center justify-between text-[15px] text-white/85">
          Needs your attention
          <Sym name="chevron" size={17} />
        </div>
        <div className="mt-3 flex items-center gap-3">
          <AppTile icon={lumen.icon} size={44} onPurple />
          <p className="text-[21px] font-bold">{lumen.name}</p>
        </div>
        <p className="mt-3 text-[15px] leading-snug text-white/90">
          3 of 3 metrics need attention this week. Impressions, retention, and reviews are down.
        </p>
      </motion.div>

      <motion.div custom={2.5} variants={rise} className="mt-6">
        <p className="text-[22px] font-bold">Your Apps</p>
        <p className="text-[15px] text-ink-soft">Updated just now</p>
      </motion.div>

      <div className="mt-3 space-y-3.5">
        {demoApps.slice(0, showApps).map((app, i) => (
          <AppCard key={app.name} app={app} i={i} run={seen} />
        ))}
      </div>
    </motion.div>
  );
}
