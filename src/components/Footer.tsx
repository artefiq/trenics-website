import Image from "next/image";
import Link from "next/link";
import { site } from "@/site.config";

export function Footer() {
  return (
    <footer className="border-t border-hairline">
      <div className="mx-auto flex max-w-6xl flex-col gap-8 px-4 py-10 sm:px-6 md:flex-row md:items-start md:justify-between">
        <div className="flex items-center gap-3">
          <Image src="/brand/app-icon.png" alt="" width={44} height={44} className="rounded-[11px]" />
          <div>
            <p className="text-lg font-bold">Trenics</p>
            <p className="text-sm text-ink-soft">Your App Store numbers, explained.</p>
          </div>
        </div>

        <nav aria-label="Footer" className="grid grid-cols-2 gap-x-10 gap-y-2 text-sm sm:flex sm:gap-6">
          <Link href="/support" className="font-medium hover:text-purple">Support</Link>
          <Link href="/privacy" className="font-medium hover:text-purple">Privacy Policy</Link>
          <a href={site.appleEulaUrl} target="_blank" rel="noopener noreferrer" className="font-medium hover:text-purple">
            Terms of Use (Apple EULA)
          </a>
          <a href={`mailto:${site.email}`} className="font-medium break-all hover:text-purple">{site.email}</a>
        </nav>
      </div>
      {site.members.length > 0 && (
        <p className="mx-auto max-w-6xl px-4 pb-3 text-sm text-ink-soft sm:px-6">
          Made by{" "}
          {site.members.map((m, i) => (
            <span key={m.name}>
              {m.url ? (
                <a href={m.url} target="_blank" rel="noopener noreferrer" title={m.fullName} className="font-medium text-ink hover:text-purple">
                  {m.name}
                </a>
              ) : (
                <span className="font-medium text-ink">{m.name}</span>
              )}
              {i < site.members.length - 2 ? ", " : i === site.members.length - 2 ? " and " : ""}
            </span>
          ))}{" "}
          at the Apple Developer Academy.
        </p>
      )}
      <div className="mx-auto max-w-6xl px-4 pb-8 text-xs leading-relaxed text-ink-soft sm:px-6">
        © {site.copyrightYear} {site.publisher}. Trenics is not made or endorsed by Apple. Apple, iPhone, App Store, App Store Connect,
        Apple Intelligence and TestFlight are trademarks of Apple Inc., registered in the U.S. and other countries and regions.
      </div>
    </footer>
  );
}
