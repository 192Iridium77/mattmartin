import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import SectionHeading from "../components/SectionHeading";
import PageFrame from "../components/PageFrame";
import { capitalGuardedBySocialProof } from "./content/capital-guarded-by-social-proof";
import { recursiveHumanImprovement } from "./content/recursive-human-improvement";
import { howToBuildAppsWithParallelAgents } from "./content/how-to-build-apps-with-parallel-agents";

export const metadata: Metadata = {
  title: "Blog",
  description:
    "Essays on Recursive Human Improvement, AI and employment, software craft, and building tools that raise the human.",
  alternates: {
    canonical: "/blog",
  },
  openGraph: {
    title: "Blog | Matt Martin",
    description:
      "Essays on Recursive Human Improvement, AI and employment, software craft, and building tools that raise the human.",
    url: "/blog",
    type: "website",
    images: [
      {
        url: "/images/og-card-v2.png",
        width: 1200,
        height: 630,
        alt: "Matt Martin — Build things that make us more human.",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Blog | Matt Martin",
    description:
      "Essays on Recursive Human Improvement, AI and employment, software craft, and building tools that raise the human.",
    images: ["/images/og-card-v2.png"],
  },
};

const posts = [
  {
    title: capitalGuardedBySocialProof.previewTitle,
    description: capitalGuardedBySocialProof.previewDescription,
    slug: capitalGuardedBySocialProof.slug,
    date: capitalGuardedBySocialProof.date,
  },
  {
    title: recursiveHumanImprovement.previewTitle,
    description: recursiveHumanImprovement.previewDescription,
    slug: recursiveHumanImprovement.slug,
    date: recursiveHumanImprovement.date,
  },
  {
    title: howToBuildAppsWithParallelAgents.previewTitle,
    description: howToBuildAppsWithParallelAgents.previewDescription,
    slug: howToBuildAppsWithParallelAgents.slug,
    date: howToBuildAppsWithParallelAgents.date,
  },
];

export default function BlogPage() {
  return (
    <PageFrame>
      <div className="page-section">
        <SectionHeading section="blog" as="h1" />
        <p className="mt-4 max-w-xl text-parchment/70">
          Notes on software, human improvement, and the tools we choose to
          become.
        </p>
        <div className="section-body mx-auto w-full max-w-3xl">
          <ul className="relative space-y-14 pl-8 md:space-y-20 md:pl-12">
            <span
              aria-hidden
              className="absolute bottom-2 left-[0.35rem] top-2 w-px bg-ochre/30 md:left-[0.55rem]"
            />
            {posts.map((post) => (
              <li key={post.slug} className="relative">
                <span
                  aria-hidden
                  className="absolute -left-8 top-1.5 h-2.5 w-2.5 rounded-full border border-ochre/60 bg-steel-deep md:-left-12 md:top-2 md:h-3 md:w-3"
                />
                <Link href={`/blog/${post.slug}`} className="group block">
                  <time className="font-display text-[10px] uppercase tracking-[0.28em] text-ochre/75 md:text-xs">
                    {post.date}
                  </time>
                  <h2 className="mt-2 font-display text-xl font-semibold leading-snug text-parchment transition group-hover:text-ochre md:text-2xl">
                    {post.title}
                  </h2>
                  <p className="mt-2 max-w-xl text-xs leading-snug text-[#d8d0bf] md:text-sm">
                    {post.description}
                  </p>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </PageFrame>
  );
}
