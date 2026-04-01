import type { Metadata } from "next";
import { Playfair_Display, DM_Sans } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import WhatsAppButton from "@/components/WhatsAppButton";
import GoogleAnalytics from "@/components/GoogleAnalytics";

const playfair = Playfair_Display({
  variable: "--font-display",
  subsets: ["latin"],
  display: "swap",
});

const dmSans = DM_Sans({
  variable: "--font-body",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "Neemuch Nutribite — Pure Nutrition. Born in Neemuch.",
    template: "%s | Neemuch Nutribite",
  },
  description:
    "Premium natural nutrition bites & superfoods sourced from Neemuch, Madhya Pradesh. Clean ingredients, honest nutrition, made with love.",
  metadataBase: new URL(
    process.env.NEXT_PUBLIC_SITE_URL || "https://neemuchnutribite.com"
  ),
  openGraph: {
    title: "Neemuch Nutribite — Pure Nutrition. Born in Neemuch.",
    description:
      "Premium natural nutrition bites & superfoods sourced from Neemuch, Madhya Pradesh.",
    url: "/",
    siteName: "Neemuch Nutribite",
    locale: "en_IN",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Neemuch Nutribite — Pure Nutrition. Born in Neemuch.",
    description:
      "Premium natural nutrition bites & superfoods sourced from Neemuch, Madhya Pradesh.",
  },
  icons: {
    icon: "/favicon.ico",
    apple: "/logo.png",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${playfair.variable} ${dmSans.variable} font-body antialiased bg-parchment text-text-primary`}
      >
        <GoogleAnalytics />
        <Navbar />
        <main className="min-h-screen">{children}</main>
        <Footer />
        <WhatsAppButton />
      </body>
    </html>
  );
}
