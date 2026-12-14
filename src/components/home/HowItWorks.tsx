"use client";

import { motion, useReducedMotion } from "motion/react";
import { useEffect, useState } from "react";
import { Reveal, easeOut, useSeen } from "../motion";
import { Sym, type SymName } from "../mockups/bits";

/** A field that types its value in once it's on screen. */
function TypedField({ label, value, run, delay, mask = false }: { label: string; value: string; run: boolean; delay: number; mask?: boolean }) {
  const reduce = useReducedMotion();
  const [n, setN] = useState(0);
  useEffect(() => {
    if (!run || reduce) return;
    const begin = performance.now() + delay * 1000;
    const id = setInterval(() => {
      const chars = Math.floor((performance.now() - begin) / 45);
      if (chars <= 0) return;
      setN(Math.min(chars, value.length));
      if (chars >= value.length) clearInterval(id);
    }, 40);
    return () => clearInterval(id);
  }, [run, reduce, value, delay]);
  const shown = value.slice(0, run && reduce ? value.length : n);
  return (
    <div className="rounded-xl bg-fill px-3.5 py-2.5">
      <p className="text-xs text-ink-soft">{label}</p>
      <p className="font-mono text-sm">{mask ? shown.replace(/[^-\s]/g, "•") : shown}&#8203;</p>
    </div>
  );
}

const steps: { icon: SymName; title: string; body: string }[] = [
  {
    icon: "key",
    title: "Create an API key",
    body: "In App Store Connect, go to Users and Access, then Integrations. Make a key with the Admin role and download its .p8 file. The in-app guide walks you through it.",
  },
  {
    icon: "lock",
    title: "Add it to Trenics",
    body: "Enter the Issuer ID, the Key ID and the contents of the .p8 file. The private key goes straight into the Keychain on your iPhone.",
  },
  {
    icon: "chart",
    title: "Read your numbers",
    body: "Reviews show up right away. Impressions and retention follow once Apple's reports are ready, which takes 24 to 48 hours on a new key.",
  },
];

export function HowItWorks() {
  const [ref, seen] = useSeen<HTMLDivElement>(0.4);
  return (
    <section id="how" className="mx-auto max-w-6xl scroll-mt-20 px-4 py-20 sm:px-6 md:py-28">
      <Reveal className="max-w-2xl">
        <p className="text-sm font-semibold tracking-widest text-purple uppercase">How it works</p>
        <h2 className="mt-3 text-4xl font-bold tracking-tight sm:text-5xl">Set up once, in about five minutes.</h2>
      </Reveal>

      <div ref={ref} className="relative mt-12 grid gap-4 md:grid-cols-3">
        {/* The line that joins the three steps draws itself across. */}
        <motion.div
          aria-hidden
          className="absolute top-[3.25rem] right-[16%] left-[16%] hidden h-0.5 origin-left bg-purple-line md:block"
          initial={{ scaleX: 0 }}
          animate={{ scaleX: seen ? 1 : 0 }}
          transition={{ duration: 1.4, ease: easeOut, delay: 0.3 }}
        />
        {steps.map((s, i) => (
          <Reveal key={s.title} delay={i * 0.15} className="card relative p-7">
            <div className="flex items-center gap-3">
              <span className="relative grid h-12 w-12 place-items-center rounded-2xl bg-purple text-white">
                <Sym name={s.icon} size={22} />
              </span>
              <span className="font-rounded text-sm font-semibold text-ink-soft">Step {i + 1}</span>
            </div>
            <h3 className="mt-5 text-xl font-semibold">{s.title}</h3>
            <p className="mt-2 leading-relaxed text-ink-soft">{s.body}</p>
            {i === 1 && (
              <div className="mt-5 space-y-2" aria-hidden>
                <TypedField label="Issuer ID" value="57246542-96fe-1a63-e053" run={seen} delay={0.8} />
                <TypedField label="Key ID" value="2X9R4HXF34" run={seen} delay={2} />
                <TypedField label="Private key (.p8)" value="MIGTAgEAMBMGByqGSM49AgEG" run={seen} delay={2.6} mask />
              </div>
            )}
          </Reveal>
        ))}
      </div>

      <Reveal delay={0.2} className="mt-4 flex flex-col items-start gap-4 rounded-[1.25rem] border-[1.5px] border-peach-line bg-peach p-6 sm:flex-row sm:items-center">
        <span className="grid h-11 w-11 shrink-0 place-items-center rounded-2xl bg-orange-soft text-orange">
          <Sym name="sparkles" size={20} />
        </span>
        <p className="leading-relaxed">
          <strong className="font-semibold">Just looking?</strong>{" "}
          <span className="text-ink-soft">
            Tap <em>Try with sample data</em> on the last onboarding page. Three made-up apps, each with its own story, and no key needed.
            It never contacts App Store Connect.
          </span>
        </p>
      </Reveal>
    </section>
  );
}
