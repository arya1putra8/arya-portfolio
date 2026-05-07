import type { Metadata } from "next";
import { Nunito_Sans } from "next/font/google";

import { SiteLoader } from "@/components/SiteLoader";

import "./globals.css";

const nunitoSans = Nunito_Sans({
  variable: "--font-nunito-sans",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Arya Putra Manggala — Photographer & Videographer",
  description:
    "Food, product, and event photographer & videographer based in Jakarta.",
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
