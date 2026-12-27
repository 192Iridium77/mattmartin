"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";

const VIEWPORT_WIDTH = 1440;
const VIEWPORT_HEIGHT = 900;

type FrozenSitePreviewProps = {
  alt: string;
  imageUrl: string;
  previewUrl?: string;
  livePreview?: boolean;
  compact?: boolean;
};

export default function FrozenSitePreview({
  alt,
  imageUrl,
  previewUrl,
  livePreview = false,
  compact = false,
}: FrozenSitePreviewProps) {
  const frameRef = useRef<HTMLDivElement>(null);
  const [scale, setScale] = useState(0);
  const [loaded, setLoaded] = useState(false);
  const showLivePreview = Boolean(livePreview && previewUrl);

  useEffect(() => {
    const frame = frameRef.current;
    if (!frame) return;

    const updateScale = () => {
      setScale(frame.clientWidth / VIEWPORT_WIDTH);
    };

    updateScale();
    const observer = new ResizeObserver(updateScale);
    observer.observe(frame);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={frameRef}
      className="relative w-full overflow-hidden bg-steel-deep"
      style={{ aspectRatio: `${VIEWPORT_WIDTH} / ${VIEWPORT_HEIGHT}` }}
    >
      <Image
        src={imageUrl}
        alt={alt}
        fill
        className="object-cover object-top"
        sizes={
          compact
            ? "(max-width: 640px) 100vw, (max-width: 1024px) 50vw, (max-width: 1280px) 33vw, 25vw"
            : "(max-width: 768px) 100vw, (max-width: 1280px) 64rem, 72rem"
        }
      />
      {showLivePreview && scale > 0 && (
        <iframe
          src={previewUrl}
          title=""
          tabIndex={-1}
          aria-hidden="true"
          loading="lazy"
          scrolling="no"
          sandbox="allow-scripts allow-same-origin"
          className={`pointer-events-none absolute left-0 top-0 border-0 transition-opacity duration-300 ${
            loaded ? "opacity-100" : "opacity-0"
          }`}
          style={{
            width: VIEWPORT_WIDTH,
            height: VIEWPORT_HEIGHT,
            transform: `scale(${scale})`,
            transformOrigin: "top left",
          }}
          onLoad={() => setLoaded(true)}
        />
      )}
    </div>
  );
}
