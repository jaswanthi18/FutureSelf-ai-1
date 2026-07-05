import type { Metadata } from "next";
import { Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import ParticleBackground from "@/components/ui/ParticleBackground";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains-mono",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "FutureSelf AI — Talk to Your Future Before Making Today's Decisions",
  description:
    "AI-powered decision simulator that uses multi-agent intelligence to simulate your life 1, 3, 5, and 10 years into the future. Make smarter career, financial, and life decisions with confidence.",
  keywords: [
    "AI decision simulator",
    "future prediction",
    "multi-agent AI",
    "career planning",
    "financial planning",
    "life decisions",
  ],
  authors: [{ name: "FutureSelf AI" }],
  openGraph: {
    title: "FutureSelf AI — Simulate Your Future",
    description:
      "Multi-agent AI simulates your life decisions. See your future before you decide.",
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
      className={`${inter.variable} ${jetbrainsMono.variable} dark`}
    >
      <body className="min-h-screen bg-background text-foreground font-sans antialiased">
        <ParticleBackground />
        <Navbar />
        <main className="relative z-10">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
