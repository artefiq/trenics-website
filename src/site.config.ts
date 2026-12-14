// Everything that changes when a detail changes lives here.
// See TODO.md for the values still to confirm.

export type CtaKind = "soon" | "testflight" | "appstore";

export type TeamMember = {
  name: string;
  fullName: string;
  role: string;
  /** Square-ish portrait in public/team/, the same drawings as the Yo! Mamma site. */
  avatar: string;
  linkedin?: string;
  github?: string;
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
  /** "soon" shows a Coming soon label and no link. Switch to "appstore" (with ctaUrl) at launch. */
  ctaKind: "soon" as CtaKind,
  ctaUrl: "",
  /**
   * At launch: Apple's official "Download on the App Store" badge, downloaded from
   * https://toolbox.marketingtools.apple.com/app-store/ and saved in public/, e.g. "/brand/app-store-badge.svg".
   * Use it unmodified. Leave empty before launch.
   */
  appStoreBadge: "",
  /** The people who made Trenics. Leave empty to hide the team section on the home page. */
  members: [
    {
      name: "Aline",
      fullName: "Agatha Paskaline",
      role: "Design lead",
      avatar: "/team/aline.png",
      linkedin: "https://www.linkedin.com/in/agatha-paskaline/",
    },
    {
      name: "Adi",
      fullName: "Adi Artha Wibawa",
      role: "UI/UX designer",
      avatar: "/team/adi.png",
      linkedin: "https://www.linkedin.com/in/adi-artha-wibawa/",
    },
    {
      name: "Ryan",
      fullName: "Ida Bagus Putu Ryan Paramasatya Putra",
      role: "Developer",
      avatar: "/team/ryan.png",
      linkedin: "https://www.linkedin.com/in/ida-bagus-putu-ryan-paramasatya-putra-414913250/",
      github: "https://github.com/GustuRyan",
    },
    {
      name: "Taufiq",
      fullName: "Ahmad Taufiq Hidayat",
      role: "Developer",
      avatar: "/team/taufiq.png",
      linkedin: "https://www.linkedin.com/in/ataufiqh/",
      github: "https://github.com/artefiq",
    },
  ] as TeamMember[],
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
