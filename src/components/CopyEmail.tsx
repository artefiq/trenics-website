"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";

export function CopyEmail({ email }: { email: string }) {
  const [copied, setCopied] = useState(false);
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(email);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      // Clipboard blocked: the address is on screen to select by hand.
    }
  };
  return (
    <button
      type="button"
      onClick={copy}
      className="relative inline-flex min-w-[9.5rem] items-center justify-center gap-2 rounded-full border-2 border-purple text-purple px-6 py-3.5 font-bold transition-colors hover:bg-purple hover:text-on-purple"
    >
      <AnimatePresence mode="wait" initial={false}>
        <motion.span
          key={copied ? "y" : "n"}
          initial={{ y: 8, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: -8, opacity: 0 }}
          transition={{ duration: 0.15 }}
        >
          {copied ? "Copied ✓" : "Copy email"}
        </motion.span>
      </AnimatePresence>
      <span className="sr-only" aria-live="polite">{copied ? "Email address copied" : ""}</span>
    </button>
  );
}
