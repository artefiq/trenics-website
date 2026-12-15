import type { Metadata } from "next";
import { site } from "@/site.config";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: "Trenics collects no data. Your key stays in the Keychain, AI runs on your iPhone, and the only server it talks to is Apple's.",
};

// Ported from docs/privacy.md in the app repository. Keep the two in step with what the app actually does.
export default function PrivacyPage() {
  return (
    <div className="relative">
      <div className="texture pointer-events-none absolute inset-x-0 top-0 h-[420px]" aria-hidden />
      <article className="relative mx-auto max-w-3xl px-4 pt-16 pb-24 sm:px-6">
        <p className="text-sm font-semibold tracking-widest text-purple uppercase">Privacy Policy</p>
        <h1 className="mt-3 text-4xl font-bold tracking-tight sm:text-5xl">Trenics Privacy Policy</h1>
        <p className="mt-3 text-ink-soft">Last updated: {site.privacyEffectiveDate}</p>

        <div className="attention mt-8 rounded-[1.25rem] p-6 text-white">
          <p className="text-sm font-semibold tracking-wide text-white/75 uppercase">The short version</p>
          <p className="mt-2 text-lg leading-relaxed">
            Trenics collects nothing. Your key stays in your iPhone&apos;s Keychain, the AI runs on your iPhone, and the only server
            the app talks to is Apple&apos;s. This website doesn&apos;t collect anything either.
          </p>
        </div>

        <div className="prose-legal mt-4">
          <p>
            Trenics shows your own App Store Connect numbers on your iPhone. It is built so that your data stays with you: we, the
            developers, never receive any of it.
          </p>

          <h2>What Trenics collects</h2>
          <p>
            Nothing. Trenics has no account system, no analytics, no advertising and no tracking, and it contains no third-party code
            that does any of these. We run no servers, so there is nowhere for your data to be sent to us.
          </p>

          <h2>What stays on your device</h2>
          <p>To work, Trenics keeps the following on your iPhone only:</p>
          <ul>
            <li>
              <strong>Your App Store Connect API key.</strong> The private key is stored in the iOS Keychain, readable only by Trenics
              on this device. It is not synced through iCloud and does not move to a new phone through a backup. The Issuer ID, Key ID
              and the label you give the account are kept in the app&apos;s settings.
            </li>
            <li>
              <strong>Your App Store data.</strong> Reports, reviews and app icons fetched from Apple are cached on the device so the
              app doesn&apos;t download them again every time you open it. Reports are fetched again after a day and icons after a
              week, and anything not used for 30 days is deleted when the app opens.
            </li>
            <li>
              <strong>Your preferences</strong>, such as dark mode.
            </li>
          </ul>
          <p>Deleting an account in Trenics removes its key and settings. Deleting the app removes everything.</p>

          <h2>Who Trenics talks to</h2>
          <p>
            Trenics connects only to <strong>Apple&apos;s App Store Connect API</strong>, using the key you entered, to read analytics
            reports and customer reviews for your own apps. Those requests are signed on your device and go directly to Apple.
            Apple&apos;s handling of that data is covered by{" "}
            <a href={site.applePrivacyUrl} target="_blank" rel="noopener noreferrer">
              Apple&apos;s Privacy Policy
            </a>
            .
          </p>

          <h2>AI insights and translation</h2>
          <p>
            Summaries, suggested actions and review themes are generated <strong>on your device</strong> with Apple&apos;s Foundation
            Models. Review translation uses Apple&apos;s on-device Translation framework; iOS may download a language once so it can
            translate offline. Neither feature sends your reviews or numbers to us or to any third party.
          </p>

          <h2>Sample data</h2>
          <p>&ldquo;Try with sample data&rdquo; uses made-up apps built into Trenics. It never contacts App Store Connect.</p>

          <h2>Crash reports and beta testing</h2>
          <p>
            You may choose, in your iPhone&apos;s settings, to share crash and usage data with app developers through Apple. That
            data is anonymous and comes to us only through Apple. Before launch, Trenics was tested through Apple&apos;s TestFlight;
            if you took part, Apple may have shared with us crash reports, your device model and iOS version, any feedback you sent,
            and the name and email address you used for TestFlight. We used this only to fix problems and improve the app, and you
            can ask us to delete it by emailing <a href={`mailto:${site.email}`}>{site.email}</a>.
          </p>

          <h2>This website</h2>
          <p>
            This website has no analytics, no advertising, no cookies and no forms. It is a static site hosted on Vercel, which, like
            any web host, processes standard request information such as IP addresses to serve pages and keep the service secure. If
            you choose a light or dark appearance, that choice is saved in your own browser and never sent to us.
          </p>

          <h2>Children</h2>
          <p>
            Trenics is rated 4+ on the App Store. It is a tool for App Store developers and is not directed at children. It does not
            collect personal information from anyone, including children.
          </p>

          <h2>Changes</h2>
          <p>If this policy changes, the new version will be published on this page with a new date.</p>

          <h2>Contact</h2>
          <p>
            Questions about this policy: email <a href={`mailto:${site.email}`}>{site.email}</a>.
          </p>
          <p className="text-sm">Trenics is published by {site.publisher}.</p>
        </div>
      </article>
    </div>
  );
}
