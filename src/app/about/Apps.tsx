import React from "react";
import Image from "next/image";
import { Button } from "../components/Button";
import SectionHeading, { ViewMoreLink } from "../components/SectionHeading";

const CompanyCard = ({
  href,
  alt,
  imageUrl,
  title,
  description,
  compact = false,
}: {
  href: string;
  alt: string;
  imageUrl: string;
  title: string;
  description?: string;
  compact?: boolean;
}) => {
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
        <div className="relative w-full" style={{ aspectRatio: "16/9" }}>
          <Image
            src={imageUrl}
            alt={alt}
            fill
            className="w-full object-cover object-top"
            sizes={
              compact
                ? "(max-width: 640px) 100vw, (max-width: 1024px) 50vw, (max-width: 1280px) 33vw, 25vw"
                : "(max-width: 768px) 100vw, (max-width: 1280px) 64rem, 72rem"
            }
          />
        </div>
        <div className="absolute inset-0 flex items-center justify-center bg-steel-deep/10 transition-all duration-300 group-hover:bg-steel-deep/55">
          <Button href={href}>View</Button>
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
};

const apps = [
  {
    href: "https://realms.aethercraft.online/",
    imageUrl: "/images/aethercraft-realms.png",
    alt: "Aether Realms",
    title: "Aether Realms",
    description: "BYO-realm TTRPG with live sheets and campaigns.",
  },
  {
    href: "https://www.selfpsy.com/",
    imageUrl: "/images/selfpsy.png",
    alt: "Selfpsy",
    title: "Selfpsy",
    description: "Big Five assessments and an AI growth journal.",
  },
];

const Apps = ({ limit }: { limit?: number }) => {
  const items = limit ? apps.slice(0, limit) : apps;
  const compact = !limit;
  const showViewMore = Boolean(limit && apps.length > limit);

  return (
    <div id="apps" className={compact ? "page-section" : "site-section"}>
      <SectionHeading section="apps" viewMore={showViewMore} />
      <div className={`section-body ${compact ? "media-grid" : "card-stack"}`}>
        {items.map((app) => (
          <CompanyCard key={app.href} {...app} compact={compact} />
        ))}
      </div>
      {showViewMore && (
        <div className="mt-8 flex justify-center md:hidden">
          <ViewMoreLink section="apps" />
        </div>
      )}
    </div>
  );
};

export default Apps;
