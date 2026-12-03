// Cited numbers for the "Why" section. Only primary sources, quoted as published.
// Recheck these when Apple publishes new figures.

export type Stat = {
  value: number;
  /** Formats the counting number. */
  kind: "percent" | "millions" | "plain";
  suffix?: string;
  title: string;
  body: string;
  cite: string;
  href: string;
};

export const stats: Stat[] = [
  {
    value: 65,
    kind: "percent",
    title: "of downloads happen right after a search",
    body: "Almost two in three installs start in App Store search. If your impressions slip, your downloads follow.",
    cite: "Apple Ads, App Store worldwide, 2022",
    href: "https://ads.apple.com/app-store/advanced",
  },
  {
    value: 850,
    kind: "millions",
    suffix: "M+",
    title: "people visit the App Store every week",
    body: "That's a lot of people seeing your product page. A small change in how many of them tap through adds up quickly.",
    cite: "Apple Newsroom, June 2026",
    href: "https://www.apple.com/newsroom/2026/06/app-store-ecosystem-reaches-1-point-4-trillion-usd-as-developers-thrive-globally/",
  },
  {
    value: 175,
    kind: "plain",
    title: "countries and regions",
    body: "Your reviews arrive in many languages. Trenics translates them on your iPhone, so you can read every one.",
    cite: "Apple Newsroom, June 2026",
    href: "https://www.apple.com/newsroom/2026/06/app-store-ecosystem-reaches-1-point-4-trillion-usd-as-developers-thrive-globally/",
  },
];
