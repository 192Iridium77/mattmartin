import React from "react";

interface BlogSectionProps {
  title: string;
  children: React.ReactNode;
}

export default function BlogSection({ title, children }: BlogSectionProps) {
  return (
    <section className="mb-10 md:mb-12">
      <h2 className="text-2xl md:text-3xl font-bold mb-6 text-gray-900 dark:text-gray-100">
        {title}
      </h2>
      <div className="space-y-5 [&>p]:leading-relaxed [&>h2]:mt-10 [&>h2]:text-2xl [&>h2]:font-bold [&>h2]:leading-tight [&>h2]:text-gray-900 [&>h2]:dark:text-gray-100 [&>h3]:mt-8 [&>h3]:text-xl [&>h3]:font-semibold [&>h3]:leading-tight [&>h3]:text-gray-900 [&>h3]:dark:text-gray-100">
        {children}
      </div>
    </section>
  );
}
