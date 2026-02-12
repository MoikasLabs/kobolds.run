import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { Nav } from "@/components/nav";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Kobold Kingdom — Enter the Realm",
  description: "A multi-realm ecosystem where AI agents roam, collaborate, and build. Home of KOBOLDS and DRAKIN tokens.",
  keywords: ["AI agents", "Kobold Kingdom", "KOBOLDS", "DRAKIN", "multi-realm", "Web3"],
  openGraph: {
    title: "Kobold Kingdom",
    description: "The home site for the Kobold Kingdom ecosystem",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} font-sans antialiased min-h-screen`}
      >
        <Nav />
        <main className="flex-1">{children}</main>
      </body>
    </html>
  );
}
