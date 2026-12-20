import React from "react";
import Link from "next/link";
import SectionHeading, { ViewMoreLink } from "../components/SectionHeading";
import { capitalGuardedBySocialProof } from "../blog/content/capital-guarded-by-social-proof";
import { recursiveHumanImprovement } from "../blog/content/recursive-human-improvement";
import { howToBuildAppsWithParallelAgents } from "../blog/content/how-to-build-apps-with-parallel-agents";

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

const HOME_LIMIT = 2;

export default function BlogHome() {
  const items = posts.slice(0, HOME_LIMIT);
  const showViewMore = posts.length > HOME_LIMIT;

  return (
    <section className="site-section">
      <SectionHeading section="blog" viewMore={showViewMore} />
      <div className="section-body mx-auto w-full max-w-3xl">
        <ul className="relative space-y-14 pl-8 md:space-y-20 md:pl-12">
          <span
            aria-hidden
            className="absolute bottom-2 left-[0.35rem] top-2 w-px bg-ochre/30 md:left-[0.55rem]"
          />
          {items.map((post) => (
            <li key={post.slug} className="relative">
              <span
                aria-hidden
                className="absolute -left-8 top-1.5 h-2.5 w-2.5 rounded-full border border-ochre/60 bg-steel-deep md:-left-12 md:top-2 md:h-3 md:w-3"
              />
              <Link href={`/blog/${post.slug}`} className="group block">
                <time className="font-display text-[10px] uppercase tracking-[0.28em] text-ochre/75 md:text-xs">
                  {post.date}
                </time>
                <h3 className="mt-2 font-display text-xl font-semibold leading-snug text-parchment transition group-hover:text-ochre md:text-2xl">
                  {post.title}
                </h3>
                <p className="mt-2 max-w-xl text-xs leading-snug text-[#d8d0bf] md:text-sm">
                  {post.description}
                </p>
              </Link>
            </li>
          ))}
        </ul>
      </div>
      {showViewMore && (
        <div className="mt-8 flex justify-center md:hidden">
          <ViewMoreLink section="blog" />
        </div>
      )}
    </section>
  );
}
