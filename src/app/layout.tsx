import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { Analytics } from '@vercel/analytics/react';
import Navbar from "@/components/Navbar";
import FloatingWhatsApp from "@/components/FloatingWhatsApp";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "CV Digital Pro | Tu CV como nunca lo habías visto",
  description: "Transformamos tu currículum de un PDF aburrido a una página web interactiva y moderna. Destaca ante reclutadores y empresas con CV Digital Pro.",
  openGraph: {
    title: "CV Digital Pro | Tu CV como nunca lo habías visto",
    description: "Transformamos tu currículum de un PDF aburrido a una página web interactiva y moderna. Destaca rápido ante los reclutadores.",
    type: "website",
    locale: "es_MX",
  }
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es" className="scroll-smooth">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased selection:bg-brand selection:text-white`}
      >
        <Navbar />
        {children}
        <FloatingWhatsApp />
        <Analytics />
      </body>
    </html>
  );
}
