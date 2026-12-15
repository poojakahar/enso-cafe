import type { Metadata } from "next";
import { Cormorant_Garamond, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import { BRAND_LOGO_SRC } from "@/lib/brand";

const plusJakarta = Plus_Jakarta_Sans({
  variable: "--font-plus-jakarta",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

const cormorant = Cormorant_Garamond({
  variable: "--font-cormorant",
  subsets: ["latin"],
  weight: ["500", "600", "700"],
});

export const metadata: Metadata = {
  title: "Ensō Cafe | Specialty Coffee & Matcha · Navsari",
  description:
    "Artisanal coffees, ceremonial matcha, and freshly baked comfort in Lunsikui, Navsari. Where every sip finds stillness.",
  metadataBase: new URL(
    process.env.NEXT_PUBLIC_SITE_URL ?? "https://enso-cafe.vercel.app",
  ),
  openGraph: {
    title: "Ensō Cafe · Navsari",
    description: "Where Every Sip Finds Stillness.",
    locale: "en_IN",
    type: "website",
  },
  icons: {
    icon: [
      { url: "/favicon-32.png", type: "image/png", sizes: "32x32" },
      { url: "/favicon.ico", sizes: "48x48" },
    ],
    apple: BRAND_LOGO_SRC,
    shortcut: "/favicon-32.png",
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${plusJakarta.variable} ${cormorant.variable} h-full scroll-smooth antialiased`}
    >
      <body className="min-h-full bg-cream text-espresso">{children}</body>
    </html>
  );
}