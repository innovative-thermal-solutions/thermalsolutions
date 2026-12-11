import type { Metadata } from "next";
import { DM_Sans, Space_Grotesk, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import { SiteShell } from "@/components/layout/SiteShell";
import { CookieBanner } from "@/components/common/CookieBanner";
import { GoogleAnalytics } from "@/components/common/GoogleAnalytics";
import { Analytics } from "@vercel/analytics/next";

const dmSans = DM_Sans({
  variable: "--font-sans",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

const spaceGrotesk = Space_Grotesk({
  variable: "--font-heading",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-mono",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    template: "%s | Innovative Thermal Solutions",
    default: "Innovative Thermal Solutions | Advanced Thermal Management & Precision Manufacturing",
  },
  description:
    "Advanced liquid cold plates, heat sinks, friction stir welding and precision manufacturing for demanding power electronics in Guelph, Ontario.",
  keywords: [
    "Thermal Engineering",
    "Liquid Cold Plates",
    "Friction Stir Welding",
    "Heat Sinks",
    "CNC Machining",
    "Thermal Simulation",
    "Power Electronics Cooling",
    "EV Battery Cooling",
  ],
  authors: [{ name: "Innovative Thermal Solutions Inc." }],
  openGraph: {
    title: "Innovative Thermal Solutions | Advanced Thermal Management",
    description:
      "Advanced liquid cold plates, heat sinks, friction stir welding and precision manufacturing for demanding power electronics in Guelph, Ontario.",
    type: "website",
    locale: "en_CA",
    siteName: "Innovative Thermal Solutions Inc.",
  },
  icons: {
    icon: "/favicon.svg",
    shortcut: "/favicon.svg",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <head>
        <link rel="icon" href="/favicon.svg" type="image/svg+xml" />
      </head>
      <body
        className={`${dmSans.variable} ${spaceGrotesk.variable} ${jetbrainsMono.variable} font-sans antialiased bg-[#f8faf9] text-[#141f22] selection:bg-[#00747a] selection:text-[#0f1719] min-h-screen flex flex-col relative`}
      >
        <SiteShell>{children}</SiteShell>
        <CookieBanner />
        <GoogleAnalytics />
        <Analytics />
      </body>
    </html>
  );
}
