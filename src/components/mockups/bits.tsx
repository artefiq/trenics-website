// Small pieces shared by the app mockups, drawn to match the SwiftUI components they stand for.

import type { Delta, DemoApp } from "@/content/demo";

/** SF Symbol stand-ins. Simple strokes, sized like the symbols in the app. */
export function Sym({ name, size = 20, className = "" }: { name: SymName; size?: number; className?: string }) {
  const p = { width: size, height: size, viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round" as const, strokeLinejoin: "round" as const, className, "aria-hidden": true };
  switch (name) {
    case "chevron":
      return <svg {...p}><path d="M9 5l7 7-7 7" /></svg>;
    case "chevronDown":
      return <svg {...p}><path d="M5 9l7 7 7-7" /></svg>;
    case "back":
      return <svg {...p}><path d="M15 5l-7 7 7 7" /></svg>;
    case "search":
      return <svg {...p}><circle cx="11" cy="11" r="7" /><path d="M20 20l-4-4" /></svg>;
    case "sparkles":
      return (
        <svg {...p} fill="currentColor" stroke="none">
          <path d="M10 3l1.6 4.4L16 9l-4.4 1.6L10 15l-1.6-4.4L4 9l4.4-1.6zM18 13l.9 2.1L21 16l-2.1.9L18 19l-.9-2.1L15 16l2.1-.9zM18 2l.7 1.3L20 4l-1.3.7L18 6l-.7-1.3L16 4l1.3-.7z" />
        </svg>
      );
    case "bulb":
      return (
        <svg {...p} fill="currentColor" stroke="none">
          <path d="M12 2a7 7 0 0 0-4 12.7V17a1 1 0 0 0 1 1h6a1 1 0 0 0 1-1v-2.3A7 7 0 0 0 12 2zM9.5 20h5a.5.5 0 0 1 0 1h-5a.5.5 0 0 1 0-1zm1 2h3a.5.5 0 0 1 0 1h-3a.5.5 0 0 1 0-1z" />
        </svg>
      );
    case "iphone":
      return <svg {...p}><rect x="7" y="2.5" width="10" height="19" rx="2.5" /><path d="M11 18.5h2" /></svg>;
    case "translate":
      return <svg {...p}><path d="M4 5h8M8 3v2M6 5c0 4 3 7 6 8M11 5c-.5 3-3 6-6 8" /><path d="M13 21l4-10 4 10M14.5 17.5h5" /></svg>;
    case "check":
      return <svg {...p} strokeWidth={2.6}><path d="M5 12.5l4.5 4.5L19 7.5" /></svg>;
    case "plus":
      return <svg {...p}><path d="M12 5v14M5 12h14" /></svg>;
    case "arrowDown":
      return <svg {...p}><path d="M12 5v14M6 13l6 6 6-6" /></svg>;
    case "arrowDownRight":
      return <svg {...p} strokeWidth={2.6}><path d="M7 7l10 10M17 9v8H9" /></svg>;
    case "lock":
      return <svg {...p}><rect x="5" y="11" width="14" height="10" rx="2.5" /><path d="M8 11V8a4 4 0 0 1 8 0v3" /></svg>;
    case "chip":
      return <svg {...p}><rect x="6" y="6" width="12" height="12" rx="2.5" /><path d="M9 2v4M15 2v4M9 18v4M15 18v4M2 9h4M2 15h4M18 9h4M18 15h4" /></svg>;
    case "cloudOff":
      return <svg {...p}><path d="M7 18h10a4 4 0 0 0 .8-7.9A6 6 0 0 0 6.3 9.1 4.5 4.5 0 0 0 7 18z" /><path d="M3 3l18 18" /></svg>;
    case "key":
      return <svg {...p}><circle cx="8" cy="15" r="4" /><path d="M11 12l9-9M17 6l3 3M15 8l2 2" /></svg>;
    case "doc":
      return <svg {...p}><path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8z" /><path d="M14 3v5h5M9 13h6M9 17h4" /></svg>;
    case "chart":
      return <svg {...p}><path d="M4 20V10M10 20V4M16 20v-7M22 20H2" /></svg>;
    case "person":
      return <svg {...p}><circle cx="12" cy="8" r="4" /><path d="M4 21a8 8 0 0 1 16 0" /></svg>;
  }
}
export type SymName =
  | "chevron" | "chevronDown" | "back" | "search" | "sparkles" | "bulb" | "iphone" | "translate" | "check" | "plus"
  | "arrowDown" | "arrowDownRight" | "lock" | "chip" | "cloudOff" | "key" | "doc" | "chart" | "person";

/** The orange app icon tile the dashboard falls back to when there's no icon. */
export function AppTile({ icon, size = 48, onPurple = false }: { icon: DemoApp["icon"]; size?: number; onPurple?: boolean }) {
  const glyph = {
    leaf: <path d="M5 19c0-8 5-13 14-14-1 9-6 14-14 14zm0 0l7-7" />,
    camera: (
      <>
        <path d="M4 8h3l2-3h6l2 3h3v11H4z" />
        <circle cx="12" cy="13" r="3.5" />
      </>
    ),
    dollar: (
      <>
        <circle cx="12" cy="12" r="9" />
        <path d="M15 9c-.5-1-1.6-1.5-3-1.5-1.8 0-3 .9-3 2.2 0 3 6 1.6 6 4.6 0 1.3-1.3 2.2-3 2.2-1.5 0-2.6-.6-3.1-1.6M12 6v1.5M12 16.5V18" />
      </>
    ),
  }[icon];
  return (
    <span
      className={`grid shrink-0 place-items-center ${onPurple ? "bg-white/20 text-white" : "bg-orange-soft text-orange"}`}
      style={{ width: size, height: size, borderRadius: size * 0.27 }}
    >
      <svg width={size * 0.55} height={size * 0.55} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
        {glyph}
      </svg>
    </span>
  );
}

export function DeltaText({ delta, className = "" }: { delta: Delta; className?: string }) {
  return <span className={`font-bold ${delta.good ? "text-good" : "text-bad"} ${className}`}>{delta.text}</span>;
}

export function DemoBadge() {
  return (
    <span className="inline-flex items-center gap-1 rounded-full bg-orange-soft px-2.5 py-1 text-[13px] font-medium text-orange">
      <Sym name="sparkles" size={13} />
      Demo
    </span>
  );
}

export function BackButton() {
  return (
    <span className="grid h-[44px] w-[44px] place-items-center rounded-full bg-surface/80 text-ink shadow-[0_4px_14px_var(--shadow)]">
      <Sym name="back" size={22} />
    </span>
  );
}

export function Stars({ value, size = 16 }: { value: number; size?: number }) {
  return (
    <span className="inline-flex gap-0.5 text-star" aria-hidden>
      {[1, 2, 3, 4, 5].map((i) => (
        <svg key={i} width={size} height={size} viewBox="0 0 24 24" fill={i <= Math.round(value) ? "currentColor" : "none"} stroke="currentColor" strokeWidth="1.8">
          <path d="M12 2.8l2.8 5.9 6.4.8-4.7 4.4 1.2 6.4L12 17.2l-5.7 3.1 1.2-6.4-4.7-4.4 6.4-.8z" />
        </svg>
      ))}
    </span>
  );
}
