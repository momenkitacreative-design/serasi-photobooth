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
  metadataBase: new URL("https://www.domainkamu.com"),
  title: {
    default: "Serasi Photobooth | Make It Serasi",
    template: "%s | Serasi Photobooth",
  },
  description:
    "Serasi Photobooth menghadirkan layanan photobooth File Only dan Photo Print untuk wedding, engagement, birthday, dan berbagai acara istimewa di Bali.",
  keywords: [
    "Serasi Photobooth",
    "Photobooth Bali",
    "Photobooth Denpasar",
    "Photobooth Wedding Bali",
    "Photo Print Bali",
    "File Only Photobooth",
  ],
  openGraph: {
    title: "Serasi Photobooth | Make It Serasi",
    description:
      "Abadikan momen istimewa bersama Serasi Photobooth.",
    siteName: "Serasi Photobooth",
    locale: "id_ID",
    type: "website",
  },
};


export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="id"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
