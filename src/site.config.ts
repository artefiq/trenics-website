// Everything that changes when a detail changes lives here.
// See TODO.md for the values still to confirm.

export type CtaKind = "soon" | "testflight" | "appstore";

export const site = {
  appName: "Trenics",
  /** Shown in copy. */
  team: "Trenics Team",
  /**
   * The legal publisher: the name on the Apple developer account that ships the app.
   * Must match the App Store seller name exactly. TODO: confirm.
   */
  publisher: "Trenics Team",
  email: "trenics.app@gmail.com",
  /** Public URL of this site, used for social previews. Change when a custom domain is live. */
  url: "https://trenics-website.vercel.app",
  /** "soon" shows a Coming soon label and no link. Switch to "appstore" (with ctaUrl) at launch. */
  ctaKind: "soon" as CtaKind,
  ctaUrl: "",
  /**
   * At launch: Apple's official "Download on the App Store" badge, downloaded from
   * https://toolbox.marketingtools.apple.com/app-store/ and saved in public/, e.g. "/brand/app-store-badge.svg".
   * Use it unmodified. Leave empty before launch.
   */
  appStoreBadge: "",
  privacyEffectiveDate: "14 December 2026",
  copyrightYear: 2026,
  appleEulaUrl: "https://www.apple.com/legal/internet-services/itunes/dev/stdeula/",
  applePrivacyUrl: "https://www.apple.com/legal/privacy/",
};

export const ctaLabel = {
  soon: "Coming soon to the App Store",
  testflight: "Join the beta on TestFlight",
  appstore: "Available on the App Store",
}[site.ctaKind];
