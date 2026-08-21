import type { Metadata, Viewport } from "next";
import { Outfit } from "next/font/google";
import "./globals.css";
import SmoothScroll from "@/components/SmoothScroll";

const outfit = Outfit({
  variable: "--font-outfit",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
});

const description =
  "ENYX is a gym tracker built for the ninety seconds between sets: it prefills your last session, runs the rest timer, and turns every set into records you can read. iOS and Android, offline-first, 30 days free.";

export const metadata: Metadata = {
  metadataBase: new URL("https://enyx.store"),
  title: "ENYX — Track Every Rep. Own Your Progress.",
  description,
  applicationName: "ENYX",
  keywords: [
    "gym tracker",
    "workout log",
    "training log",
    "personal records",
    "rest timer",
    "weight tracking",
    "iOS",
    "Android",
  ],
  openGraph: {
    title: "ENYX — Track Every Rep. Own Your Progress.",
    description,
    url: "https://enyx.store",
    siteName: "ENYX",
    type: "website",
    images: [{ url: "/enyx-icon.png", width: 1024, height: 1024, alt: "ENYX" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "ENYX — Track Every Rep. Own Your Progress.",
    description,
    images: ["/enyx-icon.png"],
  },
  icons: { icon: "/enyx-icon.png", apple: "/enyx-icon.png" },
};

export const viewport: Viewport = {
  themeColor: "#0a0a0f",
  colorScheme: "dark",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={outfit.variable}>
      <body>
        <SmoothScroll>{children}</SmoothScroll>
      </body>
    </html>
  );
}
