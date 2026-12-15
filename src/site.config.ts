// Everything that changes when a detail changes lives here.
// See TODO.md for the values still to confirm.

export type CtaKind = "soon" | "testflight" | "appstore";

export type TeamMember = {
  name: string;
  fullName: string;
  /** Where the name links in the footer. */
  url?: string;
};

export const site = {
  appName: "Trenics",
  /** Shown in copy. */
  team: "Trenics Team",
  /**
   * The legal publisher: the name on the Apple developer account that ships the app.
   * Must match the App Store seller name exactly.
   */
  publisher: "AHMAD TAUFIQ HIDAYAT",
  email: "trenics.app@gmail.com",
  /** Public URL of this site, used for social previews. Change when a custom domain is live. */
  url: "https://trenics-website.vercel.app",
  /**
   * The App Store listing (Apple ID 6846949420 in App Store Connect). Was the public TestFlight beta
   * (https://testflight.apple.com/join/kpEwfweX) until launch.
   */
  ctaKind: "appstore" as CtaKind,
  ctaUrl: "https://apps.apple.com/app/id6846949420",
  /** The app's Apple ID in App Store Connect, for Safari's Smart App Banner on iPhone. Shown only once the app is live. */
  appStoreId: "6846949420",
  /**
   * The App Store QR code from Apple's Marketing Tools (it opens https://apple.co/4fzz8DJ, the Trenics listing).
   * Shown next to the closing badge on computers, where a visitor can scan it with their iPhone.
   */
  appStoreQr: "/brand/app-store-qr.png",
  /**
   * At launch: Apple's official "Download on the App Store" badge, downloaded from
   * https://toolbox.marketingtools.apple.com/app-store/ and saved in public/, e.g. "/brand/app-store-badge.svg".
   * Use it unmodified. Leave empty before launch.
   */
  appStoreBadge: "/brand/app-store-badge.svg",
  /** The people who made Trenics, credited in the footer. */
  members: [
    {
      name: "Aline",
      fullName: "Agatha Paskaline",
      url: "https://www.linkedin.com/in/agatha-paskaline/",
    },
    {
      name: "Adi",
      fullName: "Adi Artha Wibawa",
      url: "https://www.linkedin.com/in/adi-artha-wibawa/",
    },
    {
      name: "Ryan",
      fullName: "Ida Bagus Putu Ryan Paramasatya Putra",
      url: "https://www.linkedin.com/in/ida-bagus-putu-ryan-paramasatya-putra-414913250/",
    },
    {
      name: "Taufiq",
      fullName: "Ahmad Taufiq Hidayat",
      url: "https://www.linkedin.com/in/ataufiqh/",
    },
  ] as TeamMember[],
  /** Launch day: the policy's beta section moved to the past tense. */
  privacyEffectiveDate: "16 December 2026",
  copyrightYear: 2026,
  appleEulaUrl: "https://www.apple.com/legal/internet-services/itunes/dev/stdeula/",
  applePrivacyUrl: "https://www.apple.com/legal/privacy/",
};

/** The sentence above the closing button. */
export const ctaBlurb = {
  soon: "Trenics is coming soon to the App Store for iPhone.",
  testflight: "Trenics is in public beta on TestFlight for iPhone. Try it before it reaches the App Store.",
  appstore: "Trenics is free on the App Store for iPhone.",
}[site.ctaKind];

export const ctaLabel = {
  soon: "Coming soon to the App Store",
  testflight: "Join the beta on TestFlight",
  appstore: "Download on the App Store",
}[site.ctaKind];
