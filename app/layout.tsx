import type { Metadata } from "next";
import { Inter, Rajdhani } from "next/font/google";

import "./globals.css";

import { Breadcrumbs } from "@/components/Breadcrumbs";
import { FloatingWhatsApp } from "@/components/FloatingWhatsApp";
import { Footer } from "@/components/Footer";
import { Navbar } from "@/components/Navbar";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

const headingFont = Rajdhani({
  variable: "--font-heading",
  subsets: ["latin"],
  weight: ["500", "600", "700"],
});

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL ?? "https://petprecision.example"),
  title: {
    default: "PET Precision Engineering | PET Packaging Manufacturing",
    template: "%s | PET Precision Engineering",
  },
  description:
    "Industrial PET packaging experts in blowing machines, bottle dies, machine parts, and custom bottle design for hospitality and FMCG brands.",
  keywords: [
    "PET blowing machine",
    "bottle die manufacturing",
    "PET bottle manufacturing",
    "industrial machine parts",
    "custom bottle design",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.variable} ${headingFont.variable}`} suppressHydrationWarning>
      <body className="min-h-screen bg-background text-foreground antialiased">
        <Navbar />
        <Breadcrumbs />
        <main>{children}</main>
        <Footer />
        <FloatingWhatsApp />
      </body>
    </html>
  );
}
