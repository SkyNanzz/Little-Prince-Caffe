import type { Metadata } from "next";
import { Geist, Geist_Mono, Playfair_Display } from "next/font/google";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import MobileNav from "@/components/MobileNav";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: {
    default: "The Little Prince Coffee | Specialty Coffee Laboratory",
    template: "%s | The Little Prince Coffee",
  },
  description:
    "A multi-branch specialty coffee laboratory from Surabaya, Indonesia. Experience our Instagenic interior, manual brew mastery, and reserve your table for the perfect coffee moment.",
  keywords: [
    "coffee",
    "specialty coffee",
    "Surabaya",
    "coffee shop",
    "The Little Prince Coffee",
    "manual brew",
    "cafe",
    "Indonesia",
  ],
  openGraph: {
    title: "The Little Prince Coffee",
    description:
      "Properly Caffeinated — Specialty coffee laboratory from Surabaya.",
    url: "https://thelittleprincecoffee.com",
    siteName: "The Little Prince Coffee",
    locale: "en_US",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} ${playfair.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-stone-50 text-stone-900">
        <Header />
        <main className="flex-1 flex flex-col">{children}</main>
        <Footer />
        <MobileNav />
      </body>
    </html>
  );
}
