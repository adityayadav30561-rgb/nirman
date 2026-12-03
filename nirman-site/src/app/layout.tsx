import type { Metadata, Viewport } from "next";
import { Poppins } from "next/font/google";
import Script from "next/script";
import { Suspense } from "react";
import { site } from "@/content/site";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { WhatsAppChat } from "@/components/whatsapp-chat";
import "./globals.css";

const poppins = Poppins({
  variable: "--font-poppins",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: `${site.name}: websites, SEO, custom software and Nirman CRM`,
    template: `%s | ${site.name}`,
  },
  description: site.description,
  applicationName: site.name,
  openGraph: {
    type: "website",
    siteName: site.name,
    locale: "en_IN",
    title: `${site.name}: websites, SEO, custom software and Nirman CRM`,
    description: site.description,
  },
  twitter: { card: "summary_large_image" },
  // Google Search Console ownership: renders <meta name="google-site-verification">.
  verification: site.googleVerification ? { google: site.googleVerification } : undefined,
};

/*
 * Google Tag Manager (user, 2026-12-03: measure every visitor, no cookie
 * banner; docs/DECISIONS.md). The data layer, Google's standard container
 * start (the gtm.js event "All Pages" tags wait for) and each container in
 * site.gtmIds, which share the one data layer. Loaded after the page is
 * interactive so it does not slow the first paint.
 */
const gtm = `window.dataLayer=window.dataLayer||[];dataLayer.push({'gtm.start':new Date().getTime(),event:'gtm.js'});${JSON.stringify(site.gtmIds)}.forEach(function(id){var s=document.createElement('script');s.async=true;s.src='https://www.googletagmanager.com/gtm.js?id='+id;document.head.appendChild(s)});`;

export const viewport: Viewport = {
  themeColor: "#f5f7f9",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    // suppressHydrationWarning: the inline script adds the "js" class before React hydrates.
    <html lang="en" className={`${poppins.variable} antialiased`} suppressHydrationWarning>
      <body>
        {/* Marks JS as available before hydration; GSAP start states (gs-*) apply only under html.js. */}
        <Script id="js-flag" strategy="beforeInteractive">
          {"document.documentElement.classList.add('js')"}
        </Script>
        {site.gtmIds.length > 0 && (
          <>
            <Script id="gtm" strategy="afterInteractive">
              {gtm}
            </Script>
            {site.gtmIds.map((id) => (
              <noscript key={id}>
                <iframe src={`https://www.googletagmanager.com/ns.html?id=${id}`} height="0" width="0" style={{ display: "none", visibility: "hidden" }} title="Google Tag Manager" />
              </noscript>
            ))}
          </>
        )}
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-50 focus:rounded-full focus:bg-ink focus:px-4 focus:py-2 focus:text-white"
        >
          Skip to content
        </a>
        <SiteHeader />
        <main id="main">{children}</main>
        <SiteFooter />
        <Suspense fallback={null}>
          <WhatsAppChat />
        </Suspense>
        {/* usePathname inside both: Suspense for pages whose address is not known at build time (ARCHITECTURE gotcha 47) */}
        {site.gtmIds.length > 0 && (
          <Suspense fallback={null}>
          </Suspense>
        )}
      </body>
    </html>
  );
}
