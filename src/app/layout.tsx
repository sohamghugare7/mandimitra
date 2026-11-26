import type { Metadata, Viewport } from "next";

import "./globals.css";

const siteUrl = "https://mandimitra-opal.vercel.app";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Mandi Mitra - Next Era of Sustainable Agriculture",
    template: "%s | Mandi Mitra",
  },
  description:
    "MandiMitra helps Nizamabad farmers check arrival risk, audit moisture deductions, compare net earnings, and choose a selling channel before loading the tractor.",
  applicationName: "MandiMitra",
  keywords: [
    "MandiMitra",
    "Nizamabad mandi",
    "Agmarknet Telangana",
    "turmeric prices",
    "paddy MSP",
    "farmer market intelligence",
    "మండి మిత్ర",
  ],
  authors: [{ name: "Soham Ghugare" }],
  creator: "Soham Ghugare",
  publisher: "MandiMitra",
  category: "business",
  manifest: "/manifest.json",
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    locale: "en_IN",
    alternateLocale: ["te_IN", "hi_IN"],
    url: siteUrl,
    siteName: "MandiMitra",
    title: "MandiMitra | Know the mandi before you load the tractor",
    description:
      "A low-bandwidth pre-departure decision engine for Nizamabad turmeric and paddy farmers.",
    images: [
      {
        url: "/brand/logo-full.svg",
        width: 1200,
        height: 400,
        alt: "MandiMitra logo",
      },
    ],
  },
  twitter: {
    card: "summary",
    title: "MandiMitra | Smart mandi decisions for Nizamabad farmers",
    description:
      "Check arrival risk, audit moisture deductions, and compare net earnings before you travel to the mandi.",
    images: ["/brand/logo-full.svg"],
  },
  icons: {
    icon: "/icon.svg",
    shortcut: "/icon.svg",
    apple: "/icon.svg",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: "#0E3B25",
};

const structuredData = {
  "@context": "https://schema.org",
  "@type": "SoftwareApplication",
  name: "MandiMitra",
  alternateName: "మండి మిత్ర",
  applicationCategory: "BusinessApplication",
  operatingSystem: "Web",
  description:
    "A hyperlocal agri-fintech and market intelligence app for farmers in Nizamabad, Telangana.",
  url: siteUrl,
  areaServed: {
    "@type": "State",
    name: "Telangana",
  },
  availableLanguage: ["en", "te", "hi"],
  featureList: [
    "Pre-departure market arrival checks",
    "Fair moisture deduction audit",
    "Net profit channel comparison",
    "FPO and warehouse directory",
  ],
  offers: {
    "@type": "Offer",
    price: "0",
    priceCurrency: "INR",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en-IN">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700&family=JetBrains+Mono:wght@500;600;700&family=Noto+Sans+Devanagari:wght@400;600;700&family=Noto+Sans+Telugu:wght@400;600;700&family=Plus+Jakarta+Sans:wght@400;500;600;700;800&display=swap"
        />
      </head>
      <body>
        {children}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
        />
      </body>
    </html>
  );
}
