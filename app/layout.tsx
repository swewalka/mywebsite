import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import localFont from "next/font/local";
import { portfolio } from "@/config/portfolio";
import { withBasePath } from "@/config/paths";
import { siteUrl } from "@/config/site";
import "./globals.css";

const sans = localFont({
  src: "./fonts/dm-sans-latin-variable.woff2",
  variable: "--font-sans",
  weight: "100 1000",
  display: "swap",
});

const serif = localFont({
  src: "./fonts/instrument-serif-latin-italic.woff2",
  variable: "--font-serif",
  weight: "400",
  style: "italic",
  display: "swap",
  preload: false,
});

export const metadata: Metadata = {
  title: portfolio.metadata.title,
  description: portfolio.metadata.description,
  metadataBase: new URL(siteUrl),
  alternates: {
    canonical: "/",
  },
  robots: {
    index: true,
    follow: true,
  },
  openGraph: {
    title: portfolio.metadata.title,
    description: portfolio.metadata.description,
    url: "/",
    siteName: portfolio.name,
    type: "website",
    locale: "en_US",
    images: [
      {
        url: withBasePath("/assets/optimized/launch-rocket.webp"),
        width: 720,
        height: 720,
        alt: "Handcrafted paper rocket",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: portfolio.metadata.title,
    description: portfolio.metadata.description,
    images: [withBasePath("/assets/optimized/launch-rocket.webp")],
  },
  icons: {
    icon: withBasePath("/favicon.svg"),
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#ffffff",
  colorScheme: "light",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" data-scroll-behavior="smooth" className={`${sans.variable} ${serif.variable}`}>
      <body>{children}</body>
    </html>
  );
}
