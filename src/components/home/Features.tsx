"use client";

/* eslint-disable @next/next/no-img-element -- static export: plain <img> with explicit sizes */

import { motion, useScroll, useTransform } from "motion/react";
import { useRef } from "react";
import { Phone } from "../mockups/Phone";
import { FunnelScreen, InsightScreen, RetentionScreen, ReviewsScreen } from "../mockups/AnalyticsScreens";
import { AccountsScreen } from "../mockups/AccountsScreen";
import { Sym } from "../mockups/bits";
import { Reveal } from "../motion";

type Feature = {
  id: string;
  eyebrow: string;
  title: string;
  body: string;
  points: string[];
  screen: React.ReactNode;
  label: string;
  bare?: boolean;
};

const features: Feature[] = [
  {
    id: "dashboard",
    eyebrow: "Dashboard",
    title: "Every app, one screen. The one that needs you, on top.",
    body: "See impressions, retention and rating for every app on an account, each with its change from last week. Needs attention picks the app most worth opening right now, and says why.",
    points: ["An overview of all your apps and reviews", "Week-on-week changes in green and red", "Reopen it all day: reports are cached until Apple refreshes them"],
    screen: <img src="/screens/dashboard.jpg" alt="" width={402} height={874} className="h-full w-full object-cover object-top" />,
    label: "A real screenshot of the Trenics dashboard in sample-data mode.",
    bare: true,
  },
  {
    id: "impressions",
    eyebrow: "Impressions",
    title: "See where people drop off, from first look to download.",
    body: "Impressions, product page views and downloads as a funnel, with the conversion rate at each step. Switch between 7, 30 and 90 days, and break it down by source, country and device.",
    points: ["Discovery funnel with conversion rates", "Trend chart of impressions against downloads", "Breakdowns by source, territory and device"],
    screen: <FunnelScreen />,
    label: "The Impressions page: 78.1K impressions, 17.6K product page views and 3.8K downloads, with conversion rates between each step.",
  },
  {
    id: "retention",
    eyebrow: "Retention",
    title: "Know who stays after they install.",
    body: "The retention curve shows how many people still use your app on day 1, 7, 14 and 28. Crashes and deletions sit alongside, so you can tell when a release made things worse.",
    points: ["Day 1, 7, 14 and 28 retention", "Crashes over time, and deletions against sessions", "A plain explanation under every chart"],
    screen: <RetentionScreen />,
    label: "The Retention page: a curve falling from 45.3% on day 1 to 10.4% on day 28.",
  },
  {
    id: "reviews",
    eyebrow: "Reviews",
    title: "Read every review, in your language.",
    body: "Your rating, its trend, and what people actually say. Reviews in other languages translate on your iPhone with one tap, and the AI groups them into the themes that keep coming up.",
    points: ["Rating breakdown and sentiment", "On-device translation, no copy and paste", "Review themes, so a recurring complaint stands out"],
    screen: <ReviewsScreen />,
    label: "The Reviews page: a 3.80 rating, and a German review about a sync crash being translated into English.",
  },
  {
    id: "insights",
    eyebrow: "AI insights",
    title: "Numbers, then what they mean, then what to do.",
    body: "Every page opens with a summary of what changed and a next step you can act on. Apple's Foundation Models write them on your iPhone, so your numbers never go to an AI service.",
    points: ["Summaries and findings in plain language", "A suggested next step for each metric", "Runs on your iPhone, not on a server"],
    screen: <InsightScreen />,
    label: "An AI summary explaining that impressions dropped after version 4.1, with a suggested next step.",
  },
  {
    id: "accounts",
    eyebrow: "Multiple accounts",
    title: "Your own apps, your studio's, your client's.",
    body: "Add as many App Store Connect keys as you need and switch between them from your profile. Each key stays in the Keychain on your iPhone.",
    points: ["Any number of accounts", "Switch in one tap", "Remove an account and its key is gone"],
    screen: <AccountsScreen />,
    label: "The Profile page listing three App Store Connect accounts, switching between them.",
  },
];

function Row({ f, i }: { f: Feature; i: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  // A gentle parallax: the phone travels a little against the scroll.
  const y = useTransform(scrollYProgress, [0, 1], [50, -50]);
  const flip = i % 2 === 1;

  return (
    <div ref={ref} id={f.id} className="grid scroll-mt-24 items-center gap-12 py-14 md:py-20 lg:grid-cols-2 lg:gap-20">
      <Reveal className={flip ? "lg:order-2" : ""}>
        <p className="flex items-center gap-3 text-sm font-semibold tracking-widest text-purple uppercase">
          <span className="font-rounded grid h-7 w-7 place-items-center rounded-full bg-purple-soft text-xs tracking-normal">{i + 1}</span>
          {f.eyebrow}
        </p>
        <h3 className="mt-4 text-3xl leading-tight font-bold tracking-tight sm:text-4xl">{f.title}</h3>
        <p className="mt-4 text-lg leading-relaxed text-ink-soft">{f.body}</p>
        <ul className="mt-6 space-y-3">
          {f.points.map((p) => (
            <li key={p} className="flex items-start gap-3">
              <span className="mt-0.5 grid h-6 w-6 shrink-0 place-items-center rounded-full bg-purple text-white">
                <Sym name="check" size={13} />
              </span>
              <span className="leading-relaxed">{p}</span>
            </li>
          ))}
        </ul>
      </Reveal>
      <div className={`relative ${flip ? "lg:order-1" : ""}`}>
        <div className="texture absolute inset-0 -z-10 scale-125 rounded-full opacity-80 blur-2xl" aria-hidden />
        <motion.div style={{ y }} className="mx-auto w-full max-w-[320px]">
          <Phone width={320} label={f.label} bare={f.bare}>
            {f.screen}
          </Phone>
        </motion.div>
      </div>
    </div>
  );
}

export function Features() {
  return (
    <section className="relative">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <Reveal className="mx-auto max-w-2xl pt-10 text-center">
          <p className="text-sm font-semibold tracking-widest text-purple uppercase">What&apos;s inside</p>
          <h2 className="mt-3 text-4xl font-bold tracking-tight sm:text-5xl">Everything App Store Connect knows, in a form you&apos;ll actually check.</h2>
        </Reveal>
        {features.map((f, i) => (
          <Row key={f.id} f={f} i={i} />
        ))}
        <p className="pb-6 text-center text-sm text-ink-soft">
          Screens show the app&apos;s built-in sample data. AI text is an example; on your iPhone it&apos;s written from your own numbers.
        </p>
      </div>
    </section>
  );
}
