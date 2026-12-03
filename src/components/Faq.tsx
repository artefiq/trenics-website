"use client";

import { AnimatePresence, motion } from "motion/react";
import { useId, useState } from "react";
import { easeOut } from "./motion";
import { Sym } from "./mockups/bits";

export type FaqItem = { q: string; a: React.ReactNode };

function Item({ item, defaultOpen }: { item: FaqItem; defaultOpen: boolean }) {
  const [open, setOpen] = useState(defaultOpen);
  const id = useId();
  return (
    <div className="border-b border-hairline last:border-b-0">
      <h3>
        <button
          type="button"
          aria-expanded={open}
          aria-controls={id}
          onClick={() => setOpen((o) => !o)}
          className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left text-lg font-semibold"
        >
          {item.q}
          <motion.span animate={{ rotate: open ? 180 : 0 }} transition={{ duration: 0.25 }} className="shrink-0 text-ink-soft">
            <Sym name="chevronDown" size={18} />
          </motion.span>
        </button>
      </h3>
      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            id={id}
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3, ease: easeOut }}
            className="overflow-hidden"
          >
            <div className="prose-legal px-6 pb-6">{item.a}</div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export function Faq({ items }: { items: FaqItem[] }) {
  return (
    <div className="card overflow-hidden">
      {items.map((item, i) => (
        <Item key={item.q} item={item} defaultOpen={i === 0} />
      ))}
    </div>
  );
}
