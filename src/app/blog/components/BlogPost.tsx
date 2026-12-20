import React from "react";
import Image from "next/image";
import ContentBackground from "../../components/ContentBackground";

interface BlogPostProps {
  title: string;
  subtitle?: string;
  date?: string;
  coverImage?: string;
  coverImageAlt?: string;
  footerImage?: string;
  footerImageAlt?: string;
  children: React.ReactNode;
}

export default function BlogPost({
  title,
  subtitle,
  date,
  coverImage,
  coverImageAlt = "",
  footerImage,
  footerImageAlt = "",
  children,
}: BlogPostProps) {
  return (
    <ContentBackground>
      <article className="container mx-auto max-w-4xl py-12 md:py-20">
        <header className="mb-12 border-b border-ochre/25 pb-10 md:mb-16">
          <p className="mb-4 font-display text-sm uppercase tracking-[0.3em] text-ochre">
            Essay
          </p>
          <h1 className="mb-4 break-words font-display text-2xl font-semibold leading-tight text-parchment sm:text-3xl md:text-4xl">
            {title}
          </h1>
          {subtitle && (
            <p className="mb-4 font-display text-lg leading-snug text-ochre/90 sm:text-xl md:text-2xl">
              {subtitle}
            </p>
          )}
          {date && (
            <p className="text-base uppercase tracking-wider text-ochre/80">
              {date}
            </p>
          )}
          {coverImage && (
            <div className="relative mt-8 aspect-[16/9] w-full overflow-hidden border border-ochre/25">
              <Image
                src={coverImage}
                alt={coverImageAlt}
                fill
                priority
                className="object-cover"
                sizes="(min-width: 896px) 56rem, 100vw"
              />
            </div>
          )}
        </header>

        <div className="max-w-[65ch] text-parchment/85">{children}</div>

        {footerImage && (
          <div className="relative mt-12 aspect-[16/9] w-full overflow-hidden border border-ochre/25 md:mt-16">
            <Image
              src={footerImage}
              alt={footerImageAlt}
              fill
              className="object-cover"
              sizes="(min-width: 896px) 56rem, 100vw"
            />
          </div>
        )}
      </article>
    </ContentBackground>
  );
}
