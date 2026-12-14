import type { Metadata, Viewport } from "next";
import { Raleway, Red_Hat_Mono, Vidaloka } from "next/font/google";
import Script from "next/script";
import "./globals.css";
import { SITE, PAGES } from "@/data/site";
import { SiteFooter, SiteHeader } from "@/components/SiteChrome";
import { JsonLd, siteGraph } from "@/components/JsonLd";
import { ICON_NAMES } from "@/components/Icon";

const vidaloka = Vidaloka({ weight: "400", subsets: ["latin"], variable: "--font-vidaloka", display: "swap" });
const raleway = Raleway({
  weight: ["400", "500", "600", "700"],
  subsets: ["latin"],
  variable: "--font-raleway",
  display: "swap",
});
const redHatMono = Red_Hat_Mono({
  weight: ["500", "600"],
  subsets: ["latin"],
  variable: "--font-red-hat-mono",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  title: { default: PAGES.home.title, template: "%s" },
  description: PAGES.home.description,
  applicationName: SITE.name,
  referrer: "strict-origin-when-cross-origin",
  formatDetection: { telephone: false, email: false, address: false },
  openGraph: { siteName: SITE.name, locale: SITE.locale, type: "website" },
  twitter: { card: "summary_large_image" },
  robots: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1 },
  verification: process.env.NEXT_PUBLIC_GSC_VERIFICATION
    ? { google: process.env.NEXT_PUBLIC_GSC_VERIFICATION }
    : undefined,
};

export const viewport: Viewport = {
  themeColor: "#FFF8EF",
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
};

const iconFontHref = `https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:opsz,wght,FILL,GRAD@24,400,0..1,0&icon_names=${ICON_NAMES.join(",")}&display=block`;

export default function RootLayout({ children }: LayoutProps<"/">) {
  const cfBeacon = process.env.NEXT_PUBLIC_CF_BEACON_TOKEN;
  const adsClient = process.env.NEXT_PUBLIC_ADSENSE_CLIENT;
  return (
    <html lang="en" className={`${vidaloka.variable} ${raleway.variable} ${redHatMono.variable}`}>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        <link rel="stylesheet" href={iconFontHref} />
      </head>
      <body className="min-h-dvh flex flex-col">
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-50 focus:rounded-full focus:bg-light-primary focus:text-light-on-primary focus:px-4 focus:py-2 font-label text-label-lg"
        >
          Skip to content
        </a>
        <SiteHeader />
        {children}
        <SiteFooter />
        <JsonLd data={siteGraph()} />
        {cfBeacon ? (
          <Script
            src="https://static.cloudflareinsights.com/beacon.min.js"
            data-cf-beacon={JSON.stringify({ token: cfBeacon })}
            strategy="afterInteractive"
          />
        ) : null}
        {adsClient ? (
          <Script
            src={`https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=${adsClient}`}
            crossOrigin="anonymous"
            strategy="lazyOnload"
          />
        ) : null}
      </body>
    </html>
  );
}
