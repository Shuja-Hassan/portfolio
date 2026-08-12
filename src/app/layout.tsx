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
  title: "Shuja Hassan — AI Student · Builder · Developer",
  description:
    "Portfolio of Shuja Hassan — an AI student and developer exploring AI, software engineering, full-stack development, and product building.",
  keywords: [
    "Shuja Hassan",
    "AI student",
    "AI developer",
    "software developer",
    "full-stack developer",
    "machine learning",
    "artificial intelligence",
    "Next.js",
    "TypeScript",
    "Marketrix",
  ],
  authors: [
    {
      name: "Shuja Hassan",
    },
  ],
  creator: "Shuja Hassan",
  openGraph: {
    title: "Shuja Hassan — AI Student · Builder · Developer",
    description:
      "Exploring AI, software engineering, full-stack development, and product building through continuous learning and real projects.",
    type: "website",
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: "Shuja Hassan — AI Student · Builder · Developer",
    description:
      "Exploring AI, software engineering, full-stack development, and product building.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="flex min-h-full flex-col">{children}</body>
    </html>
  );
}