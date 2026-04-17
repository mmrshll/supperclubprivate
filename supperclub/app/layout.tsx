import type { Metadata } from "next";
import { Fraunces, Geist } from "next/font/google";
import "./globals.css";

const fraunces = Fraunces({
  subsets: ["latin"],
  variable: "--font-fraunces",
  weight: ["300", "400", "500"],
  axes: ["SOFT", "WONK", "opsz"],
  display: "swap",
});

const geist = Geist({
  subsets: ["latin"],
  variable: "--font-geist",
  weight: ["300", "400", "500"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Supperclub — Time with the people you'd never reach",
  description:
    "A private network for booking time with interesting people. Set your hours. Set your price. Talk.",
  openGraph: {
    title: "Supperclub",
    description:
      "A private network for booking time with interesting people.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${fraunces.variable} ${geist.variable}`}>
      <body className="font-sans">
        <div className="grain" aria-hidden="true" />
        {children}
      </body>
    </html>
  );
}
