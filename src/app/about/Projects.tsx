import React from "react";
import Image from "next/image";
import { Button } from "../components/Button";
import SectionHeading, { ViewMoreLink } from "../components/SectionHeading";

const ProjectCard = ({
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

const Projects = ({ limit }: { limit?: number }) => {
  const compact = !limit;
  const projects = [
    <ProjectCard
      key="agend"
      href="https://www.agend.com.au/"
      imageUrl="/images/agend.png"
      alt="Agend"
      title="Agend"
      description="Head of Engineering, Adelaide memberships."
      compact={compact}
    />,
    <ProjectCard
      key="leonardo"
      href="https://leonardo.ai/"
      imageUrl="/images/leonardoai.png"
      alt="Leonardo AI"
      title="Canva | Leonardo.Ai"
      description="Senior Frontend before the Canva acquisition."
      compact={compact}
    />,
    <ProjectCard
      key="hireup"
      href="https://www.hireup.com.au/"
      imageUrl="/images/hireup.png"
      alt="Hireup"
      title="Hireup"
      description="Senior Fullstack, performance, a11y, security."
      compact={compact}
    />,
    <ProjectCard
      key="honeywell"
      href="https://www.honeywell.com/us/en"
      imageUrl="/images/honeywell.jpg"
      alt="Honeywell"
      title="Honeywell | Sine"
      description="GraphQL across Honeywell Global subsidiaries."
      compact={compact}
    />,
    <ProjectCard
      key="novasystems"
      href="https://www.novasystems.com/au"
      imageUrl="/images/novasystems.webp"
      alt="Nova Systems"
      title="Nova Systems"
      compact={compact}
    />,
    <ProjectCard
      key="sahmri"
      href="https://sahmri.org.au/"
      imageUrl="/images/sahmri.png"
      alt="SAHMRI"
      title="SAHMRI"
      compact={compact}
    />,
    <ProjectCard
      key="navalgroup"
      href="https://www.naval-group.com/en/worldwide-presence#p-432-australia"
      imageUrl="/images/navalgroup.png"
      alt="Naval Group"
      title="Naval Group"
      compact={compact}
    />,
    <ProjectCard
      key="adelaidehills"
      href="https://www.visitadelaidehills.com.au/"
      imageUrl="/images/AdelaideHills.png"
      alt="visit adelaide hills"
      title="Adelaide Hills"
      compact={compact}
    />,
    <ProjectCard
      key="hendercare"
      href="https://www.hendercare.com.au/"
      imageUrl="/images/hendercare.png"
      alt="Hendercare"
      title="Hendercare"
      compact={compact}
    />,
    <ProjectCard
      key="sam"
      href="https://www.samuseum.sa.gov.au/"
      imageUrl="/images/SAM.png"
      alt="SA Museum"
      title="SA Museum"
      compact={compact}
    />,
    <ProjectCard
      key="barossa"
      href="https://www.barossa.com/"
      imageUrl="/images/Barossa.png"
      alt="Barossa"
      title="Barossa"
      compact={compact}
    />,
    <ProjectCard
      key="uc"
      href="https://www.unitingcommunities.org/"
      imageUrl="/images/UC.png"
      alt="Uniting Communities"
      title="Uniting Communities"
      compact={compact}
    />,
    <ProjectCard
      key="bloom"
      href="https://bloombarflowers.com/"
      imageUrl="/images/bloom.png"
      alt="Bloombar Flowers"
      title="Bloombar Flowers"
      compact={compact}
    />,
  ];

  const displayedProjects = limit ? projects.slice(0, limit) : projects;
  const showViewMore = Boolean(limit && projects.length > limit);

  return (
    <div id="projects" className={compact ? "page-section" : "site-section"}>
      <SectionHeading section="projects" viewMore={showViewMore} />
      <div className={`section-body ${compact ? "media-grid" : "card-stack"}`}>
        {displayedProjects}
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
