import type { Metadata, Viewport } from "next";
import { Plus_Jakarta_Sans, JetBrains_Mono } from "next/font/google";
import { SITE_CONFIG } from "@/lib/config";
import "./globals.css";

const plusJakartaSans = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-sans",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-mono",
  display: "swap",
});

const defaultTitle = "ResoNode — Malaysia's Dedicated Student Linux VPS Provider";
const defaultDescription =
  "ResoNode offers affordable Linux VPS hosting in Malaysia from RM 7.50/month. Xeon Platinum compute, DDR4 ECC RAM, NVMe ZFS storage, and WhatsApp support.";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_CONFIG.siteUrl),
  applicationName: SITE_CONFIG.brandName,
  title: {
    default: defaultTitle,
    template: `%s | ${SITE_CONFIG.brandName}`,
  },
  description: defaultDescription,
  keywords: [
    "ResoNode",
    "ResoNode VPS",
    "VPS Malaysia",
    "Student VPS Malaysia",
    "cheap Linux VPS Malaysia",
    "Linux VPS MYR",
    "Ubuntu VPS Malaysia",
    "Proxmox VPS Malaysia",
    "FYP hosting Malaysia",
  ],
  authors: [{ name: SITE_CONFIG.legalName, url: SITE_CONFIG.siteUrl }],
  creator: SITE_CONFIG.legalName,
  publisher: SITE_CONFIG.legalName,
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: defaultTitle,
    description: defaultDescription,
    url: "/",
    siteName: SITE_CONFIG.brandName,
    locale: "en_MY",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: defaultTitle,
    description: defaultDescription,
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-snippet": -1,
      "max-image-preview": "large",
      "max-video-preview": -1,
    },
  },
};

export const viewport: Viewport = {
  themeColor: "#0b132a",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${plusJakartaSans.variable} ${jetbrainsMono.variable}`}>
      <body className="font-sans text-ink">{children}</body>
    </html>
  );
}
