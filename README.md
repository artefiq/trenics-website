# Trenics website

The website for the Trenics iPhone app: a home page for indie developers, support (`/support`) and the privacy policy (`/privacy`). These are the Marketing, Support and Privacy Policy URLs in App Store Connect.

Built with Next.js (static export), Tailwind CSS and Motion. Colours and type follow the app's asset catalog and SwiftUI views: `primaryPurple`, `baseBGColor`, `cardBGColor`, the Needs attention gradient, SF Pro (Inter as the fallback elsewhere) and SF Pro Rounded for numbers.

## Run it

```bash
npm install
npm run dev
```

`npm run build` writes the static site to `out/`.

## Where things are

- `src/site.config.ts`: support email, publisher name, call to action (`ctaKind`), site URL, privacy date.
- `src/content/demo.ts`: the sample-data numbers the phone mockups show. They match the app's `DemoStory.swift`.
- `src/content/stats.ts`: the cited numbers in the "Why" section, with sources.
- `src/components/mockups/`: the app screens rebuilt in HTML, drawn at iPhone point size (402 × 874) and scaled to fit.
- `src/components/motion.tsx`: shared easing, `Reveal`, `CountUp`. Every animation respects Reduce Motion.
- `src/app/privacy/page.tsx`: the privacy policy, ported from `docs/privacy.md` in the app repo. Keep both in step with what the app does.
- `public/screens/`: real screenshots from the app's sample-data mode.

## Deploy

Import `artefiq/trenics-website` into Vercel; it detects Next.js and needs no settings.

See [TODO.md](TODO.md) for what's left before launch.
