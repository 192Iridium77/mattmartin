"use client";

import Image from "next/image";
import { useCallback, useEffect, useId, useRef } from "react";
import { createPortal } from "react-dom";
import { LuChevronLeft, LuChevronRight, LuX } from "react-icons/lu";

export type GalleryImage = {
  src: string;
  alt?: string;
  caption?: string;
};

type ScreenshotGalleryProps = {
  images: GalleryImage[];
  index: number;
  title: string;
  onClose: () => void;
  onIndexChange: (index: number) => void;
};

export default function ScreenshotGallery({
  images,
  index,
  title,
  onClose,
  onIndexChange,
}: ScreenshotGalleryProps) {
  const titleId = useId();
  const closeRef = useRef<HTMLButtonElement>(null);
  const previouslyFocused = useRef<HTMLElement | null>(null);
  const image = images[index];
  const hasMultiple = images.length > 1;

  const showPrevious = useCallback(() => {
    onIndexChange((index - 1 + images.length) % images.length);
  }, [images.length, index, onIndexChange]);

  const showNext = useCallback(() => {
    onIndexChange((index + 1) % images.length);
  }, [images.length, index, onIndexChange]);

  useEffect(() => {
    previouslyFocused.current = document.activeElement as HTMLElement | null;
    closeRef.current?.focus();

    return () => {
      previouslyFocused.current?.focus();
    };
  }, []);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        onClose();
      } else if (event.key === "ArrowLeft" && hasMultiple) {
        event.preventDefault();
        showPrevious();
      } else if (event.key === "ArrowRight" && hasMultiple) {
        event.preventDefault();
        showNext();
      }
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [hasMultiple, onClose, showNext, showPrevious]);

  if (!image || typeof document === "undefined") return null;

  return createPortal(
    <div
      className="fixed inset-0 flex items-center justify-center bg-steel-deep/90 p-4 pt-20 backdrop-blur-sm md:p-8 md:pt-28"
      style={{ zIndex: 100 }}
      onClick={onClose}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        className="relative flex max-h-full w-full max-w-6xl flex-col"
        onClick={(event) => event.stopPropagation()}
      >
        <div className="mb-3 flex items-center justify-between gap-4">
          <div>
            <h2
              id={titleId}
              className="font-display text-xl font-semibold text-parchment md:text-2xl"
            >
              {title}
            </h2>
            {hasMultiple && (
              <p className="mt-1 text-xs uppercase tracking-[0.16em] text-ochre/80">
                {index + 1} / {images.length}
              </p>
            )}
          </div>
          <button
            ref={closeRef}
            type="button"
            onClick={onClose}
            aria-label="Close gallery"
            className="flex h-10 w-10 items-center justify-center border border-ochre/40 bg-steel-deep/80 text-parchment transition hover:border-ochre hover:text-ochre"
          >
            <LuX className="h-5 w-5" aria-hidden />
          </button>
        </div>

        <div className="relative overflow-hidden border border-ochre/30 bg-steel-deep shadow-[0_24px_60px_rgba(0,0,0,0.45)]">
          <div
            className="relative w-full bg-steel-deep"
            style={{ aspectRatio: "16 / 10", maxHeight: "min(70dvh, 56rem)" }}
          >
            <Image
              src={image.src}
              alt={image.alt ?? title}
              fill
              className="object-contain"
              sizes="100vw"
              priority
            />
          </div>

          {hasMultiple && (
            <>
              <button
                type="button"
                onClick={showPrevious}
                aria-label="Previous screenshot"
                className="absolute left-3 top-1/2 flex h-10 w-10 -translate-y-1/2 items-center justify-center border border-ochre/40 bg-steel-deep/85 text-parchment transition hover:border-ochre hover:text-ochre"
              >
                <LuChevronLeft className="h-5 w-5" aria-hidden />
              </button>
              <button
                type="button"
                onClick={showNext}
                aria-label="Next screenshot"
                className="absolute right-3 top-1/2 flex h-10 w-10 -translate-y-1/2 items-center justify-center border border-ochre/40 bg-steel-deep/85 text-parchment transition hover:border-ochre hover:text-ochre"
              >
                <LuChevronRight className="h-5 w-5" aria-hidden />
              </button>
            </>
          )}
        </div>

        {image.caption && (
          <p className="mt-3 text-center text-sm text-parchment/75">
            {image.caption}
          </p>
        )}
      </div>
    </div>,
    document.body,
  );
}
