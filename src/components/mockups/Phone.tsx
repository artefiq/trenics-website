"use client";

import { useLayoutEffect, useRef, useState } from "react";

// Screens are drawn at the iPhone's own size in points (402 × 874, iPhone 17 Pro) and scaled to fit,
// so every mockup keeps the app's real proportions at any width.
const W = 402;
const H = 874;

function StatusBar() {
  return (
    <div className="absolute inset-x-0 top-0 z-20 flex h-[54px] items-center justify-between px-[38px] pt-[6px] text-[17px] font-semibold text-ink" aria-hidden>
      <span className="w-[54px] text-center">9:41</span>
      <span className="flex items-center gap-[7px]">
        <svg width="19" height="12" viewBox="0 0 19 12" fill="currentColor">
          <rect x="0" y="8" width="3.2" height="4" rx="1" />
          <rect x="5" y="5.5" width="3.2" height="6.5" rx="1" />
          <rect x="10" y="3" width="3.2" height="9" rx="1" />
          <rect x="15" y="0" width="3.2" height="12" rx="1" />
        </svg>
        <svg width="17" height="12" viewBox="0 0 17 12" fill="currentColor">
          <path d="M8.5 2.2c2.4 0 4.6.9 6.3 2.5l1.2-1.2A10.6 10.6 0 0 0 8.5.5 10.6 10.6 0 0 0 1 3.5l1.2 1.2a9 9 0 0 1 6.3-2.5zm0 3.4c1.5 0 2.9.6 4 1.6l1.2-1.2a7.3 7.3 0 0 0-10.4 0l1.2 1.2c1.1-1 2.5-1.6 4-1.6zm0 3.4c.6 0 1.2.2 1.6.6L8.5 11.2 6.9 9.6c.4-.4 1-.6 1.6-.6z" />
        </svg>
        <svg width="27" height="13" viewBox="0 0 27 13" fill="none">
          <rect x="0.5" y="0.5" width="23" height="12" rx="3.8" stroke="currentColor" opacity="0.4" />
          <rect x="2" y="2" width="20" height="9" rx="2.5" fill="currentColor" />
          <path d="M25 4.5v4c.8-.3 1.4-1.1 1.4-2s-.6-1.7-1.4-2z" fill="currentColor" opacity="0.4" />
        </svg>
      </span>
    </div>
  );
}

/**
 * An iPhone with a screen inside. `width` is the size on first paint (before measuring);
 * the phone then fills its container up to that width.
 */
export function Phone({
  children,
  width = 320,
  label,
  className = "",
  bare = false,
}: {
  children: React.ReactNode;
  width?: number;
  /** What the screen shows, for screen readers. */
  label: string;
  className?: string;
  /** For real screenshots, which bring their own status bar and background. */
  bare?: boolean;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [scale, setScale] = useState((width - 24) / W);

  useLayoutEffect(() => {
    const el = ref.current;
    if (!el) return;
    const ro = new ResizeObserver(([entry]) => setScale(entry.contentRect.width / W));
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      role="img"
      aria-label={label}
      className={`relative w-full rounded-[3.4rem] bg-[#1b1b1f] p-3 shadow-[0_40px_80px_-20px_rgba(30,20,90,0.35),0_0_0_1.5px_#3a3a40_inset] ${className}`}
      style={{ maxWidth: width }}
    >
      <div className="relative overflow-hidden rounded-[2.75rem] bg-page" style={{ aspectRatio: `${W} / ${H}` }}>
        <div className="absolute top-0 left-0 origin-top-left" style={{ width: W, height: H, transform: `scale(${scale})` }} aria-hidden>
          {!bare && <div className="texture absolute inset-x-0 top-0 h-[360px]" />}
          {!bare && <StatusBar />}
          {/* Dynamic Island */}
          <div className={`absolute top-[11px] left-1/2 z-30 ${bare ? "hidden" : ""} h-[37px] w-[125px] -translate-x-1/2 rounded-full bg-black`} />
          <div className="relative h-full">{children}</div>
        </div>
      </div>
    </div>
  );
}
