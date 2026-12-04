import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { Navigation } from "@/components/Navigation";
import { ThemeProvider } from "@/components/ThemeProvider";
import { AppShell } from "@/components/AppShell";
import { PullCord } from "@/components/PullCord";
import { siteUrl } from "@/lib/site";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const title = "Temitope Aiyegbusi — Product Designer X Agentic Engineer";
const description =
  "I'm passionate about transforming ideas into clean, functional, and visually captivating products.";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title,
  description,
  icons: {
    icon: [
      {
        url: "/favicon-light.png",
        media: "(prefers-color-scheme: light)",
        type: "image/png",
      },
      {
        url: "/favicon-dark.png",
        media: "(prefers-color-scheme: dark)",
        type: "image/png",
      },
    ],
    apple: { url: "/apple-icon.png" },
  },
  openGraph: {
    title,
    description,
    type: "website",
    siteName: "Temitope Aiyegbusi",
    url: siteUrl,
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
  },
};

export const viewport: Viewport = {
  // Colours the mobile browser chrome to match the page background.
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#f7f7f7" },
    { media: "(prefers-color-scheme: dark)", color: "#0a0a0a" },
  ],
};

// Person structured data so search engines understand who the site is about.
const personJsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: "Temitope Aiyegbusi",
  url: siteUrl,
  jobTitle: "Product Designer & Agentic Engineer",
  description,
  sameAs: [
    "https://dribbble.com/ttaiyegbusi",
    "https://www.linkedin.com/in/ttaiyegbusi/",
    "https://github.com/ttaiyegbusi",
  ],
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${geistSans.variable} ${geistMono.variable}`}>
      <body className="antialiased">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }}
        />
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[100] focus:rounded-md focus:bg-bg-white focus:px-4 focus:py-2 focus:text-sm focus:text-text-strong focus:shadow-lg"
        >
          Skip to content
        </a>
        <ThemeProvider>
          <AppShell>
            {children}
            <Navigation />
            <PullCord />
          </AppShell>
        </ThemeProvider>
      </body>
    </html>
  );
}
