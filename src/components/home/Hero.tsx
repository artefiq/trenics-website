"use client";

import { motion, useScroll, useTransform } from "motion/react";
import { useRef } from "react";
import { CtaButton } from "../CtaButton";
import { Phone } from "../mockups/Phone";
import { DashboardScreen } from "../mockups/DashboardScreen";
import { Sym } from "../mockups/bits";
import { easeOut, spring } from "../motion";

const line = {
  hidden: { opacity: 0, y: 30 },
  show: (i: number) => ({ opacity: 1, y: 0, transition: { duration: 0.8, ease: easeOut, delay: 0.1 + i * 0.12 } }),
};

export function Hero() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  // The phone drifts up a little slower than the page; the chips drift at their own pace.
  const phoneY = useTransform(scrollYProgress, [0, 1], [0, -60]);
  const chipA = useTransform(scrollYProgress, [0, 1], [0, -140]);
  const chipB = useTransform(scrollYProgress, [0, 1], [0, -30]);

  return (
    <section ref={ref} className="relative overflow-hidden">
      <div className="texture pointer-events-none absolute inset-x-0 top-0 h-[620px]" aria-hidden />
      <div className="relative mx-auto grid max-w-6xl items-center gap-14 px-4 pt-14 pb-20 sm:px-6 md:pt-20 lg:grid-cols-[1.1fr_0.9fr] lg:gap-8 lg:pb-28">
        <motion.div initial="hidden" animate="show">
          <motion.p custom={0} variants={line} className="inline-flex items-center gap-2 rounded-full bg-surface/70 px-3 py-1.5 text-sm font-medium text-ink-soft shadow-[0_2px_10px_var(--shadow)] backdrop-blur">
            <span className="h-2 w-2 rounded-full bg-purple" />
            For indie developers on the App Store
          </motion.p>
          <motion.h1 custom={1} variants={line} className="mt-6 text-[2.75rem] leading-[1.05] font-bold tracking-tight sm:text-6xl lg:text-[4.25rem]">
            All your app numbers
            <span className="block text-purple">in one place.</span>
          </motion.h1>
          <motion.p custom={2} variants={line} className="mt-6 max-w-xl text-lg leading-relaxed text-ink-soft sm:text-xl">
            Impressions, retention and reviews for every app you ship, on your iPhone. On-device AI tells you what changed
            and what to do next, in plain language.
          </motion.p>
          <motion.div custom={3} variants={line} className="mt-9 flex flex-wrap items-center gap-x-6 gap-y-4">
            <CtaButton />
            <p className="max-w-[15rem] text-sm leading-snug text-ink-soft">
              No key yet? Try every screen with built-in <strong className="font-semibold text-ink">sample data</strong>.
            </p>
          </motion.div>
        </motion.div>

        <div className="relative mx-auto w-full max-w-[340px]">
          <motion.div
            style={{ y: phoneY }}
            initial={{ opacity: 0, y: 60, rotate: -2 }}
            animate={{ opacity: 1, y: 0, rotate: 0 }}
            transition={{ duration: 1, ease: easeOut, delay: 0.2 }}
          >
            <Phone width={340} label="The Trenics dashboard with three sample apps. Lumen Photo is flagged as needing attention: impressions, retention and reviews are all down.">
              <DashboardScreen />
            </Phone>
          </motion.div>

          <motion.div style={{ y: chipA }} className="absolute top-[22%] -left-6 sm:-left-20" aria-hidden>
            <motion.div
              initial={{ opacity: 0, scale: 0.8, x: -20 }}
              animate={{ opacity: 1, scale: 1, x: 0 }}
              transition={{ ...spring, delay: 1.6 }}
              className="flex items-center gap-2.5 rounded-2xl bg-surface px-3.5 py-2.5 shadow-[0_12px_30px_var(--shadow)]"
            >
              <span className="grid h-8 w-8 place-items-center rounded-xl bg-purple-soft text-purple">
                <Sym name="sparkles" size={17} />
              </span>
              <span className="text-sm leading-tight">
                <span className="block font-semibold">AI on your iPhone</span>
                <span className="text-ink-soft">Nothing sent to us</span>
              </span>
            </motion.div>
          </motion.div>

          <motion.div style={{ y: chipB }} className="absolute bottom-[16%] -right-4 sm:-right-16" aria-hidden>
            <motion.div
              initial={{ opacity: 0, scale: 0.8, x: 20 }}
              animate={{ opacity: 1, scale: 1, x: 0 }}
              transition={{ ...spring, delay: 2.1 }}
              className="rounded-2xl bg-surface px-4 py-3 shadow-[0_12px_30px_var(--shadow)]"
            >
              <p className="text-xs text-ink-soft">Pocket Ledger · Reviews</p>
              <p className="font-rounded text-2xl font-bold">
                1.6 <span className="text-base text-bad">−2.9</span>
              </p>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
