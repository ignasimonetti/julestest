import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { cn } from "@/lib/utils";
import { SmoothScrollProvider } from "@/components/smooth-scroll-provider";
import { postData } from "@/lib/data";

const inter = Inter({ subsets: ["latin"], variable: "--font-sans" });

// Generate dynamic metadata
export const metadata: Metadata = {
  title: postData.title,
  description: postData.content[0].text, // Use the first paragraph as a description
  openGraph: {
    title: postData.title,
    description: postData.content[0].text,
    url: "https://framer-clone-one.vercel.app/", // Replace with the actual deployed URL
    siteName: "OneDollar",
    images: [
      {
        url: postData.featuredImageUrl,
        width: 1200,
        height: 630,
        alt: postData.title,
      },
    ],
    locale: "en_US",
    type: "article",
  },
  twitter: {
    card: "summary_large_image",
    title: postData.title,
    description: postData.content[0].text,
    images: [postData.featuredImageUrl],
    creator: `@${postData.author.name.replace(/\s/g, "")}`,
  },
  authors: [{ name: postData.author.name }],
  creator: postData.author.name,
  keywords: ["investing", "wealth", "financial freedom", "stocks", "portfolio"],
};


export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head />
      <body
        className={cn(
          "min-h-screen bg-background font-sans antialiased",
          inter.variable
        )}
      >
        <SmoothScrollProvider>{children}</SmoothScrollProvider>
      </body>
    </html>
  );
}