import type { Metadata, Viewport } from "next";

import "./globals.css";

const siteUrl = "https://mandimitra-opal.vercel.app";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "MandiMitra — Know your clean cash before loading the tractor",
    template: "%s | MandiMitra",
  },
  description:
    "Free, open-source, offline-first pre-departure mandi advisory, 12% moisture audit, and net profit comparator for Telangana farmers.",
  applicationName: "MandiMitra",
  keywords: [
    "MandiMitra",
    "Nizamabad mandi",
    "turmeric moisture calculator",
    "paddy MSP",
    "offline agri app",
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
    title: "MandiMitra | Know your clean cash before loading the tractor",
    description:
      "Offline-first pre-departure decision engine for Telangana turmeric and paddy farmers.",
    images: [
      {
        url: "/brand/logo-full.svg",
        width: 420,
        height: 120,
        alt: "MandiMitra logo",
      },
    ],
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
  themeColor: "#10B981",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en-IN" suppressHydrationWarning>
      <body>{children}</body>
    </html>
  );
}
