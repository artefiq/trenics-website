import { ctaLabel, site } from "@/site.config";

/**
 * The main call to action, in the site's own style. It deliberately doesn't imitate Apple's badges and
 * shows no Apple logo: Apple's marketing guidelines allow the App Store badge only for apps that are live,
 * and only as Apple's own unmodified artwork.
 * - "soon": a plain label, not a link, because there is nowhere to send people yet.
 * - "appstore": Apple's official badge from `site.appStoreBadge`, linked to the product page; until that
 *   artwork is added, a text link.
 * `tone="light"` is for use on the purple gradient.
 */
export function CtaButton({ tone = "dark" }: { tone?: "dark" | "light" }) {
  if (site.ctaKind === "appstore" && site.ctaUrl && site.appStoreBadge) {
    return (
      <a href={site.ctaUrl} target="_blank" rel="noopener noreferrer" className="inline-block shrink-0 p-[14px]">
        {/* Apple's badge artwork, used as supplied: not resized below 40 px, recoloured or animated. */}
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={site.appStoreBadge} alt={ctaLabel} height={54} style={{ height: 54, width: "auto" }} />
      </a>
    );
  }

  const colours = tone === "dark" ? "bg-ink text-page" : "bg-white text-[#1c1640]";
  const cls = `inline-flex shrink-0 items-center whitespace-nowrap rounded-full px-6 py-3.5 text-base font-semibold ${colours}`;
  const live = site.ctaKind !== "soon" && site.ctaUrl;

  if (!live) {
    return (
      <span className={cls} role="note">
        {ctaLabel}
      </span>
    );
  }
  return (
    <a href={site.ctaUrl} target="_blank" rel="noopener noreferrer" className={`${cls} transition-transform hover:-translate-y-0.5`}>
      {ctaLabel}
    </a>
  );
}
