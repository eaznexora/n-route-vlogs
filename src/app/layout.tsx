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

const SITE_URL = "https://n-routevlogs.in";
const SITE_TITLE =
  "N-Route Vlogs | Mumbai Cab Life, Real Earnings & Street Updates";
const SITE_DESCRIPTION =
  "Ex-Hardware & Software Engineer behind the wheel in Mumbai — real Ola/Uber earnings, toll math, and live updates across Mumbai, Pune, Nashik & Goa.";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: SITE_TITLE,
    template: "%s | N-Route Vlogs",
  },
  description: SITE_DESCRIPTION,
  icons: {
    icon: [{ url: "/favicon.png", sizes: "64x64", type: "image/png" }],
    shortcut: ["/favicon.png"],
    apple: [{ url: "/apple-touch-icon.png", sizes: "180x180", type: "image/png" }],
  },
  openGraph: {
    title: SITE_TITLE,
    description: SITE_DESCRIPTION,
    url: SITE_URL,
    siteName: "N-Route Vlogs",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "N-Route Vlogs (@N-Routevlogs) — Ex-Hardware & Software Engineer • Real Mumbai Cab Life & City Updates",
      },
    ],
    locale: "en_IN",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "N-Route Vlogs (@N-Routevlogs) | Mumbai Cab Life & City Updates",
    description:
      "Ex-Hardware & Software Engineer • Real Mumbai Cab Life, Shift Math & City Updates",
    images: ["/og-image.png"],
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full max-w-full overflow-x-clip antialiased`}
    >
      <body className="flex min-h-full max-w-full flex-col overflow-x-clip bg-[#FAF9F6] text-[#111827]">
        {children}
      </body>
    </html>
  );
}
