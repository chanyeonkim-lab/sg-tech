import type { Metadata, Viewport } from "next";
import { Analytics } from "@vercel/analytics/react";
import { SpeedInsights } from "@vercel/speed-insights/next";
import Script from "next/script";
import "./globals.css";
import Header from "@/components/Header";
import { Footer } from "@/components/Footer";
import { JsonLd } from "@/components/seo/JsonLd";
import {
  organizationSchema,
  websiteSchema,
  localBusinessSchema,
  personAuthorSchema,
} from "@/components/seo/schemas";
import { siteConfig } from "@/lib/site";
import { pretendard } from "./fonts";

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: {
    default: "맞춤 분전반 제작 · 철제/SUS 분전함 | SG기전(에스지기전)",
    template: "%s | SG기전",
  },
  description:
    siteConfig.description,
  keywords: [...siteConfig.keywords],
  applicationName: siteConfig.name,
  authors: [{ name: siteConfig.name }],
  creator: siteConfig.name,
  publisher: siteConfig.name,
  formatDetection: {
    telephone: true,
    email: true,
    address: true,
  },
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    locale: siteConfig.locale,
    url: siteConfig.url,
    siteName: siteConfig.name,
    title: "맞춤 분전반 제작 · 철제/SUS 분전함 | SG기전(에스지기전)",
    description: siteConfig.description,
  },
  twitter: {
    card: "summary_large_image",
    title: "맞춤 분전반 제작 · 철제/SUS 분전함 | SG기전(에스지기전)",
    description: siteConfig.description,
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
  verification: {
    google: "8332nFpLCa6A7t9gobJDd8xzCaqbz0yHzKS0Vy4jafc",
    other: {
      "naver-site-verification": "536a49fd2322a39413d27a985896a9434665b2ea",
    },
  },
};

export const viewport: Viewport = {
  themeColor: "#066AFE",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const gaId = process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID;

  return (
    <html
      lang="ko"
      className={`scroll-smooth ${pretendard.variable}`}
    >
      <body className="min-h-screen flex flex-col bg-white font-sans">
        <JsonLd
          data={[
            organizationSchema(),
            websiteSchema(),
            personAuthorSchema(),
            ...(localBusinessSchema() ? [localBusinessSchema()!] : []),
          ]}
        />
        <Header />
        <main className="flex-1">{children}</main>
        <Footer />
        <Analytics />
        <SpeedInsights />
        {gaId && (
          <>
            <Script
              src={`https://www.googletagmanager.com/gtag/js?id=${gaId}`}
              strategy="afterInteractive"
            />
            <Script id="ga-init" strategy="afterInteractive">
              {`
                window.dataLayer = window.dataLayer || [];
                function gtag(){dataLayer.push(arguments);}
                gtag('js', new Date());
                gtag('config', '${gaId}', { anonymize_ip: true });
              `}
            </Script>
          </>
        )}
      </body>
    </html>
  );
}
