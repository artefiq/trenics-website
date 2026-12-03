# Before launch

Most values live in `src/site.config.ts`.

- [ ] **Support email**: replace `support@example.com` (`email`) with the real Trenics address. It appears on Support, Privacy and in the footer.
- [ ] **Publisher name**: set `publisher` to the name on the Apple developer account that ships Trenics. It must match the App Store seller name exactly.
- [ ] **App Store launch**: set `ctaKind` to `"appstore"` and `ctaUrl` to the App Store link. The badge becomes a link.
- [ ] **App Store Connect URLs**: once deployed, use `https://trenics.vercel.app/` (Marketing), `/support` (Support) and `/privacy` (Privacy Policy). Update `docs/release.md` in the app repo, which still points at GitHub Pages.
- [ ] **Custom domain**: if one is added, point it at the Vercel project, set `url`, and update the App Store Connect URLs.
- [ ] **Privacy policy**: if the app's behaviour changes, update `src/app/privacy/page.tsx`, `docs/privacy.md` in the app repo, and `privacyEffectiveDate`.
- [ ] **Stats**: recheck `src/content/stats.ts` when Apple publishes new App Store figures (usually each June).
