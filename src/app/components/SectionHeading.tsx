import React from "react";
import Link from "next/link";
import { sections, type SectionId } from "../content/sections";

interface SectionHeadingProps {
  section: SectionId;
  as?: "h1" | "h2";
  className?: string;
  ruled?: boolean;
  viewMore?: boolean;
  viewMoreLabel?: string;
}

const viewMoreClassName =
  "shrink-0 text-xs uppercase tracking-[0.18em] text-ochre transition hover:text-ochre-soft md:text-sm";

export function ViewMoreLink({
  section,
  label = "View more",
  className = "",
}: {
  section: SectionId;
  label?: string;
  className?: string;
}) {
  const { href } = sections[section];

  return (
    <Link
      href={href}
      className={`${viewMoreClassName} ${className}`.trim()}
    >
      {label} →
    </Link>
  );
}

export default function SectionHeading({
  section,
  as = "h2",
  className = "",
  ruled = true,
  viewMore = false,
  viewMoreLabel = "View more",
}: SectionHeadingProps) {
  const { label, Icon } = sections[section];
  const Tag = as;

  return (
    <div
      className={`section-heading-row flex items-center justify-between gap-4 ${className}`}
    >
      <Tag
        className={
          ruled
            ? "section-rule font-display text-3xl font-semibold text-ochre md:text-4xl"
            : "font-display flex items-center gap-3 font-semibold text-parchment"
        }
      >
        <Icon
          className={
            as === "h1"
              ? "h-8 w-8 shrink-0 text-ochre md:h-10 md:w-10"
              : "h-7 w-7 shrink-0 text-ochre md:h-8 md:w-8"
          }
          aria-hidden
        />
        <span>{label}</span>
      </Tag>

      {viewMore && (
        <ViewMoreLink
          section={section}
          label={viewMoreLabel}
          className="hidden md:inline"
        />
      )}
    </div>
  );
}
