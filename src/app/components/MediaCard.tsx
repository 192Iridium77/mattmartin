"use client";

import { Button } from "./Button";
import FrozenSitePreview from "./FrozenSitePreview";

export type MediaCardProps = {
  href?: string;
  alt: string;
  imageUrl: string;
  title: string;
  description?: string;
  compact?: boolean;
  livePreview?: boolean;
  previewUrl?: string;
  comingSoon?: boolean;
};

export default function MediaCard({
  href,
  alt,
  imageUrl,
  title,
  description,
  compact = false,
  livePreview = false,
  previewUrl,
  comingSoon = false,
}: MediaCardProps) {
  const canOpen = Boolean(href) && !comingSoon;

  return (
    <div className="group relative block w-full">
      <h3
        className={`mb-2 px-1 text-center font-display font-semibold text-parchment ${
          compact ? "text-base md:text-lg" : "mb-3 text-2xl"
        }`}
      >
        {title}
      </h3>
      <div className="media-frame relative w-full overflow-hidden border border-ochre/25 transition group-hover:border-ochre/55">
        <FrozenSitePreview
          alt={alt}
          imageUrl={imageUrl}
          previewUrl={previewUrl ?? href}
          livePreview={livePreview && canOpen}
          compact={compact}
        />
        <div className="absolute inset-0 flex items-center justify-center bg-steel-deep/10 transition-all duration-300 group-hover:bg-steel-deep/55">
          {canOpen && href ? (
            <Button href={href}>View</Button>
          ) : (
            <span className="border border-ochre/50 bg-steel-deep/80 px-5 py-2.5 text-sm font-medium uppercase tracking-wider text-ochre-soft">
              Coming soon
            </span>
          )}
        </div>
      </div>
      {description && (
        <p
          className={`mt-3 px-1 text-center leading-snug text-[#d8d0bf] ${
            compact ? "text-[11px] md:text-xs" : "mt-4 text-xs md:text-sm"
          }`}
        >
          {description}
        </p>
      )}
    </div>
  );
}
