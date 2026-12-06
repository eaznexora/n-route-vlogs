import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: {
    default: "N-Route Vlogs | Mumbai Cab Life, Real Earnings & Street Updates",
    template: "%s | N-Route Vlogs",
  },
  description:
    "Mumbai Ola/Uber cab life, real-world city traffic & toll updates, daily earnings reality, and intercity drives across Pune, Nashik & Goa.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-[#FAF9F6] text-[#111827]">
        {children}
      </body>
    </html>
  );
}
