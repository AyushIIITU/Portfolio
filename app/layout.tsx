import type { Metadata } from "next";
import { Bricolage_Grotesque, Geist } from "next/font/google";
import "./globals.css";

const geist = Geist({
  variable: "--font-geist",
  subsets: ["latin"],
  display: "swap",
});

const bricolage = Bricolage_Grotesque({
  variable: "--font-bricolage",
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  display: "swap",
});

export const metadata: Metadata = {
  title: 'Ayush · AI Engineer',
  description: 'Ayush is an AI engineer building LLM agents, RAG pipelines and computer vision apps. Projects, experience and contact.',
  openGraph: {
    title: 'Ayush · AI Engineer',
    description: 'AI engineer building LLM agents, RAG pipelines and computer vision apps.',
    url: 'https://portfolio-ayushiiitus-projects.vercel.app',
    type: 'website',
  },
  viewport: {
    width: 'device-width',
    initialScale: 1,
    maximumScale: 5,
    userScalable: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={`${geist.variable} ${bricolage.variable} antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
