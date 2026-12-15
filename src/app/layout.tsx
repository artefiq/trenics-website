import type { Metadata, Viewport } from "next";
import { Inter } from "next/font/google";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { Providers } from "@/components/Providers";
import { site } from "@/site.config";
import "./globals.css";

// A fallback for devices without SF Pro. Self-hosted at build time, so visitors' browsers never contact Google.
const inter = Inter({ variable: "--font-inter", subsets: ["latin"] });

const description =
  "Impressions, retention and reviews for every app you ship, on your iPhone. On-device AI explains what changed and what to do next. Nothing leaves your phone except calls to Apple.";

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: "Trenics: your App Store numbers, explained",
    template: "%s · Trenics",
  },
  description,
  openGraph: {
    title: "Trenics",
    description: "All your App Store numbers in one place, on your phone, explained in plain language.",
    type: "website",
    siteName: "Trenics",
  },
  twitter: { card: "summary_large_image" },
  creator: site.team,
  // Safari on iPhone shows a "Get" or "Open" banner for the app at the top of every page.
  ...(site.ctaKind === "appstore" && site.appStoreId ? { itunes: { appId: site.appStoreId } } : {}),
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#F7F7F9" },
    { media: "(prefers-color-scheme: dark)", color: "#13121C" },
  ],
};

// Applies the saved theme before the first paint, so there is no flash.
const themeScript = `(function(){try{var t=localStorage.getItem("theme");if(t==="light"||t==="dark")document.documentElement.setAttribute("data-theme",t)}catch(e){}})()`;

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${inter.variable} h-full`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body className="flex min-h-full flex-col">
        <Providers>
          <a
            href="#main"
            className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:rounded-full focus:bg-purple focus:px-4 focus:py-2 focus:text-on-purple"
          >
            Skip to content
          </a>
          <Header />
          <main id="main" className="flex-1">
            {children}
          </main>
          <Footer />
        </Providers>
      </body>
    </html>
  );
}
