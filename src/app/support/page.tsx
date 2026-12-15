import type { Metadata } from "next";
import { CopyEmail } from "@/components/CopyEmail";
import { Faq, type FaqItem } from "@/components/Faq";
import { Reveal } from "@/components/motion";
import { site } from "@/site.config";

export const metadata: Metadata = {
  title: "Support",
  description: "Help setting up Trenics: creating an App Store Connect API key, when your numbers appear, AI insights, accounts and your data.",
};

const betaFaq: FaqItem[] =
  site.ctaKind === "testflight" && site.ctaUrl
    ? [
        {
          q: "How do I join the beta?",
          a: (
            <>
              <p>
                Trenics is in public beta on TestFlight, Apple&apos;s app for testing apps before they reach the App Store.
              </p>
              <ul>
                <li>Install <strong>TestFlight</strong> from the App Store on your iPhone (iOS 26 or later).</li>
                <li>
                  Open the{" "}
                  <a href={site.ctaUrl} target="_blank" rel="noopener noreferrer">
                    beta link
                  </a>{" "}
                  on your iPhone and tap <strong>Accept</strong>, then <strong>Install</strong>.
                </li>
                <li>To send feedback, take a screenshot in Trenics and tap <strong>Share Beta Feedback</strong>, or email us.</li>
              </ul>
            </>
          ),
        },
      ]
    : [];

const faq: FaqItem[] = [
  ...betaFaq,
  {
    q: "How do I create an App Store Connect API key?",
    a: (
      <>
        <p>You need to be the Account Holder or an Admin on the developer account to create one.</p>
        <ul>
          <li>Sign in to App Store Connect and open <strong>Users and Access</strong>.</li>
          <li>Open the <strong>Integrations</strong> tab and choose <strong>App Store Connect API</strong>.</li>
          <li>Generate a key with the <strong>Admin</strong> role. Trenics needs Admin to request analytics reports from Apple.</li>
          <li>Download the <strong>.p8</strong> file. Apple only lets you download it once, so keep it somewhere safe.</li>
          <li>Copy the <strong>Issuer ID</strong> (at the top of the page) and the <strong>Key ID</strong> shown next to your new key.</li>
        </ul>
        <p>In Trenics, enter the Issuer ID, the Key ID and the contents of the .p8 file. The in-app guide walks through each step.</p>
      </>
    ),
  },
  {
    q: "Why don't I see impressions or retention yet?",
    a: (
      <>
        <p>
          On a new key, Apple can take <strong>24 to 48 hours</strong> to start producing analytics reports. Reviews show up right
          away; impressions and retention fill in once Apple&apos;s reports are ready.
        </p>
        <p>
          After that, Apple updates the reports about once a day. Trenics keeps them for the day, so reopening the app doesn&apos;t
          download them again.
        </p>
      </>
    ),
  },
  {
    q: "Which devices does it work on?",
    a: (
      <p>
        Trenics is made for iPhone and needs iOS 26 or later. You also need an App Store Connect API key from a developer account,
        or you can look around with the sample data first.
      </p>
    ),
  },
  {
    q: "Which iPhone models get AI insights?",
    a: (
      <p>
        Trenics runs on iPhone models with iOS 26 or later. Summaries, next steps and review themes are written on the device by Apple&apos;s
        Foundation Models, so they need an iPhone that supports Apple Intelligence, with Apple Intelligence turned on. On other
        iPhone models every number and chart still works, with a short note where the summary would be.
      </p>
    ),
  },
  {
    q: "Can I use more than one developer account?",
    a: (
      <p>
        Yes. Open your profile from the top right of the dashboard, tap <strong>Add another account</strong>, and enter another key. Switch
        between accounts from the same list. Each key is stored separately in the Keychain.
      </p>
    ),
  },
  {
    q: "Can I try it without a key?",
    a: (
      <p>
        Yes. On the last onboarding page, tap <strong>Try with sample data</strong>. You get a demo account with three made-up
        apps: one growing, one losing reach after an update, and one with a crash bug its reviews complain about. Every screen works,
        and it never contacts App Store Connect. To leave it, open your profile and tap <strong>Leave Demo</strong>.
      </p>
    ),
  },
  {
    q: "How do I translate a review?",
    a: (
      <p>
        On the Reviews page, tap the translate button next to <strong>Themes &amp; Reviews</strong>. Reviews and themes written in
        other languages switch to English, marked <strong>Translated to English</strong>; tap it again for the originals. Translation
        uses Apple&apos;s on-device Translation framework. The first time, iOS may ask to download the language so it can translate
        offline.
      </p>
    ),
  },
  {
    q: "How do I remove my key and data?",
    a: (
      <>
        <p>
          To remove one account, open your profile, swipe left on the account, and tap <strong>Delete</strong>. Its key and
          settings are removed from your iPhone.
        </p>
        <p>
          To remove everything, delete the app. Trenics has no server and no account system, so there is nothing stored anywhere
          else. You can also revoke the key in App Store Connect at any time.
        </p>
      </>
    ),
  },
  {
    q: "Is my private key safe?",
    a: (
      <p>
        The private key is stored in the iOS Keychain, readable only by Trenics on that iPhone. It isn&apos;t synced through iCloud
        and doesn&apos;t move to a new phone in a backup. It&apos;s used on the device to sign requests to Apple, and is never sent
        anywhere. See the <a href="/privacy">privacy policy</a> for details.
      </p>
    ),
  },
];

export default function SupportPage() {
  return (
    <div className="relative">
      <div className="texture pointer-events-none absolute inset-x-0 top-0 h-[420px]" aria-hidden />
      <div className="relative mx-auto max-w-3xl px-4 pt-16 pb-24 sm:px-6">
        <Reveal>
          <p className="text-sm font-semibold tracking-widest text-purple uppercase">Support</p>
          <h1 className="mt-3 text-4xl font-bold tracking-tight sm:text-5xl">How can we help?</h1>
          <p className="mt-4 text-lg leading-relaxed text-ink-soft">
            Answers to the questions we hear most. If yours isn&apos;t here, email us and we&apos;ll get back to you.
          </p>
        </Reveal>

        <Reveal delay={0.1} className="mt-10">
          <Faq items={faq} />
        </Reveal>

        <Reveal delay={0.15} className="card mt-8 flex flex-col gap-5 p-7 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h2 className="text-xl font-semibold">Still stuck?</h2>
            <p className="mt-1 text-ink-soft">
              Email{" "}
              <a href={`mailto:${site.email}`} className="font-medium text-purple underline underline-offset-2">
                {site.email}
              </a>
              . Tell us your iPhone model and iOS version, and what you were trying to do. Please never send your .p8 key.
              Enjoying Trenics? A{" "}
              <a href={site.ctaUrl} target="_blank" rel="noopener noreferrer" className="font-medium text-purple underline underline-offset-2">
                rating or review on the App Store
              </a>{" "}
              really helps.
            </p>
          </div>
          <CopyEmail email={site.email} />
        </Reveal>
      </div>
    </div>
  );
}
