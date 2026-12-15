"use client";

import Link from "next/link";
import { motion } from "motion/react";
import { CtaButton } from "../CtaButton";
import { ctaBlurb, site } from "@/site.config";
import { Reveal, easeOut } from "../motion";
import { Sym, type SymName } from "../mockups/bits";

const requirements: { icon: SymName; title: string; body: string }[] = [
  { icon: "iphone", title: "iPhone with iOS 26", body: "Or later." },
  { icon: "key", title: "An App Store Connect API key", body: "With the Admin role, so Trenics can request analytics reports." },
  { icon: "sparkles", title: "Apple Intelligence for AI insights", body: "On other iPhone models you still get every number and chart." },
];

export function Requirements() {
  return (
    <section className="mx-auto max-w-6xl px-4 pb-20 sm:px-6">
      <Reveal className="card grid gap-8 p-7 sm:p-10 md:grid-cols-[0.8fr_2fr]">
        <div>
          <p className="text-sm font-semibold tracking-widest text-purple uppercase">What you need</p>
          <h2 className="mt-3 text-3xl font-bold tracking-tight">Requirements</h2>
          <Link href="/support" className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-purple hover:underline">
            Setup help and FAQ <Sym name="chevron" size={14} />
          </Link>
        </div>
        <ul className="grid gap-6 sm:grid-cols-3">
          {requirements.map((r) => (
            <li key={r.title}>
              <span className="grid h-11 w-11 place-items-center rounded-2xl bg-purple-soft text-purple">
                <Sym name={r.icon} size={20} />
              </span>
              <p className="mt-4 font-semibold">{r.title}</p>
              <p className="mt-1 text-sm leading-relaxed text-ink-soft">{r.body}</p>
            </li>
          ))}
        </ul>
      </Reveal>
    </section>
  );
}

export function FinalCta() {
  return (
    <section id="get" className="mx-auto max-w-6xl px-4 pb-24 sm:px-6">
      <Reveal className="attention relative overflow-hidden rounded-[2rem] p-8 text-white sm:p-14">
        {/* Slow-drifting light, like the texture at the top of the app. */}
        <motion.div
          aria-hidden
          className="absolute -top-32 -right-24 h-80 w-80 rounded-full bg-[#f6a6c1]/30 blur-3xl"
          animate={{ x: [0, -40, 0], y: [0, 30, 0] }}
          transition={{ duration: 12, repeat: Infinity, ease: "easeInOut" }}
        />
        <motion.div
          aria-hidden
          className="absolute -bottom-40 -left-20 h-96 w-96 rounded-full bg-[#9d93ff]/30 blur-3xl"
          animate={{ x: [0, 50, 0], y: [0, -20, 0] }}
          transition={{ duration: 14, repeat: Infinity, ease: "easeInOut" }}
        />
        <div className="relative grid items-center gap-10 md:grid-cols-[1fr_auto]">
          <div>
            <motion.img
              src="/brand/app-icon.png"
              alt=""
              width={72}
              height={72}
              className="rounded-[18px] shadow-lg"
              initial={{ rotate: -8, scale: 0.8, opacity: 0 }}
              whileInView={{ rotate: 0, scale: 1, opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, ease: easeOut }}
            />
            <h2 className="mt-6 max-w-2xl text-4xl leading-tight font-bold tracking-tight sm:text-5xl">
              Stop digging through reports.
              <span className="block text-white/70">Start knowing what to fix.</span>
            </h2>
            <p className="mt-4 max-w-xl text-lg text-white/80">
              {ctaBlurb} Made by developers who ship on the App Store too.
            </p>
          </div>
          <div className="flex flex-col items-start gap-4 md:items-center">
            <CtaButton tone="light" />
            {site.ctaKind === "appstore" && site.appStoreQr && (
              // Only on devices with a mouse or trackpad: on a phone, the badge itself is the way in.
              <div className="hidden items-center gap-3 rounded-2xl bg-white/12 p-2 pr-4 ring-1 ring-white/20 pointer-fine:flex">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={site.appStoreQr}
                  alt="QR code that opens Trenics on the App Store"
                  width={80}
                  height={80}
                  className="rounded-lg bg-white"
                />
                <p className="max-w-[8rem] text-xs leading-snug text-white/80">Scan with your iPhone camera to get Trenics.</p>
              </div>
            )}
          </div>
        </div>
      </Reveal>
    </section>
  );
}
