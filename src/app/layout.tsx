import type { Metadata } from "next";
import { Playfair_Display, Plus_Jakarta_Sans } from "next/font/google";
import { MotionConfig } from "framer-motion";
import "./globals.css";

const playfair = Playfair_Display({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  style: ["normal", "italic"],
  variable: "--font-playfair",
  display: "swap",
});

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-jakarta",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://noircafe.eg"),
  title: {
    default: "NOIR CAFÉ — Specialty Roastery & Coffee Sanctuary | New Cairo",
    template: "%s | NOIR CAFÉ",
  },
  description:
    "An avant-garde sanctuary of single-origin terroirs, slow-drip alchemy, and architectural serenity at Waterway Two, 5th Settlement, New Cairo.",
  keywords: [
    "NOIR CAFÉ",
    "NOIR CAFE New Cairo",
    "specialty coffee New Cairo",
    "5th Settlement coffee roastery",
    "single-origin pour-over Cairo",
    "omakase coffee tasting Egypt",
  ],
  icons: {
    icon: "/images/noir-logo.jpg",
    apple: "/images/noir-logo.jpg",
  },
  openGraph: {
    title: "NOIR CAFÉ — New Cairo Flagship Roastery",
    description:
      "Single-origin terroirs, slow-drip alchemy, and architectural serenity at Waterway Two, 5th Settlement, New Cairo.",
    url: "https://noircafe.eg",
    siteName: "NOIR CAFÉ",
    images: [{ url: "/images/noir-logo.jpg", width: 1024, height: 1024 }],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "NOIR CAFÉ — New Cairo",
    description:
      "An avant-garde sanctuary of single-origin terroirs and slow-drip coffee alchemy in New Cairo.",
    images: ["/images/noir-logo.jpg"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${playfair.variable} ${jakarta.variable}`}>
      <body className="bg-[#1a120d] text-[#f0dfd6] antialiased selection:bg-[#c59b63]/30 selection:text-[#f9f6f0]">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[100000] focus:px-4 focus:py-2 focus:bg-[#c59b63] focus:text-[#1a120d] focus:label-caps"
        >
          Skip to main content
        </a>
        <MotionConfig reducedMotion="user">
          <div className="filmic-grain" aria-hidden="true" />
          {children}
        </MotionConfig>
      </body>
    </html>
  );
}
