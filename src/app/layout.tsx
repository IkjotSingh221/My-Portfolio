import type { Metadata } from "next";
import { Space_Grotesk, Inter, JetBrains_Mono } from "next/font/google";
import { resume } from "@/data/resume";
import "./globals.css";

const spaceGrotesk = Space_Grotesk({
  variable: "--font-display",
  subsets: ["latin"],
  display: "swap",
});

const inter = Inter({
  variable: "--font-body",
  subsets: ["latin"],
  display: "swap",
});

const jetBrainsMono = JetBrains_Mono({
  variable: "--font-mono",
  subsets: ["latin"],
  display: "swap",
});

const siteDescription =
  "Ikjot Singh is an AI Engineer building production GenAI and multi-agent systems — agentic RAG, text-to-SQL engines, and document intelligence platforms.";

export const metadata: Metadata = {
  // TODO: replace with final domain
  metadataBase: new URL("https://ikjotsingh.vercel.app"),
  title: "Ikjot Singh — AI Engineer",
  description: siteDescription,
  keywords: [
    "Ikjot Singh",
    "AI Engineer",
    "Machine Learning Engineer",
    "Multi-agent systems",
    "Agentic RAG",
    "Text-to-SQL",
    "LLM engineering",
    "GenAI",
    "Document intelligence",
  ],
  authors: [{ name: resume.name }],
  openGraph: {
    type: "website",
    siteName: "Ikjot Singh — AI Engineer",
    title: "Ikjot Singh — AI Engineer",
    description: siteDescription,
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: "Ikjot Singh — AI Engineer",
    description: siteDescription,
  },
  robots: {
    index: true,
    follow: true,
  },
};

const personJsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: resume.name,
  jobTitle: "AI Engineer",
  worksFor: {
    "@type": "Organization",
    name: resume.company,
  },
  sameAs: [resume.links.github, resume.links.linkedin],
  // TODO: replace with final domain (keep in sync with metadataBase above)
  url: "https://ikjotsingh.vercel.app",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark" style={{ colorScheme: "dark" }}>
      <body
        className={`${spaceGrotesk.variable} ${inter.variable} ${jetBrainsMono.variable} antialiased`}
      >
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }}
        />
        {children}
      </body>
    </html>
  );
}
