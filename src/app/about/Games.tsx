import React from "react";
import MediaCard from "../components/MediaCard";
import SectionHeading, { ViewMoreLink } from "../components/SectionHeading";

const games = [
  {
    href: "https://aethercraft.online/",
    previewUrl: "https://www.aethercraft.online/",
    imageUrl: "/images/aethercraft.png",
    alt: "Aethercraft",
    title: "Aethercraft",
    description: "Dark fantasy RTS/RPG. Channel the Aether.",
    livePreview: true,
  },
];

const Games = ({ limit }: { limit?: number }) => {
  const items = limit ? games.slice(0, limit) : games;
  const compact = !limit;
  const showViewMore = Boolean(limit && games.length > limit);

  return (
    <div id="games" className={compact ? "page-section" : "site-section"}>
      <SectionHeading section="games" viewMore={showViewMore} />
      <div className={`section-body ${compact ? "media-grid" : "card-stack"}`}>
        {items.map((game) => (
          <MediaCard key={game.href} {...game} compact={compact} />
        ))}
      </div>
      {showViewMore && (
        <div className="mt-8 flex justify-center md:hidden">
          <ViewMoreLink section="games" />
        </div>
      )}
    </div>
  );
};

export default Games;
