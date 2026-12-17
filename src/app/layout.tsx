import type { Metadata } from "next";
import type { ReactNode } from "react";
import { Inter, Manrope } from "next/font/google";
import { CartProvider } from "@/context/CartContext";
import { Footer, Header } from "@/components/Storefront";
import { siteConfig } from "@/data/site-config";
import "./globals.css";

const bodyFont = Inter({ subsets: ["latin"], variable: "--font-body", display: "swap" });
const displayFont = Manrope({ subsets: ["latin"], variable: "--font-display", display: "swap" });

export const metadata: Metadata = {
  title: {
    default: "Apex Derm | Thoughtful Skincare",
    template: "%s | Apex Derm",
  },
  description: siteConfig.description,
  openGraph: {
    title: "Apex Derm | Thoughtful Skincare",
    description: siteConfig.description,
    ...(siteConfig.canonicalUrl ? { url: siteConfig.canonicalUrl } : {}),
    type: "website",
    locale: "en_NP",
    siteName: "Apex Derm",
  },
  twitter: {
    card: "summary_large_image",
    title: "Apex Derm | Thoughtful Skincare",
    description: siteConfig.description,
  },
  alternates: siteConfig.canonicalUrl ? { canonical: siteConfig.canonicalUrl } : undefined,
  metadataBase: siteConfig.canonicalUrl ? new URL(siteConfig.canonicalUrl) : undefined,
};

export default function RootLayout({ children }: Readonly<{ children: ReactNode }>) {
  return (
    <html lang="en">
      <body className={`${bodyFont.variable} ${displayFont.variable}`}>
        <CartProvider>
          <Header />
          <main>{children}</main>
          <Footer />
        </CartProvider>
      </body>
    </html>
  );
}
