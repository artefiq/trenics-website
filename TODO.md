# Before launch

Most values live in `src/site.config.ts`.

- [x] **Public TestFlight beta** (14 Dec 2026): `ctaKind` is `"testflight"` with the public link; the support page has a "How do I join the beta?" question while it's on.
- [ ] **App Store launch** (prepare as a PR while the app is in review, merge on launch day, as Yo! Mamma did): set `ctaKind` to `"appstore"` and `ctaUrl` to the App Store link. Download Apple's official "Download on the App Store" badge from [App Store Marketing Tools](https://toolbox.marketingtools.apple.com/app-store/), save it in `public/brand/`, and set `appStoreBadge`. Use the artwork unmodified (no recolouring, angling or animation; at least 40 px tall). Until launch, Apple's guidelines don't allow the badge, the App Store icon or the Apple logo, so the site shows a plain "Coming soon to the App Store" label.
- [ ] **Device images**: the phone frames are drawn as a generic device, as Apple asks. The real screenshot in `public/screens/` still shows the Dynamic Island, because it's a capture of the app. If you want Apple device frames, use Apple's Product Bezels from the marketing guidelines page.
- [ ] **App Store Connect URLs**: the site is live at `https://trenics-website.vercel.app/` (Marketing), `/support` (Support) and `/privacy` (Privacy Policy). These are in the app repo's `docs/release.md` and `app-store/LISTING.md`.
- [ ] **Custom domain**: if one is added, point it at the Vercel project, set `url`, and update the App Store Connect URLs.
- [ ] **At launch, also** (from the Yo! Mamma launch): show the App Store QR from Apple's Marketing Tools next to the badge on desktop; put the TestFlight sentence in the privacy policy's "Crash reports and beta testing" section in the past tense if there was a beta, or remove it if there wasn't; add "A rating or review on the App Store really helps" with the product page link to the support page; update the footer's trademark line to the names the site still uses.
- [ ] **Privacy policy**: if the app's behaviour changes, update `src/app/privacy/page.tsx`, `docs/privacy.md` in the app repo, and `privacyEffectiveDate`.
- [ ] **Stats**: recheck `src/content/stats.ts` when Apple publishes new App Store figures (usually each June).
