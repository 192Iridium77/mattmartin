import React from "react";
import MediaCard from "../components/MediaCard";
import SectionHeading, { ViewMoreLink } from "../components/SectionHeading";

const projects = [
  {
    href: "https://recursivehumanimprovement.com/",
    imageUrl: "/images/recursive-human-improvement.png",
    alt: "Recursive Human Improvement",
    title: "Recursive Human Improvement",
    description: "The machine is not our successor.",
    livePreview: false,
  },
  {
    href: "https://mountbarkercranehire.com.au/",
    imageUrl: "/images/mount-barker-crane-hire.png",
    alt: "Mount Barker Crane Hire",
    title: "Mount Barker Crane Hire",
    description: "Adelaide Hills crane hire and lead-gen site.",
    livePreview: false,
  },
  {
    href: "https://www.agend.com.au/",
    imageUrl: "/images/agend.png",
    alt: "Agend",
    title: "Agend",
    description: "Head of Engineering, Adelaide memberships.",
    livePreview: true,
  },
  {
    href: "https://leonardo.ai/",
    imageUrl: "/images/leonardoai.png",
    alt: "Leonardo AI",
    title: "Canva | Leonardo.Ai",
    description: "Senior Frontend before the Canva acquisition.",
    livePreview: false,
  },
  {
    href: "https://www.hireup.com.au/",
    imageUrl: "/images/hireup.png",
    alt: "Hireup",
    title: "Hireup",
    description: "Senior Fullstack, performance, a11y, security.",
    livePreview: false,
  },
  {
    href: "https://www.honeywell.com/us/en",
    imageUrl: "/images/honeywell.jpg",
    alt: "Honeywell",
    title: "Honeywell | Sine",
    description: "GraphQL across Honeywell Global subsidiaries.",
    livePreview: false,
  },
  {
    href: "https://www.novasystems.com/au",
    imageUrl: "/images/novasystems.webp",
    alt: "Nova Systems",
    title: "Nova Systems",
    livePreview: false,
  },
  {
    href: "https://sahmri.org.au/",
    imageUrl: "/images/sahmri.png",
    alt: "SAHMRI",
    title: "SAHMRI",
    livePreview: false,
  },
  {
    href: "https://www.naval-group.com/en/worldwide-presence#p-432-australia",
    imageUrl: "/images/navalgroup.png",
    alt: "Naval Group",
    title: "Naval Group",
    livePreview: false,
  },
  {
    href: "https://www.visitadelaidehills.com.au/",
    imageUrl: "/images/AdelaideHills.png",
    alt: "visit adelaide hills",
    title: "Adelaide Hills",
    livePreview: true,
  },
  {
    href: "https://www.hendercare.com.au/",
    imageUrl: "/images/hendercare.png",
    alt: "Hendercare",
    title: "Hendercare",
    livePreview: true,
  },
  {
    href: "https://www.samuseum.sa.gov.au/",
    imageUrl: "/images/SAM.png",
    alt: "SA Museum",
    title: "SA Museum",
    livePreview: false,
  },
  {
    href: "https://www.barossa.com/",
    imageUrl: "/images/Barossa.png",
    alt: "Barossa",
    title: "Barossa",
    livePreview: false,
  },
  {
    href: "https://www.unitingcommunities.org/",
    imageUrl: "/images/UC.png",
    alt: "Uniting Communities",
    title: "Uniting Communities",
    livePreview: false,
  },
  {
    href: "https://bloombarflowers.com/",
    imageUrl: "/images/bloom.png",
    alt: "Bloombar Flowers",
    title: "Bloombar Flowers",
    livePreview: false,
  },
];

const Projects = ({ limit }: { limit?: number }) => {
  const compact = !limit;
  const displayedProjects = limit ? projects.slice(0, limit) : projects;
  const showViewMore = Boolean(limit && projects.length > limit);

  return (
    <div id="projects" className={compact ? "page-section" : "site-section"}>
      <SectionHeading section="projects" viewMore={showViewMore} />
      <div className={`section-body ${compact ? "media-grid" : "card-stack"}`}>
        {displayedProjects.map((project) => (
          <MediaCard key={project.href} {...project} compact={compact} />
        ))}
      </div>
      {showViewMore && (
        <div className="mt-8 flex justify-center md:hidden">
          <ViewMoreLink section="projects" />
        </div>
      )}
    </div>
  );
};

export default Projects;
