import React from "react";

interface BlogSectionProps {
  title: string;
  children: React.ReactNode;
}

export default function BlogSection({ title, children }: BlogSectionProps) {
  return (
    <section className="mb-10 md:mb-12">
      <h2 className="mb-6 font-display text-2xl font-semibold text-ochre md:text-3xl">
        {title}
      </h2>
      <div className="space-y-5 [&>p]:leading-relaxed [&>h2]:mt-10 [&>h2]:font-display [&>h2]:text-2xl [&>h2]:font-semibold [&>h2]:leading-tight [&>h2]:text-ochre [&>h3]:mt-8 [&>h3]:font-display [&>h3]:text-xl [&>h3]:font-semibold [&>h3]:leading-tight [&>h3]:text-ochre-soft [&>ul]:my-4 [&>ul]:space-y-2 [&>strong]:text-parchment">
        {children}
      </div>
    </section>
  );
}
