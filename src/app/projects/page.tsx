import Projects from "../about/Projects";
import PageFrame from "../components/PageFrame";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Projects | Matt Martin",
  description:
    "Explore my software engineering projects, including Recursive Human Improvement and work with global and local impact.",
};

export default function ProjectsPage() {
  return (
    <PageFrame fluid>
      <Projects />
    </PageFrame>
  );
}
