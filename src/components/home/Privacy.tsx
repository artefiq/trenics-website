"use client";

import Link from "next/link";
import { motion } from "motion/react";
import { Reveal, easeOut, useSeen } from "../motion";
import { Sym, type SymName } from "../mockups/bits";

const onDevice: { icon: SymName; title: string; body: string }[] = [
  { icon: "lock", title: "Keychain", body: "Your private key, readable only by Trenics on this iPhone." },
  { icon: "chip", title: "Foundation Models", body: "Summaries, next steps and review themes." },
  { icon: "translate", title: "Translation", body: "Reviews in other languages." },
  { icon: "doc", title: "Cache", body: "Reports for a day, icons for a week." },
];

/** A picture of where data goes: everything stays on the iPhone, one signed line goes to Apple. */
export function Privacy() {
  const [ref, seen] = useSeen<HTMLDivElement>(0.35);
  return (
    <section id="privacy" className="mx-auto max-w-6xl scroll-mt-20 px-4 py-20 sm:px-6 md:py-28">
      <div className="grid items-center gap-12 lg:grid-cols-[0.75fr_1.25fr]">
        <Reveal>
          <p className="text-sm font-semibold tracking-widest text-purple uppercase">Privacy</p>
          <h2 className="mt-3 text-4xl font-bold tracking-tight sm:text-5xl">Your numbers stay yours.</h2>
          <p className="mt-5 text-lg leading-relaxed text-ink-soft">
            Trenics has no servers, no accounts, no analytics and no ads. The only place it connects to is Apple&apos;s App Store
            Connect API, with requests signed on your iPhone. We never see your key, your apps or your reviews.
          </p>
          <Link href="/privacy" className="mt-6 inline-flex items-center gap-1.5 font-semibold text-purple hover:underline">
            Read the privacy policy <Sym name="chevron" size={16} />
          </Link>
        </Reveal>

        <div ref={ref} className="relative" role="img" aria-label="Diagram: the iPhone holds the key, the AI, translation and the cache. One signed connection goes to Apple's App Store Connect API. There is no Trenics server.">
          <div className="grid gap-4 sm:grid-cols-[1.35fr_auto_1fr] sm:items-center" aria-hidden>
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              animate={seen ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.7, ease: easeOut }}
              className="card p-5"
            >
              <p className="flex items-center gap-2 font-semibold">
                <Sym name="iphone" size={18} className="text-purple" /> Your iPhone
              </p>
              <div className="mt-4 grid grid-cols-2 gap-2.5">
                {onDevice.map((d, i) => (
                  <motion.div
                    key={d.title}
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={seen ? { opacity: 1, scale: 1 } : {}}
                    transition={{ duration: 0.5, ease: easeOut, delay: 0.3 + i * 0.1 }}
                    className="rounded-2xl bg-purple-soft p-3"
                  >
                    <Sym name={d.icon} size={18} className="text-purple" />
                    <p className="mt-1.5 text-sm font-semibold">{d.title}</p>
                    <p className="mt-0.5 text-xs leading-snug text-ink-soft">{d.body}</p>
                  </motion.div>
                ))}
              </div>
            </motion.div>

            {/* The one connection, with packets travelling along it. */}
            <div className="relative mx-auto h-16 w-0.5 sm:h-0.5 sm:w-14">
              <motion.div
                className="absolute inset-0 origin-top bg-purple-line sm:origin-left"
                initial={{ scale: 0 }}
                animate={seen ? { scale: 1 } : {}}
                transition={{ duration: 0.6, delay: 0.8 }}
              />
              {seen &&
                [0, 1].map((k) => (
                  <span key={k}>
                    {/* Down the line on phones, across it on wider screens. */}
                    <motion.span
                      className="absolute left-1/2 h-2 w-2 -translate-x-1/2 -translate-y-1/2 rounded-full bg-purple sm:hidden"
                      animate={{ top: ["0%", "100%"], opacity: [0, 1, 1, 0] }}
                      transition={{ duration: 1.6, repeat: Infinity, delay: 1.4 + k * 0.8, ease: "linear" }}
                    />
                    <motion.span
                      className="absolute top-1/2 hidden h-2 w-2 -translate-x-1/2 -translate-y-1/2 rounded-full bg-purple sm:block"
                      animate={{ left: ["0%", "100%"], opacity: [0, 1, 1, 0] }}
                      transition={{ duration: 1.6, repeat: Infinity, delay: 1.4 + k * 0.8, ease: "linear" }}
                    />
                  </span>
                ))}
            </div>

            <div className="space-y-3">
              <motion.div
                initial={{ opacity: 0, x: 30 }}
                animate={seen ? { opacity: 1, x: 0 } : {}}
                transition={{ duration: 0.7, ease: easeOut, delay: 1 }}
                className="card p-5"
              >
                <p className="text-xs font-medium text-ink-soft">The only connection</p>
                <p className="mt-1 font-semibold">App Store Connect API</p>
                <p className="mt-1 text-sm text-ink-soft">Apple · signed with your key on the device</p>
              </motion.div>
              <motion.div
                initial={{ opacity: 0, x: 30 }}
                animate={seen ? { opacity: 1, x: 0 } : {}}
                transition={{ duration: 0.7, ease: easeOut, delay: 1.2 }}
                className="flex items-center gap-3 rounded-[1.25rem] border-[1.5px] border-dashed border-hairline p-5 text-ink-soft"
              >
                <Sym name="cloudOff" size={22} />
                <div>
                  <p className="font-semibold text-ink line-through decoration-bad decoration-2">Trenics servers</p>
                  <p className="text-sm">There aren&apos;t any.</p>
                </div>
              </motion.div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
