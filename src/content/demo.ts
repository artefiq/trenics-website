// The app's built-in sample data (Trenics/Utilities/Demo), as the dashboard shows it.
// Keep these in step with DemoStory.swift so the site tells the same story as the app.

export type Delta = { text: string; good: boolean };
export type DemoApp = {
  name: string;
  icon: "leaf" | "camera" | "dollar";
  impressions: number;
  impressionsDelta: Delta;
  retention: number;
  retentionDelta: Delta;
  rating: number;
  ratingDelta: Delta;
};

export const demoApps: DemoApp[] = [
  {
    name: "Habit Garden",
    icon: "leaf",
    impressions: 16_800,
    impressionsDelta: { text: "+5%", good: true },
    retention: 21,
    retentionDelta: { text: "+0pt", good: true },
    rating: 4.8,
    ratingDelta: { text: "+0.8", good: true },
  },
  {
    name: "Lumen Photo",
    icon: "camera",
    impressions: 13_200,
    impressionsDelta: { text: "−32%", good: false },
    retention: 20,
    retentionDelta: { text: "−2pt", good: false },
    rating: 3.0,
    ratingDelta: { text: "−1.5", good: false },
  },
  {
    name: "Pocket Ledger",
    icon: "dollar",
    impressions: 7_700,
    impressionsDelta: { text: "+3%", good: true },
    retention: 26,
    retentionDelta: { text: "+0pt", good: true },
    rating: 1.6,
    ratingDelta: { text: "−2.9", good: false },
  },
];

export const overview = { apps: 3, avgScore: 3.74, reviews: 43 };

/** Lumen Photo, last 30 days. */
export const funnel = [
  { label: "Impressions", value: 78_100 },
  { label: "Product Page Views", value: 17_600, rate: "22.5%" },
  { label: "Downloads", value: 3_800, rate: "21.7%" },
];

/** Lumen Photo, share of installs still active on each day. */
export const retentionCurve = [
  { day: "D1", value: 45.3 },
  { day: "D7", value: 21.6 },
  { day: "D14", value: 15.1 },
  { day: "D28", value: 10.4 },
];

/** Lumen Photo's ratings, last 30 days. */
export const ratings = { average: 3.8, count: 10, delta: "−15.6%", bars: [3, 4, 1, 2, 0] };

/** A Pocket Ledger review from DemoReviews.swift, with its translation. */
export const foreignReview = {
  app: "Pocket Ledger",
  rating: 2,
  territory: "Germany",
  original: {
    title: "Absturz beim Synchronisieren",
    body: "Seit Version 3.2 stürzt die App beim Abgleich mit dem iPad ab.",
  },
  translated: {
    title: "Crash when syncing",
    body: "Since version 3.2 the app crashes when syncing with the iPad.",
  },
};

/**
 * What the on-device insight reads like for Lumen Photo. Written to match the sample story;
 * the real text is generated on the phone and changes with the data.
 */
export const insight = {
  summary:
    "Impressions dropped about a third right after version 4.1 shipped eight days ago, and day 7 retention slipped with them. Reviews since the update mention tools that moved.",
  next: "Compare the 4.1 product page with 4.0, then reply to the reviews about the new editor layout.",
};

export const accounts = [
  { name: "Personal", apps: 3, initials: "PE" },
  { name: "Studio", apps: 7, initials: "ST" },
  { name: "Client work", apps: 2, initials: "CW" },
];
