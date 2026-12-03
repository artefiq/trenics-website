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
  /** TODO: replace with the real support address once it exists. */
  email: "support@example.com",
  /** Public URL of this site, used for social previews. Change when a custom domain is live. */
  url: "https://trenics.vercel.app",
  /** "soon" shows a Coming soon badge and no link. Switch to "appstore" (with ctaUrl) at launch. */
  ctaKind: "soon" as CtaKind,
  ctaUrl: "",
  privacyEffectiveDate: "3 December 2026",
  copyrightYear: 2026,
  appleEulaUrl: "https://www.apple.com/legal/internet-services/itunes/dev/stdeula/",
  applePrivacyUrl: "https://www.apple.com/legal/privacy/",
};

export const ctaLabel = {
  soon: "Coming soon to the App Store",
  testflight: "Join the beta on TestFlight",
  appstore: "Download on the App Store",
}[site.ctaKind];
