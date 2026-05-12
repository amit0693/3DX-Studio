import type { Metadata } from "next";
import { GeistSans } from "geist/font/sans";
import { GeistMono } from "geist/font/mono";
import "./globals.css";
import { Providers } from "@/components/providers";
import { Toaster } from "@/components/ui/toaster";

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_APP_URL!),
  title: {
    default: "3Dx Studio — Professional 3D Printing Services",
    template: "%s | 3Dx Studio",
  },
  description:
    "Upload your 3D files, get instant quotes, and receive high-quality 3D printed parts. PLA, ABS, Resin, and more. Fast turnaround.",
  keywords: ["3D printing", "3D print service", "custom parts", "PLA", "resin", "SLA", "FDM"],
  openGraph: {
    type: "website",
    locale: "en_US",
    url: process.env.NEXT_PUBLIC_APP_URL,
    title: "3Dx Studio — Professional 3D Printing Services",
    description: "Upload your 3D files, get instant quotes, and receive high-quality 3D printed parts.",
    siteName: "3Dx Studio",
  },
  twitter: { card: "summary_large_image" },
  robots: { index: true, follow: true },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning className={`${GeistSans.variable} ${GeistMono.variable}`}>
      <body className="min-h-screen bg-background font-sans antialiased">
        <Providers>{children}</Providers>
        <Toaster />
      </body>
    </html>
  );
}
