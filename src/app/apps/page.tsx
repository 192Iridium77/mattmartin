import Apps from "../about/Apps";
import PageFrame from "../components/PageFrame";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Apps | Matt Martin",
  description:
    "Apps and sites I've founded, including Recursive Human Improvement, Veraula, Aether Realms, and Selfpsy.",
};

export default function AppsPage() {
  return (
    <PageFrame fluid>
      <Apps />
    </PageFrame>
  );
}
