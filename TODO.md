# Before launch

Most values live in `src/site.config.ts`.

- [x] **Public TestFlight beta** (14 Dec 2026): `ctaKind` is `"testflight"` with the public link; the support page has a "How do I join the beta?" question while it's on.
- [x] **App Store launch** (prepared 15 Dec 2026 in the `feat/app-store-launch` PR, to merge on launch day; set `privacyEffectiveDate` to that day first): set `ctaKind` to `"appstore"` and `ctaUrl` to the App Store link. Download Apple's official "Download on the App Store" badge from [App Store Marketing Tools](https://toolbox.marketingtools.apple.com/app-store/), save it in `public/brand/`, and set `appStoreBadge`. Use the artwork unmodified (no recolouring, angling or animation; at least 40 px tall). Until launch, Apple's guidelines don't allow the badge, the App Store icon or the Apple logo, so the site shows a plain "Coming soon to the App Store" label.
- [ ] **Device images**: the phone frames are drawn as a generic device, as Apple asks. The real screenshot in `public/screens/` still shows the Dynamic Island, because it's a capture of the app. If you want Apple device frames, use Apple's Product Bezels from the marketing guidelines page.
- [ ] **App Store Connect URLs**: the site is live at `https://trenics-website.vercel.app/` (Marketing), `/support` (Support) and `/privacy` (Privacy Policy). These are in the app repo's `docs/release.md` and `app-store/LISTING.md`.
- [ ] **Custom domain**: if one is added, point it at the Vercel project, set `url`, and update the App Store Connect URLs.
- [x] **At launch, also** (from the Yo! Mamma launch), in the same PR: the TestFlight sentence in the privacy policy is in the past tense, the support page asks for a rating or review, and the footer's trademark line still names TestFlight because the privacy policy does.
- [ ] **App Store QR**: once the app is live, download its QR from Apple's [App Store Marketing Tools](https://toolbox.marketingtools.apple.com/app-store/) and show it next to the badge on desktop, as Yo! Mamma plans to.
- [ ] **Privacy policy**: if the app's behaviour changes, update `src/app/privacy/page.tsx`, `docs/privacy.md` in the app repo, and `privacyEffectiveDate`.
- [ ] **Stats**: recheck `src/content/stats.ts` when Apple publishes new App Store figures (usually each June).
