import React from "react";
import Projects from "./Projects";
import { Hero } from "./Hero";
import Apps from "./Apps";
import Games from "./Games";
import { AboutSection } from "./AboutSection";
import ContentBackground from "../components/ContentBackground";
import BlogHome from "./BlogHome";
import WorkWithMe from "./WorkWithMe";

export default function About() {
  return (
    <>
      <Hero />
      <ContentBackground>
        <div className="container mt-4 md:mt-8">
          <Apps limit={2} />
          <Games limit={2} />
          <BlogHome />
          <Projects limit={2} />
          <AboutSection />
          <WorkWithMe />
        </div>
      </ContentBackground>
    </>
  );
}
