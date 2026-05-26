import React from "react";
import Projects from "./Projects";
import { Hero } from "./Hero";
import Apps from "./Apps";
import Games from "./Games";
import { AboutSection } from "./AboutSection";
import BlogPreview from "../blog/BlogPreview";
import { howToBuildAppsWithParallelAgents } from "../blog/content/how-to-build-apps-with-parallel-agents";

export default function About() {
  return (
    <>
      <Hero />
      <div className="container mt-12">
        <Apps />
        <Games />
        <section className="mt-16 mb-12">
          <h2 className="text-3xl md:text-4xl font-bold mb-8 text-gray-900 dark:text-gray-100">
            Blog
          </h2>
          <BlogPreview
            title={howToBuildAppsWithParallelAgents.previewTitle}
            description={howToBuildAppsWithParallelAgents.previewDescription}
            slug={howToBuildAppsWithParallelAgents.slug}
            date={howToBuildAppsWithParallelAgents.date}
          />
        </section>
        <Projects limit={3} />
        <AboutSection />
      </div>
    </>
  );
}
