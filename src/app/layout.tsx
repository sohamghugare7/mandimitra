import type { Metadata, Viewport } from "next";
import {
  JetBrains_Mono,
  Noto_Sans_Devanagari,
  Noto_Sans_Telugu,
  Plus_Jakarta_Sans,
} from "next/font/google";

import "./globals.css";

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-jakarta",
  display: "swap",
  weight: ["400", "500", "600", "700", "800"],
});

const telugu = Noto_Sans_Telugu({
  subsets: ["telugu"],
  variable: "--font-telugu",
  display: "swap",
  weight: ["400", "500", "600", "700"],
});

const devanagari = Noto_Sans_Devanagari({
  subsets: ["devanagari"],
  variable: "--font-devanagari",
  display: "swap",
  weight: ["400", "500", "600", "700"],
});

const jetbrains = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains",
  display: "swap",
  weight: ["500", "600", "700"],
});

const siteUrl = "https://mandimitra-opal.vercel.app";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "MandiMitra | Smart mandi decisions for Nizamabad farmers",
    template: "%s | MandiMitra",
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
  const fontVariables = [
    jakarta.variable,
    telugu.variable,
    devanagari.variable,
    jetbrains.variable,
  ].join(" ");

  return (
    <html lang="en-IN" className={fontVariables}>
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
