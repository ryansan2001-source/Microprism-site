import type { Metadata } from "next";
import { Barlow_Semi_Condensed } from "next/font/google";
import "./globals.css";
import { Nav } from "@/components/Nav";
import { Footer } from "@/components/Footer";
import { APP_NAME, APP_STORE_ID } from "@/lib/site";

const barlow = Barlow_Semi_Condensed({
  subsets: ["latin"],
  weight: "600",
  variable: "--font-barlow",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://ryansan2001-source.github.io"),
  title: APP_NAME,
  description:
    "A RAW camera for iPhone with a coach that helps before you shoot and film looks drawn by hand. Free to start, no subscription, private by design.",
  // Shows Apple's App Store banner in Safari on iPhone.
  itunes: { appId: APP_STORE_ID },
  keywords: [
    "Microprism",
    "honest camera",
    "photo coach",
    "RAW camera iPhone",
    "retro film looks",
    "digicam",
    "manual camera app",
  ],
  authors: [{ name: "Ryan McGee" }],
  openGraph: {
    title: APP_NAME,
    description:
      "Honest RAW photos, a coach that helps before you shoot, and film looks drawn by hand.",
    type: "website",
  },
  twitter: { card: "summary_large_image" },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={barlow.variable}>
      <body className="min-h-screen">
        <Nav />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
