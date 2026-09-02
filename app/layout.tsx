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
  title: "Akhmad Muztahid | Frontend & Fullstack Developer",
  description:
    "Portfolio of Akhmad Muztahid — Developer specializing in React.js, Next.js, React Native, and Laravel. Building modern, performant web & mobile solutions.",
  keywords: [
    "Frontend Developer",
    "Fullstack Developer",
    "React Developer",
    "Next.js",
    "React Native",
    "Laravel",
    "JavaScript",
    "TypeScript",
    "Portfolio",
    "Akhmad Muztahid",
  ],
  authors: [{ name: "Akhmad Muztahid" }],
  openGraph: {
    title: "Akhmad Muztahid | Frontend & Fullstack Developer",
    description:
      "Modern portfolio showcasing web, mobile, and system software projects built with Next.js, React, and Laravel.",
    type: "website",
    locale: "id_ID",
    siteName: "Akhmad Muztahid Portfolio",
  },
  twitter: {
    card: "summary_large_image",
    title: "Akhmad Muztahid | Frontend & Fullstack Developer",
    description:
      "Modern portfolio showcasing web, mobile, and system software projects built with Next.js, React, and Laravel.",
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
