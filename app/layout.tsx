import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { Schibsted_Grotesk, Martian_Mono } from "next/font/google";
import "./globals.css";
import LightRays from "@/components/LightRays";
import Navbar from "@/components/Navbar";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const martianMono = Martian_Mono({
  variable: "--font-martian-mono",
  subsets: ["latin"],
});

const schibstedGrotesk = Schibsted_Grotesk({
  variable: "--font-schibsted-grotesk",
  subsets: ["latin"],
});
const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Dev Events",
  description: "The best events for developers which you must not miss",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${martianMono.variable} ${schibstedGrotesk.variable} ${geistMono.variable} antialiased`}
      >
        <Navbar/>
        <div className="absolute inset-0 top-0 min-h-screen w-full">
            <LightRays
    raysOrigin="top-center"
    raysColor="#00ffff"
    raysSpeed={0.6}
    lightSpread={1.8}
    rayLength={1.8}
    followMouse={true}
    mouseInfluence={0.1}
    noiseAmount={0.1}
    distortion={0.05}
  />

        </div>

        {children}
      </body>
    </html>
  );
}
