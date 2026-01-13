import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Header from "@/components/header";
import Footer from "./components/Footer";
import MapDiscoverySection from "@/components/beforefooter";
import CustomCursor from "@/components/customCursor";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
  display: 'swap',
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
  display: 'swap',
});

export const viewport: Viewport = {
  themeColor: "#0a0a0a",
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  title: "BooksExchange | Community-Driven Book Swapping protocol",
  description: "Swap physical books using an AI-driven point-based system. Every asset carries a unique QR identity and a verified living timeline.",
  keywords: ["Book Swapping", "QR Book History", "AI Point System", "Community Reading", "BooksExchange"],
  metadataBase: new URL('https://booksexchange.com'),
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased bg-[#0a0a0a] text-white selection:bg-red-600/30 overflow-x-hidden lg:cursor-none`}
      >
        <CustomCursor />

        <div className="fixed inset-0 -z-10 overflow-hidden pointer-events-none">
          <div className="absolute inset-0 opacity-[0.03] bg-[grid-white_1px_bg-[size:40px_40px]] [mask-image:radial-gradient(ellipse_at_center,black,transparent)]"></div>
          <div className="absolute -top-[10%] -left-[10%] w-[40%] h-[40%] bg-red-600/10 rounded-full blur-[120px] animate-pulse"></div>
          <div className="absolute -bottom-[10%] -right-[10%] w-[40%] h-[40%] bg-red-600/10 rounded-full blur-[120px] animate-pulse" style={{ animationDuration: '8s' }}></div>
        </div>

        <div className="relative z-10 flex flex-col min-h-screen w-full">
          <Header />
          
          <main id="main-content" className="flex-grow w-full">
            {children}
          </main>

          <MapDiscoverySection /> 
          <Footer />
        </div>
      </body>
    </html>
  );
}