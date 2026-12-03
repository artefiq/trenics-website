"use client";

import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { useEffect, useState } from "react";
import { accounts } from "@/content/demo";
import { BackButton, Sym } from "./bits";
import { easeOut, spring, useSeen } from "../motion";

const rise = {
  off: { opacity: 0, y: 24 },
  on: (i: number) => ({ opacity: 1, y: 0, transition: { duration: 0.65, ease: easeOut, delay: 0.1 + i * 0.1 } }),
};

/** Profile: a list of App Store Connect accounts. The active one changes on a loop. */
export function AccountsScreen() {
  const [ref, seen] = useSeen<HTMLDivElement>(0.3);
  const reduce = useReducedMotion();
  const [active, setActive] = useState(0);
  const [banner, setBanner] = useState(false);

  useEffect(() => {
    if (!seen || reduce) return;
    const id = setInterval(() => {
      setActive((a) => (a + 1) % accounts.length);
      setBanner(true);
      setTimeout(() => setBanner(false), 1600);
    }, 2800);
    return () => clearInterval(id);
  }, [seen, reduce]);

  const current = accounts[active];

  return (
    <motion.div ref={ref} initial="off" animate={seen ? "on" : "off"} className="absolute inset-0 px-[20px] pt-[64px]">
      <div className="relative flex items-center justify-center">
        <span className="absolute left-0">
          <BackButton />
        </span>
        <p className="text-[19px] font-semibold">Profile</p>
      </div>

      <motion.div custom={0} variants={rise} className="mt-8 flex flex-col items-center">
        <motion.span key={current.initials} initial={{ scale: 0.8, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} transition={spring} className="grid h-[84px] w-[84px] place-items-center rounded-full bg-purple text-[30px] font-bold text-white">
          {current.initials}
        </motion.span>
        <p className="mt-3 text-[24px] font-bold">{current.name}</p>
        <p className="text-[15px] text-ink-soft">{current.apps} apps</p>
      </motion.div>

      <motion.p custom={1} variants={rise} className="mt-7 px-1 text-[13px] font-medium tracking-wide text-ink-soft uppercase">
        Accounts
      </motion.p>
      <motion.div custom={2} variants={rise} className="card mt-2 overflow-hidden">
        {accounts.map((a, i) => (
          <div key={a.name} className={`flex items-center gap-3 px-4 py-3.5 ${i > 0 ? "border-t border-hairline" : ""}`}>
            <span className="grid h-[40px] w-[40px] place-items-center rounded-full bg-purple-soft text-[14px] font-bold text-purple">{a.initials}</span>
            <div className="flex-1">
              <p className="text-[17px] font-medium">{a.name}</p>
              <p className="text-[13px] text-ink-soft">{a.apps} apps</p>
            </div>
            {i === active && (
              <motion.span layoutId="active-account" transition={spring} className="grid h-[26px] w-[26px] place-items-center rounded-full bg-purple text-white">
                <Sym name="check" size={15} />
              </motion.span>
            )}
          </div>
        ))}
        <div className="flex items-center gap-3 border-t border-hairline px-4 py-3.5 text-purple">
          <span className="grid h-[40px] w-[40px] place-items-center rounded-full bg-purple-soft">
            <Sym name="plus" size={18} />
          </span>
          <p className="text-[17px] font-medium">Add another account</p>
        </div>
      </motion.div>

      <motion.div custom={3} variants={rise} className="card mt-5 flex items-center justify-between px-4 py-3.5">
        <p className="text-[17px]">Dark mode</p>
        <span className="h-[31px] w-[51px] rounded-full bg-fill p-[2px]">
          <span className="block h-[27px] w-[27px] rounded-full bg-white shadow" />
        </span>
      </motion.div>

      <AnimatePresence>
        {banner && (
          <motion.div
            initial={{ y: 40, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: 40, opacity: 0 }}
            transition={{ duration: 0.35, ease: easeOut }}
            className="absolute inset-x-[20px] bottom-[40px] flex items-center gap-3 rounded-[18px] bg-ink px-4 py-3.5 text-page shadow-lg"
          >
            <Sym name="check" size={18} />
            <p className="text-[15px] font-medium">Switched to {current.name}</p>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}
