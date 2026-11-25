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
  title: "Atelier Noir & Crème — Roastery, Salon de Café & Atelier | Paris",
  description:
    "An avant-garde sanctuary of single-origin terroirs, slow-drip alchemy, and architectural serenity in Le Marais, Paris.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${playfair.variable} ${jakarta.variable}`}>
      <body className="bg-[#1a120d] text-[#f0dfd6] antialiased selection:bg-[#c59b63]/30 selection:text-[#f9f6f0]">
        <MotionConfig reducedMotion="user">
          <div className="filmic-grain" aria-hidden="true" />
          {children}
        </MotionConfig>
      </body>
    </html>
  );
}
