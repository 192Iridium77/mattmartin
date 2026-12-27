import React from "react";
import MediaCard from "../components/MediaCard";
import SectionHeading, { ViewMoreLink } from "../components/SectionHeading";

const apps = [
  {
    href: "https://recursivehumanimprovement.com/",
    imageUrl: "/images/recursive-human-improvement.png",
    alt: "Recursive Human Improvement",
    title: "Recursive Human Improvement",
    description: "The machine is not our successor.",
    livePreview: false,
  },
  {
    href: "https://veraula.com.au/",
    imageUrl: "/images/veraula.png",
    alt: "Veraula",
    title: "Veraula",
    description:
      "True to scale. Floor-plan capture, 3D modeling, and wiring layout.",
    livePreview: false,
  },
  {
    href: "https://realms.aethercraft.online/",
    imageUrl: "/images/aethercraft-realms.png",
    alt: "Aether Realms",
    title: "Aether Realms",
    description: "BYO-realm TTRPG with live sheets and campaigns.",
    livePreview: false,
  },
  {
    href: "https://www.selfpsy.com/",
    imageUrl: "/images/selfpsy.png",
    alt: "Selfpsy",
    title: "Selfpsy",
    description: "Big Five assessments and an AI growth journal.",
    livePreview: false,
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
          <MediaCard key={app.title} {...app} compact={compact} />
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
