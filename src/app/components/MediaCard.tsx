"use client";

import { useState, type MouseEvent } from "react";
import { LuExternalLink } from "react-icons/lu";
import FrozenSitePreview from "./FrozenSitePreview";
import ScreenshotGallery, { type GalleryImage } from "./ScreenshotGallery";

export type MediaCardGalleryItem = GalleryImage | string;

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
  gallery?: MediaCardGalleryItem[];
};

function normalizeGallery(
  gallery: MediaCardGalleryItem[] | undefined,
  fallbackAlt: string,
): GalleryImage[] {
  if (!gallery?.length) return [];

  return gallery.map((item) =>
    typeof item === "string"
      ? { src: item, alt: fallbackAlt }
      : { ...item, alt: item.alt ?? fallbackAlt },
  );
}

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
  gallery,
}: MediaCardProps) {
  const canOpen = Boolean(href) && !comingSoon;
  const screenshots = normalizeGallery(gallery, alt);
  const hasGallery = screenshots.length > 0;
  const [galleryIndex, setGalleryIndex] = useState<number | null>(null);

  const openGallery = () => {
    if (hasGallery) setGalleryIndex(0);
  };

  const openExternal = (event: MouseEvent<HTMLAnchorElement>) => {
    event.stopPropagation();
  };

  const preview = (
    <FrozenSitePreview
      alt={alt}
      imageUrl={imageUrl}
      previewUrl={previewUrl ?? href}
      livePreview={livePreview && canOpen}
      compact={compact}
    />
  );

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
        {hasGallery ? (
          <button
            type="button"
            onClick={openGallery}
            aria-label={`View ${title} screenshots`}
            className="block w-full cursor-pointer text-left"
          >
            {preview}
          </button>
        ) : (
          preview
        )}

        {canOpen && href ? (
          <a
            href={href}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`Open ${title} in a new tab`}
            onClick={openExternal}
            className="absolute bottom-3 right-3 z-10 flex h-9 w-9 items-center justify-center border border-ochre/45 bg-steel-deep/85 text-ochre shadow-[0_8px_18px_rgba(0,0,0,0.35)] transition hover:border-ochre hover:bg-steel-deep hover:text-ochre-soft"
          >
            <LuExternalLink className="h-4 w-4" aria-hidden />
          </a>
        ) : comingSoon ? (
          <span className="absolute bottom-3 right-3 z-10 border border-ochre/50 bg-steel-deep/85 px-3 py-1.5 text-[10px] font-medium uppercase tracking-[0.16em] text-ochre-soft">
            Coming soon
          </span>
        ) : null}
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
      {galleryIndex !== null && (
        <ScreenshotGallery
          images={screenshots}
          index={galleryIndex}
          title={title}
          onClose={() => setGalleryIndex(null)}
          onIndexChange={setGalleryIndex}
        />
      )}
    </div>
  );
}
