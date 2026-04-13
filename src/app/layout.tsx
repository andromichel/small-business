import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Vertex — Business Solutions & Innovation",
  description: "Transform your business with innovative solutions. Professional strategy, creative design, and cutting-edge development services for startups and enterprises.",
  keywords: ["business solutions", "web development", "design", "strategy", "startup"],
  authors: [{ name: "Vertex" }],
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://vertex.example.com",
    title: "Vertex — Business Solutions & Innovation",
    description: "Transform your business with innovative solutions",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.variable} h-full`}>
      <body className="min-h-full flex flex-col antialiased">
        {children}
      </body>
    </html>
  );
}
