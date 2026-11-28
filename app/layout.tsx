import type { Metadata } from "next";
import "@fontsource-variable/manrope/wght.css";
import "./globals.css";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { siteUrl } from "@/components/site-content";

const title = "Hey Home — Technology, Global Partnerships & Ventures";
const description = "Hey Home is a Florida technology and ventures studio building mobile apps, international education tools, quantitative systems, and hospitality software.";
const googleVerification = process.env.GOOGLE_SITE_VERIFICATION?.trim();

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: { default: title, template: "%s | Hey Home" },
  description,
  applicationName: "Hey Home",
  openGraph: {
    title, description, url: siteUrl, siteName: "Hey Home", locale: "en_US", type: "website",
    images: [{ url: "/social-card.jpg", width: 1200, height: 630, alt: "Hey Home technology and ventures studio" }],
  },
  twitter: { card: "summary_large_image", title, description, images: ["/social-card.jpg"] },
  ...(googleVerification && { verification: { google: googleVerification } }),
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>
        <a href="#main-content" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-md focus:bg-white focus:p-3 focus:text-ink">Skip to content</a>
        <SiteHeader />
        <main id="main-content" tabIndex={-1}>{children}</main>
        <SiteFooter />
      </body>
    </html>
  );
}
