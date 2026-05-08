import type { Metadata } from "next";
import { Nunito_Sans } from "next/font/google";

import { SiteLoader } from "@/components/SiteLoader";

import "./globals.css";

const nunitoSans = Nunito_Sans({
  variable: "--font-nunito-sans",
  subsets: ["latin"],
  display: "swap",
});

const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL ?? "https://aryamanggala.com";

const SITE_NAME = "Arya Putra Manggala";
const SITE_DESCRIPTION =
  "Food, product, and event photographer & videographer based in Jakarta.";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: `${SITE_NAME} — Photographer & Videographer`,
    template: `%s — ${SITE_NAME}`,
  },
  description: SITE_DESCRIPTION,
  keywords: [
    "Arya Putra Manggala",
    "photographer Jakarta",
    "videographer Jakarta",
    "food photography",
    "product photography",
    "event videography",
    "wedding photography",
  ],
  authors: [{ name: SITE_NAME }],
  creator: SITE_NAME,
  openGraph: {
    type: "website",
    locale: "en_US",
    url: SITE_URL,
    siteName: SITE_NAME,
    title: `${SITE_NAME} — Photographer & Videographer`,
    description: SITE_DESCRIPTION,
  },
  twitter: {
    card: "summary_large_image",
    title: `${SITE_NAME} — Photographer & Videographer`,
    description: SITE_DESCRIPTION,
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
    },
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${nunitoSans.className} ${nunitoSans.variable} antialiased`}>
        <SiteLoader />
        {children}
      </body>
    </html>
  );
}
