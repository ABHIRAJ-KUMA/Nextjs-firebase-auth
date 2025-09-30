import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
  display: 'swap', // Better performance
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono", 
  subsets: ["latin"],
  display: 'swap', // Better performance
});

export const metadata: Metadata = {
  title: {
    default: "Trust Inn App",
    template: "%s | Firebase Auth", // Dynamic titles for other pages
  },
  description: "Authentication app with Firebase and Next.js",
  keywords: ["authentication", "firebase", "next.js", "auth"],
  authors: [{ name: "Your Name" }],
  metadataBase: new URL('http://localhost:3000'), // Or your production URL
};

interface RootLayoutProps {
  children: React.ReactNode;
}

export default function RootLayout({ children }: RootLayoutProps) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        {children}
      </body>
    </html>
  );
}