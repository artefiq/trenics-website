"use client";

import { stats, type Stat } from "@/content/stats";
import { CountUp, Reveal } from "../motion";
import { Sym, type SymName } from "../mockups/bits";

const problems: { icon: SymName; title: string; body: string }[] = [
  {
    icon: "doc",
    title: "Your numbers are hard to reach",
    body: "App Store Connect spreads the figures you check every day across slow web pages and downloadable reports. Several apps, or several accounts, means many clicks and some spreadsheet work.",
  },
  {
    icon: "chart",
    title: "Numbers alone don't say what to do",
    body: "A drop in impressions or a cluster of one-star reviews only matters once you know why, and what to change. A chart can't tell you that.",
  },
];

function format(s: Stat) {
  return (n: number) => {
    const r = Math.round(n);
    if (s.kind === "percent") return `${r}%`;
    if (s.kind === "millions") return `${r}${s.suffix ?? "M"}`;
    return `${r}`;
  };
}

export function Why() {
  return (
    <section className="mx-auto max-w-6xl px-4 py-20 sm:px-6 md:py-28">
      <Reveal className="max-w-2xl">
        <p className="text-sm font-semibold tracking-widest text-purple uppercase">Why Trenics</p>
        <h2 className="mt-3 text-4xl font-bold tracking-tight sm:text-5xl">You shipped the app. Now you need to know how it&apos;s doing.</h2>
      </Reveal>

      <div className="mt-10 grid gap-4 md:grid-cols-2">
        {problems.map((p, i) => (
          <Reveal key={p.title} delay={i * 0.1}>
            <div className="card h-full p-7">
              <span className="grid h-12 w-12 place-items-center rounded-2xl bg-purple-soft text-purple">
                <Sym name={p.icon} size={24} />
              </span>
              <h3 className="mt-5 text-xl font-semibold">{p.title}</h3>
              <p className="mt-2 leading-relaxed text-ink-soft">{p.body}</p>
            </div>
          </Reveal>
        ))}
      </div>

      <div className="mt-4 grid gap-4 md:grid-cols-3">
        {stats.map((s, i) => (
          <Reveal key={s.title} delay={0.1 + i * 0.12}>
            <figure className="attention flex h-full flex-col rounded-[1.25rem] p-7 text-white">
              <CountUp to={s.value} format={format(s)} className="font-rounded text-6xl font-bold tracking-tight tabular-nums" duration={1.6} />
              <p className="mt-2 text-lg font-semibold">{s.title}</p>
              <p className="mt-3 leading-relaxed text-white/80">{s.body}</p>
              <figcaption className="mt-auto pt-5 text-sm">
                <a href={s.href} target="_blank" rel="noopener noreferrer" className="text-white/65 underline underline-offset-2 hover:text-white">
                  {s.cite}
                </a>
              </figcaption>
            </figure>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
