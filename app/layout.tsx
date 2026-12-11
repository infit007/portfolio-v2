import type { Metadata } from "next";
import { Barlow_Condensed, Inter, JetBrains_Mono } from "next/font/google";
import CustomCursor from "@/components/CustomCursor";
import SmoothScroll from "@/components/SmoothScroll";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains",
  subsets: ["latin"],
  display: "swap",
});

const barlowCondensed = Barlow_Condensed({
  variable: "--font-barlow",
  weight: "800",
  subsets: ["latin"],
  display: "swap",
});

const siteUrl = "https://jayeshsuntha.vercel.app";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Jayesh Suntha — Full Stack Software Engineer | AI-Native Developer",
    template: "%s — Jayesh Suntha",
  },
  description:
    "Jayesh Suntha is a full stack software engineer based in Bengaluru, India — full-stack web apps, AI-native development and open-source contributions (Cricket Monster, Openlogo).",
  keywords: [
    "Jayesh Suntha",
    "Full Stack Software Engineer",
    "AI-Native Developer",
    "React developer",
    "Node.js developer",
    "Bengaluru",
    "India",
  ],
  openGraph: {
    title: "Jayesh Suntha — Full Stack Software Engineer | AI-Native Developer",
    description:
      "Full stack software engineer in Bengaluru, India — full-stack web apps, AI-native development and open-source work.",
    type: "website",
    locale: "en_IN",
    url: siteUrl,
    siteName: "Jayesh Suntha",
    images: [{ url: "/hero-portrait.png", width: 864, height: 1152 }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Jayesh Suntha — Full Stack Software Engineer",
    description: "Full stack software engineer in Bengaluru, India — AI-native developer.",
    images: ["/hero-portrait.png"],
  },
  robots: { index: true, follow: true },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${jetbrainsMono.variable} ${barlowCondensed.variable}`}
    >
      <body className="min-h-screen bg-cream text-ink antialiased">
        <SmoothScroll />
        <CustomCursor />
        {children}
      </body>
    </html>
  );
}
