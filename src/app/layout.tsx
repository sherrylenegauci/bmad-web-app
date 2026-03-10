import type { Metadata } from "next";
import { Plus_Jakarta_Sans, Inter, DM_Serif_Display } from "next/font/google";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { SkipToContent } from "@/components/layout/SkipToContent";
import { Toaster } from "@/components/ui/sonner";
import { CookieConsent } from "@/components/shared/CookieConsent";
import "./globals.css";

const plusJakartaSans = Plus_Jakarta_Sans({
  variable: "--font-plus-jakarta-sans",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  weight: ["400", "500"],
});

const dmSerifDisplay = DM_Serif_Display({
  variable: "--font-dm-serif-display",
  subsets: ["latin"],
  weight: ["400"],
});

export const metadata: Metadata = {
  title: {
    template: "%s | Brew & Bass",
    default: "Brew & Bass",
  },
  description: "Brew & Bass — specialty coffee and vinyl record pairings curated for every mood",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${plusJakartaSans.variable} ${inter.variable} ${dmSerifDisplay.variable} antialiased`}
      >
        <SkipToContent />
        <Header />
        <main id="main-content" tabIndex={-1} className="min-h-[calc(100vh-4rem)] scroll-mt-16">{children}</main>
        <Footer />
        <CookieConsent />
        <Toaster />
      </body>
    </html>
  );
}
