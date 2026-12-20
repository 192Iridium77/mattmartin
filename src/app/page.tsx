import About from "./about/Index";
import type { Metadata } from "next";

const description = "Build things that make us more human.";
const ogImage = {
  url: "/images/og-card-v2.png",
  width: 1200,
  height: 630,
  alt: "Matt Martin — Build things that make us more human.",
};

export const metadata: Metadata = {
  title: "Matt Martin",
  description,
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: "Matt Martin",
    description,
    url: "/",
    type: "website",
    images: [ogImage],
  },
  twitter: {
    card: "summary_large_image",
    title: "Matt Martin",
    description,
    images: [ogImage.url],
  },
};

export default function Home() {
  return (
    <>
      <About />
    </>
  );
}
