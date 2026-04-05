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
  title: "Vertex - Business Solutions & Innovation",
  description: "Transform your business with innovative solutions. Professional strategy, creative design, and cutting-edge development services for startups and enterprises.",
  keywords: ["business solutions", "web development", "design", "strategy", "startup"],
  authors: [{ name: "Vertex" }],
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://vertex.example.com",
    title: "Vertex - Business Solutions & Innovation",
    description: "Transform your business with innovative solutions",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
