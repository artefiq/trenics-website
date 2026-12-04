# Before launch

Most values live in `src/site.config.ts`.

- [ ] **Publisher name**: set `publisher` to the name on the Apple developer account that ships Trenics. It must match the App Store seller name exactly.
- [ ] **App Store launch**: set `ctaKind` to `"appstore"` and `ctaUrl` to the App Store link. Download Apple's official "Download on the App Store" badge from [App Store Marketing Tools](https://toolbox.marketingtools.apple.com/app-store/), save it in `public/brand/`, and set `appStoreBadge`. Use the artwork unmodified (no recolouring, angling or animation; at least 40 px tall). Until launch, Apple's guidelines don't allow the badge, the App Store icon or the Apple logo, so the site shows a plain "Coming soon to the App Store" label.
- [ ] **Device images**: the phone frames are drawn as a generic device, as Apple asks. The real screenshot in `public/screens/` still shows the Dynamic Island, because it's a capture of the app. If you want Apple device frames, use Apple's Product Bezels from the marketing guidelines page.
- [ ] **App Store Connect URLs**: once deployed, use `https://trenics.vercel.app/` (Marketing), `/support` (Support) and `/privacy` (Privacy Policy). Update `docs/release.md` in the app repo, which still points at GitHub Pages.
- [ ] **Custom domain**: if one is added, point it at the Vercel project, set `url`, and update the App Store Connect URLs.
- [ ] **Privacy policy**: if the app's behaviour changes, update `src/app/privacy/page.tsx`, `docs/privacy.md` in the app repo, and `privacyEffectiveDate`.
- [ ] **Stats**: recheck `src/content/stats.ts` when Apple publishes new App Store figures (usually each June).
