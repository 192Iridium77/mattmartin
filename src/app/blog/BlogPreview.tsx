import React from "react";
import Link from "next/link";

interface BlogPreviewProps {
  title: string;
  description: string;
  slug: string;
  date?: string;
}

export default function BlogPreview({
  title,
  description,
  slug,
  date,
}: BlogPreviewProps) {
  return (
    <Link
      href={`/blog/${slug}`}
      className="group block transition-opacity hover:opacity-90"
    >
      <article className="mb-20 border-b border-ochre/20 pb-20 text-center md:mb-28 md:pb-28">
        <h2 className="mb-3 font-display text-2xl font-semibold text-parchment transition group-hover:text-ochre md:text-3xl">
          {title}
        </h2>
        {date && (
          <p className="mb-3 text-sm uppercase tracking-wider text-ochre/80">
            {date}
          </p>
        )}
        <p className="mb-4 text-xs leading-snug text-[#d8d0bf] md:text-sm">
          {description}
        </p>
        <span className="text-sm uppercase tracking-wider text-crimson-bright transition group-hover:text-ochre">
          Read more →
        </span>
      </article>
    </Link>
  );
}
