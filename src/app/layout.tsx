import type { Metadata } from "next";
import { Sora, Spectral } from "next/font/google";
import "../index.css";
import Navigation from "./components/Navigation";
import Footer from "./components/Footer";
import ToastContainer from "./components/ToastContainer";
import { Analytics } from "@vercel/analytics/next";

const spectral = Spectral({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-spectral",
});

const sora = Sora({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
  variable: "--font-sora",
});

const siteUrl = "https://www.mattmartin.au";
const title = "Matt Martin";
const description = "Build things that make us more human.";
const ogImage = {
  url: "/images/og-card-v2.png",
  width: 1200,
  height: 630,
  alt: "Matt Martin — Build things that make us more human.",
};

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: title,
    template: "%s | Matt Martin",
  },
  description,
  applicationName: "Matt Martin",
  authors: [{ name: "Matthew Martin", url: siteUrl }],
  creator: "Matthew Martin",
  publisher: "Matthew Martin",
  keywords: [
    "Matt Martin",
    "Matthew Martin",
    "Recursive Human Improvement",
    "RHI",
    "software engineer",
    "portfolio",
    "human-first technology",
  ],
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title,
    description,
    url: "/",
    siteName: "Matt Martin",
    locale: "en_AU",
    type: "website",
    images: [ogImage],
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
    images: [ogImage.url],
    creator: "@Martin0108Matt",
    site: "@Martin0108Matt",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
  category: "technology",
};

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebSite",
      "@id": `${siteUrl}/#website`,
      url: siteUrl,
      name: "Matt Martin",
      description,
      publisher: { "@id": `${siteUrl}/#person` },
      inLanguage: "en-AU",
    },
    {
      "@type": "Person",
      "@id": `${siteUrl}/#person`,
      name: "Matthew Martin",
      alternateName: "Matt Martin",
      url: siteUrl,
      image: `${siteUrl}/images/og-card-v2.png`,
      sameAs: [
        "https://x.com/Martin0108Matt",
        "https://github.com/192Iridium77",
        "https://www.linkedin.com/in/matthew-martin0108/",
      ],
      jobTitle: "Software Engineer",
      email: "mailto:matt.martin0108@gmail.com",
      description,
    },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en-AU" className={`${spectral.variable} ${sora.variable}`}>
      <body
        className={`${sora.className} flex min-h-screen flex-col antialiased`}
      >
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <Analytics />
        <Navigation />
        <main className="flex flex-1 flex-col">{children}</main>
        <ToastContainer />
        <Footer />
      </body>
    </html>
  );
}
